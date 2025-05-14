import { readDashboard } from "@/api/slices/authSlice/auth";
import { yupResolver } from "@hookform/resolvers/yup";
import { FieldValues, SubmitHandler, useForm } from "react-hook-form";
import { useTranslation } from "next-i18next";
import { useRouter } from "next/router";
import { useAppDispatch, useAppSelector } from "../useRedux";
import { generateAddFollowUpValidation } from "@/validation/followUpSchema";
import { AddFollowUpFormField } from "@/components/follow-up/fields/add-follow-up-fields";
import { createFollowUp, readFollowUp, readFollowUpDetail, updateFollowUp } from "@/api/slices/followUp/followUp";
import { useEffect, useMemo } from "react";
import { readFollowUpSettings } from "@/api/slices/settingSlice/settings";
import { readLead } from "@/api/slices/lead/leadSlice";
import { readCustomer } from "@/api/slices/customer/customerSlice";
import { AddFollowUp } from "@/enums/follow-up";
import { FollowUps } from "@/types/follow-up";
import { formatDateToCustomFormat } from "@/utils/utility";

export const useAddFollowUp = (
  handleFollowUps: Function,
  handleAllCustomers: Function,
  handleAllLeads: Function,
  isUpdate?: boolean
) => {
  const { t: translate } = useTranslation();
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { customer } = useAppSelector((state) => state.customer);
  const { lead } = useAppSelector((state) => state.lead);
  const { loading, error } = useAppSelector((state) => state.followUp);
  const { followUps } = useAppSelector((state) => state.settings);
  const { modal: { data: id } } = useAppSelector((state) => state.global);

  useEffect(() => {
    dispatch(
      readCustomer({ params: { filter: { dropdown: "true" }, paginate: 0 } })
    );
    dispatch(readFollowUpSettings({}));
  }, []);


  const schema = generateAddFollowUpValidation(translate);
  const {
    register,
    handleSubmit,
    control,
    setError,
    watch,
    formState: { errors },
    reset
  } = useForm<FieldValues>({
    resolver: yupResolver<FieldValues>(schema),
  });
  useEffect(() => {
    if (isUpdate && id) {
      dispatch(readFollowUpDetail({ params: { filter: id } })).then((response: {
        payload: boolean | FollowUps
      }) => {
        if (typeof response.payload !== "boolean") {
          reset({
            [AddFollowUp.selectCustomer]: response.payload.customer?.id,
            [AddFollowUp.title]: response.payload.title,
            [AddFollowUp.selectLead]: response.payload.lead?.id,
            [AddFollowUp.dateAndTime]: formatDateToCustomFormat(response.payload.dateTime, "YYYY-MM-DD HH:mm"),
            [AddFollowUp.followUpType]: response.payload?.type,
            [AddFollowUp.addititionalDetails]: response.payload.additionalDetails,
          })
        }

      })
    }
  }, [isUpdate]);
  const customerID = watch("customer");


  useMemo(() => {
    if (customerID) {
      dispatch(
        readLead({
          params: { filter: { customerID: customerID, paginate: 0 } },
        })
      );
    }
  }, [customerID]);

  const fields = AddFollowUpFormField(register, loading, control, {
    customer,
    lead: lead,
    followUps,
  });

  const onSubmit: SubmitHandler<FieldValues> = async (data) => {
    if (!isUpdate) {
      const response = await dispatch(
        createFollowUp({ data, router, setError, translate })
      );
      if (response?.payload) {
        handleFollowUps();
        dispatch(readFollowUp({ params: { filter: { status: "10" } } }));
        if (router.pathname === "/dashboard")
          dispatch(readDashboard({ params: { filter: { month: 1 } } }));
      }
    } else {
      const apiData = {
        ...data,
        id: id,
        [AddFollowUp.dateAndTime]: new Date(data[AddFollowUp.dateAndTime]).toISOString()
      }
      const response = await dispatch(
        updateFollowUp({ data: apiData, router, setError, translate })
      );
      if (response?.payload) {
        handleFollowUps();
        dispatch(readFollowUp({ params: { filter: { status: "10" } } }));
        if (router.pathname === "/dashboard")
          dispatch(readDashboard({ params: { filter: { month: 1 } } }));
      }
    }
  };

  return {
    fields,
    onSubmit,
    control,
    handleSubmit,
    errors,
    error,
    translate,
  };
};
