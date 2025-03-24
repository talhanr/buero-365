import { readPlan, upgradePlan } from '@/api/slices/company/companySlice';
import { updateModalType } from '@/api/slices/globalSlice/global';
import { readUserPlan } from '@/api/slices/settingSlice/settings';
import CreationCreated from '@/base-components/ui/modals1/CreationCreated';
import Cards from '@/components/pricing/Cards';
import { ModalConfigType, ModalType } from '@/enums/ui';
import { useAppDispatch, useAppSelector } from '@/hooks/useRedux';
import { useTranslation } from 'next-i18next';
import { useRouter } from 'next/router';
import React, { useEffect, useState } from 'react'

export default function UpgradePlan() {
    const [planTime, setPlanTime] = useState(0);
    const dispatch = useAppDispatch();
    const router = useRouter()
    const { t: translate } = useTranslation();
    const { userPlan } = useAppSelector(state => state.settings)
    const { modal } = useAppSelector(state => state.global)

    useEffect(() => {
        dispatch(readPlan({ params: { filter: {} } }));
        if (!userPlan) dispatch(readUserPlan({ data: {} }));
    }, []);

    const handleChoosePlan = async (planID: string) => {
        const apiData = {
            id: userPlan?.id,
            billingCycle: planTime === 0 ? "monthly" : "yearly",
            isFreeTrial: false,
            planId: planID
        }
        const response = await dispatch(
            upgradePlan({ data: { ...apiData } })
        );
        if (response?.payload) handleSuccess()
    };
    const handleSuccess = () => {
        dispatch(updateModalType({ type: ModalType.CREATION }))
    }
    const onClose = () => {
        dispatch(updateModalType({ type: ModalType.NONE }))

        router.push("/setting");
    }
    const MODAL_CONFIG: ModalConfigType = {
        [ModalType.CREATION]: (
            <CreationCreated
                onClose={onClose}
                heading={translate("common.modals.subs_updated")}
                subHeading={translate("common.modals.subs_updated_des")}
                route={onClose}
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
    )
}
