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
    };
}
