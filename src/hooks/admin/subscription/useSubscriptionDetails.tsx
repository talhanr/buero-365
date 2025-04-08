import { useTranslation } from "next-i18next";
import { useRouter } from "next/router";
import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/hooks/useRedux";
import { updateQuery } from "@/utils/update-query";
import { readSubscriptionDetail } from "@/api/slices/subscription/subscriptionSlice";

export default function usePlanDetail(stage: boolean) {
  const { t: translate } = useTranslation();
  const { loading, subscriptionDetails } = useAppSelector((state) => state.subscription);
  const dispatch = useAppDispatch();
  const router = useRouter();
  const id = router.query.plans;


  useEffect(() => {
    if (id) {
      dispatch(readSubscriptionDetail({ params: { filter: id } }))
    }
  }, [id]);

  const handleBack = () => {
    router.pathname = "/admin/subscription";
    delete router.query["plans"];
    updateQuery(router, router.locale as string);
  };
  return {
    handleBack,
    subscriptionDetails,
    loading,
    translate,
  };
}
