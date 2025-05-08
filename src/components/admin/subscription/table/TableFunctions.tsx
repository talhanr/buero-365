import React from "react";
import { useRouter } from "next/router";
import { useTranslation } from "next-i18next";

const TableFunctions = () => {
  const { t: translate } = useTranslation();

  return (
    <div className="flex justify-between items-center mb-4">
      <h1 className="text-2xl font-medium text-[#222B45]">
        {translate("admin.payment_history.heading")}
      </h1>

     
    </div>
  );
};

export default TableFunctions;
