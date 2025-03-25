import React from "react";
import PlanComp from "./PlanComp";
import UpgradeSection from "./UpgradeSection";
import PaymentHistory from "./PaymentHistory";
import TableLayout from "@/layout/TableLayout";
import useBilling from "@/hooks/setting/useBilling";
import { ButtonClickFunction } from "@/types";

const Billing = ({ handleEditPayment, handleUpdateCardDetails }: { handleEditPayment: ButtonClickFunction, handleUpdateCardDetails: ButtonClickFunction }) => {
  const { userPlan, transactions } = useBilling()
  return (
    <>
      <div className="grid grid-cols-3 gap-x-3 gap-y-3 xl:gap-y-0">
        <div className="col-span-3 xl:col-span-2 ">
          <PlanComp userPlan={userPlan} handleEditPayment={handleEditPayment} />
        </div>

        <div className="col-span-3 xl:col-span-1">
          <UpgradeSection handleEditPayment={handleEditPayment} handleUpdateCardDetails={handleUpdateCardDetails} userPlan={userPlan}/>
        </div>
      </div>
      <TableLayout>
        <PaymentHistory transactions={transactions} />
      </TableLayout>
    </>
  );
};

export default Billing;
