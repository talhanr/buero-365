import { useRouter } from "next/router";
import { useAppDispatch, useAppSelector } from "../useRedux";
import { useTranslation } from "next-i18next";
import {
  FieldValues,
  SubmitHandler,
  useFieldArray,
  useForm,
} from "react-hook-form";
import { generateAddTaskValidationSchema } from "@/validation/modalsSchema";
import { addTaskFormField } from "@/components/calendar/add-task-fields";
import {
  createContractTask,
  readContractDetails,
  readContractTasks,
  setContractTaskDetails,
  updateContractTask,
} from "@/api/slices/contract/contractSlice";
import { yupResolver } from "@hookform/resolvers/yup";
import { useEffect, useRef, useState } from "react";
import moment from "moment";
import { DEFAULT_CONTRACT_TASK, staticEnums } from "@/utils/static";
import {
  calculateTax,
  formatDateTimeToDate,
  pdfDateFormat,
} from "@/utils/utility";
import { CustomerPromiseActionType } from "@/types/customer";
import { updateModalType } from "@/api/slices/globalSlice/global";

export interface AddTaskHookProps {
  isUpdate?: boolean;
  onIsModal?: React.Dispatch<React.SetStateAction<boolean>>;
  onSuccess: () => void;
  onUpdateSuccess: () => void;
}

export default function useAddTask({
  isUpdate,
  onIsModal,
  onSuccess,
  onUpdateSuccess,
}: AddTaskHookProps) {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { t: translate } = useTranslation();
  const { loading, error, taskDetail } = useAppSelector(
    (state) => state.contract
  );
  const { currentLanguage } = useAppSelector((state) => state.global);
  const { systemSettings } = useAppSelector((state) => state.settings);

  // const { id, clickedStartDate, clickedEndDate } = useAppSelector(
  //   (state) => state.global.modal.data ?? {}
  // );

  const [date, setDate] = useState(taskDetail?.date);
  const startDateRef = useRef<string | null>(null);
  const schema = generateAddTaskValidationSchema(translate);

  const { isContractId, taskId } = router.query;
  const {
    register,
    handleSubmit,
    control,
    trigger,
    formState: { errors },
    watch,
    setValue,
    reset,
  } = useForm<FieldValues>({ resolver: yupResolver<FieldValues>(schema) });

  const { fields: dateFields } = useFieldArray({
    control,
    name: "date",
  });

  const colour = watch("colour");
  const isAllDay = watch("isAllDay");
  const alertTime = watch("alertTime");
  const isRemainder = watch("remainder");
  const endDate = watch("date.0.endDate");

  useEffect(() => {
    if (taskId && taskDetail) {
      let filteredDate = taskDetail?.date;

      if (
        isUpdate &&
        taskDetail?.clickedStartDate &&
        taskDetail?.clickedEndDate
      ) {
        filteredDate = taskDetail?.date?.filter((date) =>
          moment(date.startDate).isSame(taskDetail?.clickedStartDate)
        );
      }

      if (filteredDate?.length > 0) {
        setDate(filteredDate);
        reset({
          title: taskDetail?.title,
          date: filteredDate?.map((dateItem) => ({
            ...dateItem,
            startDate: moment(dateItem.startDate).format("YYYY-MM-DDTHH:mm"),
            endDate: moment(dateItem.endDate).format("YYYY-MM-DDTHH:mm"),
          })),
          streetNumber: taskDetail?.address?.streetNumber,
          isAllDay: taskDetail?.isAllDay,
          note: taskDetail?.note,
          alertTime: taskDetail?.alertTime,
          colour: taskDetail?.colour,
        });

        startDateRef.current = filteredDate[0].startDate;
      }
    }
  }, [
    taskId,
    taskDetail,
    taskDetail?.clickedStartDate,
    taskDetail?.clickedEndDate,
  ]);

  useEffect(() => {
    const handleTaskCreation = (id: string) => {
      if (id) {
        dispatch(readContractDetails({ params: { filter: id } })).then(
          (res: CustomerPromiseActionType) => {
            const contractDetails = res?.payload;

            const updatedDates = contractDetails?.offerID?.date?.map(
              (dateItem: any) => {
                const { startDate, endDate } = dateItem;
                const taskTime = contractDetails?.offerID?.time || "00:00";

                const startMoment = moment(startDate)
                  .set({
                    hour: parseInt(taskTime.split(":")[0], 10),
                    minute: parseInt(taskTime.split(":")[1], 10),
                  })
                  .utc();

                let endMoment;

                if (endDate) {
                  endMoment = moment(endDate)
                    .set({
                      hour: parseInt(taskTime.split(":")[0], 10),
                      minute: parseInt(taskTime.split(":")[1], 10),
                    })
                    .add(1, "hour")
                    .utc();
                } else {
                  endMoment = startMoment.clone().add(1, "hour").utc();
                }

                return {
                  ...dateItem,
                  startDate: startMoment.format("YYYY-MM-DDTHH:mm:ss[Z]"),
                  endDate: endMoment.format("YYYY-MM-DDTHH:mm:ss[Z]"),
                };
              }
            );

            const customerName =
              contractDetails?.offerID?.leadID?.customerDetail?.fullName;
            const customerGender =
              contractDetails?.offerID?.leadID?.customerDetail?.gender;
            const customerEmail =
              contractDetails?.offerID?.leadID?.customerDetail?.email;
            const customerPhoneNumber =
              contractDetails?.offerID?.leadID?.customerDetail?.phoneNumber;
            const workDates = contractDetails?.offerID?.date;
            const time = contractDetails?.offerID?.time;
            const serviceItem =
              contractDetails?.offerID?.serviceDetail?.serviceDetail;
            const subTotal = contractDetails?.offerID?.subTotal;
            const taxType = contractDetails?.offerID?.taxType;
            const tax = contractDetails?.offerID?.taxAmount;
            const isDiscount = contractDetails?.offerID?.isDiscount;
            const discount = contractDetails?.offerID?.discountAmount;
            const discountType = contractDetails?.offerID?.discountType;
            const grandTotal = contractDetails?.offerID?.total;

            const calculatedDiscount =
              discountType && discountType === "Amount"
                ? discount
                : calculateTax(Number(discount), Number(subTotal));

            const calculatedTax =
              (taxType &&
                calculateTax(
                  Number(tax),
                  Number(
                    Number(subTotal) -
                      Number(isDiscount ? calculatedDiscount : 0)
                  )
                )) ||
              0;

            const discountAmount = (Number(discount) / 100) * Number(subTotal);

            const discountValue =
              discountType && discountType === "Amount"
                ? discount
                : discountAmount;

            const totalAfterDiscount =
              discountType && discountType === "Amount"
                ? Number(subTotal) - Number(discount)
                : Number(subTotal) - Number(discountAmount);

            const noteDetail = `
                                  <span style="font-size: 16px; font-weight: 600; color: #4A13E7;">
                                      ${translate(
                                        "contracts.card_content.heading"
                                      )}.
                                  </span>
                                  
                                  <div style="display: flex; flex-direction: column;">
                                      <div style="display: flex; align-items: center; gap: 4px;">
                                          <span style="font-size: 14px; font-weight: 400; color: #2A2E3A;">
                                              ${translate(
                                                "pdf.label_nr_contract"
                                              )} ${translate("pdf.no")}:
                                          </span>
                                          <span style="font-size: 14px; font-weight: 400; color: #4A13E7;">
                                              ${contractDetails?.contractNumber}
                                          </span>
                                      </div>
                                      <div style="display: flex; align-items: center; gap: 4px;">
                                          <span style="font-size: 14px; font-weight: 400; color: #2A2E3A;">
                                              ${translate("pdf.offer_date")}:
                                          </span>
                                          <span style="font-size: 14px; font-weight: 400; color: #4A13E7;">
                                              ${pdfDateFormat(
                                                contractDetails?.createdAt ||
                                                  "",
                                                currentLanguage || "de"
                                              )}
                                          </span>
                                      </div>
                                      <div style="display: flex; align-items: center; gap: 4px;">
                                          <span style="font-size: 14px; font-weight: 400; color: #2A2E3A;">
                                              ${translate("pdf.created_by")}:
                                          </span>
                                          <span style="font-size: 14px; font-weight: 400; color: #4A13E7;">
                                              ${
                                                contractDetails?.createdBy
                                                  ?.fullName ||
                                                contractDetails?.offerID
                                                  ?.createdBy?.fullName
                                              }
                                          </span>
                                      </div>
                                  </div>
                                  
                                  <br />
                                  
                                  <span style="font-size: 16px; font-weight: 600; color: #FE9244;">
                                      ${translate("customers.tab_heading")}.
                                  </span>
                                  
                                  <div style="display: flex; flex-direction: column;">
                                  ${
                                    customerName && customerName.trim() !== ""
                                      ? `<div style="display: flex; align-items: center; gap: 4px;">
                                        <span style="font-size: 14px; font-weight: 400; color: #2A2E3A;">
                                            ${translate("pdf.name")}:
                                        </span>
                                        <span style="font-size: 14px; font-weight: 400; color: #FE9244;">
                                            ${customerName}
                                        </span>
                                    </div>`
                                      : ""
                                  }
                                  
                                      ${
                                        customerEmail &&
                                        customerEmail.trim() !== ""
                                          ? `<div style="display: flex; align-items: center; gap: 4px;">
                                          <span style="font-size: 14px; font-weight: 400; color: #2A2E3A;">
                                              ${translate("pdf.email")}:
                                          </span>
                                          <span style="font-size: 14px; font-weight: 400; color: #FE9244;">
                                              ${customerEmail}
                                          </span>
                                      </div>`
                                          : ""
                                      }
                                      ${
                                        customerPhoneNumber &&
                                        customerPhoneNumber.trim() !== ""
                                          ? `<div style="display: flex; align-items: center; gap: 4px;">
                                          <span style="font-size: 14px; font-weight: 400; color: #2A2E3A;">
                                              ${translate("pdf.phone")}:
                                          </span>
                                          <span style="font-size: 14px; font-weight: 400; color: #FE9244;">
                                              ${customerPhoneNumber}
                                          </span>
                                      </div>`
                                          : ""
                                      }
                                  </div>
                                  
                                  <br />
                                  
                                  <span style="font-size: 16px; font-weight: 600; color: #4A13E7;">
                                      ${translate(
                                        "contracts.table_headings.title"
                                      )}.
                                  </span>
                                  <p style="font-size: 16px; font-weight: 500; color: #2A2E3A;">
                                      ${contractDetails?.title}
                                  </p>
                                  
                                  <br />
                                  
                                  ${
                                    contractDetails?.offerID?.addressID?.address
                                      ?.length > 0
                                      ? `
                                        <span style="font-size: 16px; font-weight: 600; color: #FE9244;">
                                          ${translate(
                                            "customers.details.address_details"
                                          )}.
                                        </span>
                                        <div style="display: flex; flex-direction: column; gap: 8px;">
                                          ${contractDetails?.offerID?.addressID?.address
                                            ?.map(
                                              (address: any, index: number) => `
                                              <div key=${index} style="display: flex; flex-direction: column; gap: 2px;">
                                                <p style="font-size: 14px; font-weight: 500; color: #2A2E3A;">
                                                  ${address.label}:
                                                </p>
                                                <p style="font-size: 14px; font-weight: 500; color: #2A2E3A;">
                                                  ${address.streetNumber}, ${
                                                address.postalCode
                                              }, ${
                                                (address.country,
                                                address.description || "")
                                              }
                                                </p>
                                              </div>
                                            `
                                            )
                                            .join("")}
                                        </div>
                                      `
                                      : ""
                                  }
                                  
                                  <br />
                                  
                                  
                                  <div style="display: flex; flex-direction: column; gap: 2px;">
                                      <span style="font-size: 14px; font-weight: 600; color: #45C769;">
                                          ${
                                            workDates?.length === 1
                                              ? translate("pdf.work_date")
                                              : translate("pdf.work_dates")
                                          }
                                          :
                                      </span>
                                     <span style="font-size: 14px; font-weight: 400; color: #4A13E7;">
                          ${workDates
                            ?.map(
                              (date: any, index: number) =>
                                `${formatDateTimeToDate(date.startDate)}${
                                  date.endDate
                                    ? " bis " +
                                      formatDateTimeToDate(date.endDate) +
                                      (workDates?.length - 1 != index
                                        ? ", "
                                        : ".")
                                    : workDates?.length - 1 != index
                                    ? ", "
                                    : "."
                                }`
                            )
                            .join("")}
                          ${time ? ` Um ${time} Uhr` : ""}
                        </span>
                        
                                  </div>
                                  
                                  <br />
                                  ${
                                    serviceItem?.length > 0
                                      ? `<span style="font-size: 16px; font-weight: 600; color: #4A13E7;">
                                            ${translate(
                                              "services.service_detail_tab"
                                            )}
                                         </span>
                                          
                                         <figure class="table" style="width: 100%; margin: 0; padding: 0;">
                                         <table style="width: 100%; border-collapse: separate; border-spacing: 0; border: 0px solid black; margin-top: 8px;">
                                           <tbody>
                                             ${serviceItem
                                               ?.map(
                                                 (item: any, index: number) => `
                                                 <tr>
                                                   <td style="padding: 8px; background-color: #F6F7F8; border: 0px solid black;">
                                                     <div key=${index} style="padding:8px; border-radius: 4px;">
                                                       <div style="display: flex; gap: 8px;">
                                                         <span style="font-size: 14px; font-weight: 500; color: #4A13E7;">
                                                           ${translate(
                                                             "common.title"
                                                           )}:&nbsp;&nbsp;
                                                         </span>
                                                         <span style="font-size: 14px; font-weight: 400; color: #2A2E3A;">
                                                           ${item?.serviceTitle}
                                                         </span>
                                                       </div>
                                  
                                                       ${
                                                         item?.description
                                                           ? `<div style="">
                                                                <span style="font-size: 14px; font-weight: 500; color: #4A13E7;">
                                                                  ${translate(
                                                                    "pdf.description"
                                                                  )}:&nbsp;&nbsp;
                                                                </span>
                                                                <span style="font-size: 14px; font-weight: 400; color: #2A2E3A;">
                                                                  ${
                                                                    item?.description
                                                                  }
                                                                </span>
                                                              </div>`
                                                           : ""
                                                       }
                                  
                                                       <div style="">
                                                          ${
                                                            item?.count
                                                              ? `<span style="">
                                                                  <span style="font-size: 14px; font-weight: 500; color: #4A13E7;">
                                                                    ${translate(
                                                                      "contracts.service_details.count"
                                                                    )}:&nbsp;&nbsp;
                                                                  </span>
                                                                  <span style="font-size: 14px; font-weight: 400; color: #2A2E3A;">
                                                                    ${
                                                                      item?.count
                                                                    }&nbsp;&nbsp;&nbsp;&nbsp;
                                                                  </span>
                                                                </span>`
                                                              : ""
                                                          }
                                                          ${
                                                            item?.unit
                                                              ? `<span>
                                                                  <span style="font-size: 14px; font-weight: 500; color: #4A13E7;">
                                                                    ${translate(
                                                                      "contracts.service_details.unit"
                                                                    )}:&nbsp;&nbsp;
                                                                  </span>
                                                                  <span style="font-size: 14px; font-weight: 400; color: #2A2E3A;">
                                                                    ${
                                                                      item?.unit
                                                                    }&nbsp;&nbsp;&nbsp;&nbsp;
                                                                  </span>
                                                                </span>`
                                                              : ""
                                                          }
                                                          ${
                                                            item?.price
                                                              ? `<span>
                                                                  <span style="font-size: 14px; font-weight: 500; color: #4A13E7;">
                                                                    ${translate(
                                                                      "contracts.service_details.price"
                                                                    )}:&nbsp;&nbsp;
                                                                  </span>
                                                                  <span style="font-size: 14px; font-weight: 400; color: #2A2E3A;">
                                                                    ${
                                                                      item?.price
                                                                    }&nbsp;&nbsp;&nbsp;&nbsp;
                                                                  </span>
                                                                </span>`
                                                              : ""
                                                          }
                                                          ${
                                                            item?.discount
                                                              ? `<span>
                                                                  <span style="font-size: 14px; font-weight: 500; color: #4A13E7;">
                                                                    ${translate(
                                                                      "common.discount"
                                                                    )}:&nbsp;&nbsp;
                                                                  </span>
                                                                  <span style="font-size: 14px; font-weight: 400; color: #2A2E3A;">
                                                                    ${
                                                                      item?.discount
                                                                    }&nbsp;&nbsp;&nbsp;&nbsp;
                                                                  </span>
                                                                </span>`
                                                              : ""
                                                          }
                                                          ${
                                                            item?.totalPrice
                                                              ? `<span>
                                                                  <span style="font-size: 14px; font-weight: 500; color: #4A13E7;">
                                                                    ${translate(
                                                                      "pdf.total"
                                                                    )}:&nbsp;&nbsp;
                                                                  </span>
                                                                  <span style="font-size: 14px; font-weight: 400; color: #2A2E3A;">
                                                                    ${
                                                                      item?.totalPrice
                                                                    }&nbsp;&nbsp;&nbsp;&nbsp;
                                                                  </span>
                                                                </span>`
                                                              : ""
                                                          }
                                                        </div>
                                                     </div>
                                                   </td>
                                                 </tr>
                                                 
                                                 <tr><td style="height: 12px; border: 0px solid black;"></td></tr>`
                                               )
                                               .join("")}
                                           </tbody>
                                         </table></figure>`
                                      : ""
                                  }     
                                  </div>
                                  <br />
                                  ${
                                    subTotal
                                      ? `<p>
                                          <span style="font-size: 14px; font-weight: 600; color: #2A2E3A;">
                                            ${translate("pdf.sub_total")}:
                                          </span>
                                          <span style="font-size: 14px; font-weight: 400; color: #2A2E3A;">
                                            ${Number(subTotal).toFixed(2)} ${
                                          systemSettings?.currency
                                        }
                                          </span>
                                        </p>`
                                      : ""
                                  }
                                  ${
                                    discount && discount !== 0 && discountValue
                                      ? `<p>
                                          <span style="font-size: 14px; font-weight: 600; color: #2A2E3A;">
                                            ${translate("pdf.discount")}:
                                          </span>
                                          <span style="font-size: 14px; font-weight: 400; color: #2A2E3A;">
                                            - ${Number(discountValue).toFixed(
                                              2
                                            )} ${systemSettings?.currency}
                                            ${
                                              discountType &&
                                              discountType === "Percent"
                                                ? `(${discount}%)`
                                                : ""
                                            }
                                          </span>
                                        </p>`
                                      : ""
                                  }
                                  ${
                                    totalAfterDiscount
                                      ? `<p>
                                          <span style="font-size: 14px; font-weight: 600; color: #2A2E3A;">
                                            ${translate(
                                              "pdf.total_after_discount"
                                            )}:
                                          </span>
                                          <span style="font-size: 14px; font-weight: 400; color: #2A2E3A;">
                                            ${Number(
                                              totalAfterDiscount
                                            ).toFixed(2)} ${
                                          systemSettings?.currency
                                        }
                                          </span>
                                        </p>`
                                      : ""
                                  }
                                  ${
                                    tax && calculatedTax
                                      ? `<p>
                                          <span style="font-size: 14px; font-weight: 600; color: #2A2E3A;">
                                            Mwst (${tax}%):
                                          </span>
                                          <span style="font-size: 14px; font-weight: 400; color: #2A2E3A;">
                                            ${Number(calculatedTax).toFixed(
                                              2
                                            )} ${systemSettings?.currency}
                                          </span>
                                        </p>`
                                      : ""
                                  }
                                  ${
                                    grandTotal
                                      ? `<span style="background-color: #404F6A;">
                                          <span style="background-color: #404F6A; font-weight: 600;">
                                            <span style="color: #fff">${translate(
                                              "pdf.grand_total"
                                            )}</span>: 
                                          </span>
                                          <span style="font-size: 14px; font-weight: 400; background-color: #404F6A;">
                                            <span style="color: #fff">${Number(
                                              grandTotal
                                            ).toFixed(2)} ${
                                          systemSettings?.currency
                                        }</span>
                                          </span>
                                        </span>`
                                      : ""
                                  }
                                  `;

            dispatch(
              setContractTaskDetails({
                id: "convert",
                colour: "#38AD38",
                contractID: contractDetails?.id,
                date: updatedDates,
                title:
                  (contractDetails?.title || "") +
                  " " +
                  translate(`gender.${customerGender}`) +
                  " " +
                  customerName,
                isAllDay: false,
                type: "Contract",
                alertTime: 15,
                note: noteDetail,
              })
            );

            // dispatch(updateModalType(ModalType.NONE));
          }
        );
      }
    };
    if (isContractId) {
      handleTaskCreation(isContractId as string);
    }
  }, [isContractId, taskDetail]);

  useEffect(() => {
    if (isContractId && taskDetail.id) {
      reset({
        title: taskDetail?.title,
        date: taskDetail?.date?.map((dateItem) => ({
          ...dateItem,
          startDate: moment(dateItem.startDate).format("YYYY-MM-DDTHH:mm"),
          endDate: moment(dateItem.endDate).format("YYYY-MM-DDTHH:mm"),
        })),
        streetNumber: taskDetail?.address?.streetNumber,
        isAllDay: taskDetail?.isAllDay,
        note: taskDetail?.note,
        alertTime: taskDetail?.alertTime,
        colour: taskDetail?.colour,
        type: taskDetail?.type,
      });
    }
  }, [isContractId, taskDetail]);

  const handleDateChange = (name: string, value: string) => {
    const indexMatch = name.match(/date\.(\d+)\.startDate/);
    if (!indexMatch) return;

    const index = parseInt(indexMatch[1], 10);
    const startMoment = moment(value);

    if (isUpdate) {
      const minutesInDiff = moment(value).diff(startDateRef.current, "minutes");

      if (isAllDay) {
        if (watch(`date.${index}.endDate`) === startDateRef.current) {
          setValue(`date.${index}.endDate`, startMoment.format("YYYY-MM-DD"));
        }
      } else {
        const newEndDate = moment(endDate)
          .add(minutesInDiff, "minutes")
          .format("YYYY-MM-DDTHH:mm");

        if (watch(`date.${index}.endDate`) === startDateRef.current) {
          setValue(`date.${index}.endDate`, newEndDate);
        }
      }
    } else {
      if (isAllDay) {
        const newEndDate = startMoment.format("YYYY-MM-DD");
        setValue(`date.${index}.endDate`, newEndDate);
      } else {
        const newEndDate = startMoment
          .add(60, "minutes")
          .format("YYYY-MM-DDTHH:mm");
        setValue(`date.${index}.endDate`, newEndDate);
      }
    }

    startDateRef.current = value;
  };

  const taskFields = addTaskFormField(
    register,
    loading,
    isRemainder,
    dateFields?.length ? dateFields?.length : 1,
    setValue,
    watch,
    control,
    isAllDay,
    colour,
    alertTime,
    trigger,
    date,
    handleDateChange
  );

  const onSubmit: SubmitHandler<FieldValues> = async (data) => {
    const formattedData: any = {
      title: data.title,
      date: isUpdate
        ? taskDetail?.date?.map((item) => {
            if (moment(item.startDate).isSame(taskDetail?.clickedStartDate)) {
              return {
                startDate: data.isAllDay
                  ? moment(data.date[0].startDate).format("YYYY-MM-DD")
                  : moment(data.date[0].startDate).toISOString(),
                endDate: data.isAllDay
                  ? moment(data.date[0].endDate).format("YYYY-MM-DD")
                  : moment(data.date[0].endDate).toISOString(),
              };
            }
            return item;
          })
        : data.date?.map((dateItem: any) => ({
            startDate: data.isAllDay
              ? moment(dateItem.startDate).format("YYYY-MM-DD")
              : moment(dateItem.startDate).toISOString(),
            endDate: data.isAllDay
              ? moment(dateItem.endDate).format("YYYY-MM-DD")
              : moment(dateItem.endDate).toISOString(),
          })),
      isAllDay: data.isAllDay,
      // colour:
      //   data.colour === "#38AD38"
      //     ? "#CFF1C9"
      //     : data.colour === "#BB060B"
      //     ? "#F7C1BF"
      //     : data.colour === "#467EDB"
      //     ? "#D2E2FC"
      //     : data?.colour,
      colour: data?.colour,
      note: data.note,
      address: {
        streetNumber: data.streetNumber,
      },
      type:
        staticEnums["TaskType"][taskDetail?.type] ||
        staticEnums["TaskType"]["Task"],
    };

    if (taskDetail?.contractID) {
      formattedData.contractID = taskDetail?.contractID;
    }

    if (isRemainder) {
      formattedData.alertTime = data.alertTime;
    }

    const res = isUpdate
      ? await dispatch(
          updateContractTask({
            data: { ...formattedData, id: taskDetail?.id },
            router,
            translate,
          })
        )
      : await dispatch(
          createContractTask({ data: formattedData, router, translate })
        );

    if (res?.payload) {
      if (!isUpdate) {
        const { isContractId, ...restQuery } = router.query;
        router.replace(
          {
            pathname: router.pathname,
            query: restQuery,
          },
          undefined,
          { shallow: true }
        );

        await dispatch(
          readContractTasks({ params: { filter: {}, paginate: 0 } })
        );

        onIsModal && onIsModal(false);
        onSuccess();
      } else {
        const { isUpdateTask, taskId, ...restQuery } = router.query;
        router.replace(
          {
            pathname: router.pathname,
            query: restQuery,
          },
          undefined,
          { shallow: true }
        );

        await dispatch(
          readContractTasks({ params: { filter: {}, paginate: 0 } })
        );
        onIsModal && onIsModal(false);
        onUpdateSuccess();
      }
    }
  };

  return {
    error,
    handleSubmit,
    errors,
    fields: taskFields,
    onSubmit,
    isRemainder,
  };
}
