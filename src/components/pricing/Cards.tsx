import React from "react";
import { useAppSelector } from "@/hooks/useRedux";
import { useEmptyStates } from "@/utils/hooks";
import PlanInfo from "./PlanInfo";

const Cards = ({ planTime, handleChoosePlan }: { planTime: number, handleChoosePlan: (planID: string) => void }) => {
  const { plan, loading } = useAppSelector((state) => state.company);

  
  const CurrentComponent = useEmptyStates(
    <PlanInfo
      plan={plan}
      handleChoosePlan={handleChoosePlan}
      loading={loading}
      planTime={planTime}
    />,
    plan?.length > 0,
    loading
  );

  return CurrentComponent;
};

export default Cards;
