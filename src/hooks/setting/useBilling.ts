import { useRouter } from "next/router";
import { useAppDispatch, useAppSelector } from "../useRedux";
import { useTranslation } from "next-i18next";
import { useEffect } from "react";
import { readUserPlan, readUserTransaction } from "@/api/slices/settingSlice/settings";


export interface GeneralBillingFormProps {
    onSuccess: () => void;
    onClose: () => void;
}

export default function useBilling() {
    const router = useRouter();
    const { t: translate } = useTranslation();
    const dispatch = useAppDispatch();
    const { loading, error, userPlan, transactions } = useAppSelector(
        (state) => state.settings
    );


    const handleDeleteAddress = (index: number) => {
        // if (!addressObj?.addresses) return;

        // setAddressObj((prevAddressObj) => {
        //     const newAddresses = prevAddressObj.addresses.filter(
        //         (_, i) => i !== index
        //     );
        //     const updatedAddressObj = { ...prevAddressObj, addresses: newAddresses };

        //     dispatch(setAddressSettings(updatedAddressObj));

        //     return updatedAddressObj;
        // });
    };

    const handleSaveSetings = async () => {
        // let apiData = {
        //     addresses: addressSettings?.addresses,
        // };
        // const response = await dispatch(
        //     updateAddressSetting({ data: apiData, router, translate })
        // );
        // if (response?.payload) onSuccess();
    };

    useEffect(() => {
        dispatch(readUserPlan({ data: {} }));
        dispatch(readUserTransaction({ data: { filter: {}, paginate: 0 } }))
    }, []);

    return {
        error,
        loading,
        userPlan,
        transactions,
        translate,
        handleSaveSetings,
        handleDeleteAddress,
    };
}
