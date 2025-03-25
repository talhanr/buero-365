import React, { useEffect, useState } from "react";
import Cards from "@/components/pricing/Cards";
import { useAppDispatch, useAppSelector } from "@/hooks/useRedux";
import { chooseCompanyPlan, readPlan } from "@/api/slices/company/companySlice";
import { useTranslation } from "next-i18next";
import { Locale } from "@/types";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import { useRouter } from "next/router";
import { ModalConfigType, ModalType } from "@/enums/ui";
import RecordCreateSuccess from "@/base-components/ui/modals1/OfferCreated";
import { updateModalType } from "@/api/slices/globalSlice/global";

const Pricing = () => {
  const [planTime, setPlanTime] = useState(0);
  const { modal } = useAppSelector(state => state.global)
  const dispatch = useAppDispatch();
  const { t: translate } = useTranslation();
  const router = useRouter()
  useEffect(() => {
    dispatch(readPlan({ params: { filter: {} } }));
  }, []);
  const handleChoosePlan = async (planID: string) => {
    const apiData = {
      plan: planID,
      billingCycle: planTime === 0 ? "monthly" : "yearly",
      isFreeTrial: false
    }
    const response = await dispatch(
      chooseCompanyPlan({ data: { ...apiData } })
    );
    if (response?.payload?.paymentPageUrl) {
      window.open(response?.payload?.paymentPageUrl, "_blank")
    }
  };

  const onClose = () => {
    dispatch(
      updateModalType({
        type: ModalType.NONE,
      })
    );
    router.push("/dashboard");
  };

  const MODAL_CONFIG: ModalConfigType = {

    [ModalType.CREATE_SUCCESS]: (
      <RecordCreateSuccess
        onClose={onClose}
        modelHeading={translate("common.modals.subs_updated")}
        modelSubHeading={translate("common.modals.subs_add_des")}
        routeHandler={() => router.push("/dashboard")}
      />
    ),

  };
  const renderModal = () => {
    return MODAL_CONFIG[modal.type] || null;
  };
  return (
    <div className="flex flex-col justify-center min-h-screen">
      <div className="mx-auto max-w-[1080px] shadow-loginCard pt-[62px] pb-11 px-[52px] rounded-2xl">
        <div className="flex justify-between">
          <div className="max-w-[470px]">
            <h1 className="text-[#000] text-[26px] font-medium mb-3 tracking-[-0.2px]">
              {translate("pricing_details.heading")}
            </h1>
            <p className="text-xs text-dark tracking-[0.36px]">
              {translate("pricing_details.sub_heading")}
            </p>
          </div>

          <div className="border-[#00000012] border-[0.3px] bg-white rounded-full in-w-[139px] w-fit flex items-center space-x-1 p-[3px] text-xs h-fit font-semibold filter-shadow text-[#1E1E1EAD]">
            <span
              onClick={() => setPlanTime(0)}
              className={`px-[10px] py-[6px] ${planTime === 0 && " pricing-gradient text-white rounded-full"
                }   cursor-pointer`}
            >
              {translate("pricing_details.monthly")}
            </span>
            <span
              onClick={() => setPlanTime(1)}
              className={`px-[10px] py-[6px] ${planTime === 1 && " pricing-gradient text-white rounded-full"
                }   cursor-pointer`}
            >
              {translate("pricing_details.yearly")}
            </span>
          </div>
        </div>
        <Cards planTime={planTime} handleChoosePlan={handleChoosePlan} />
      </div>
      {renderModal()}
    </div>
  );
};

export default Pricing;

export const getStaticProps = async ({ locale }: Locale) => ({
  props: {
    ...(await serverSideTranslations(locale, ["common"])),
  },
});
