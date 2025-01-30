import { FilterType } from "@/types";
import React, { SetStateAction } from "react";
import CustomerFilter from "./customer-filter";
import { useTranslation } from "next-i18next";

export interface TableFunctionsProps {
  filter: FilterType;
  setFilter: SetStateAction<any>;
  handleFilterChange: (query: FilterType) => void;
}

const TableFunctions = ({
  filter,
  setFilter,
  handleFilterChange,
}: TableFunctionsProps) => {
  const { t: translate } = useTranslation();

  return (
    <div className="flex flex-col mlg:flex-row justify-between mlg:items-center mb-4 gap-y-3">
      <h1 className="text-2xl font-medium text-[#222B45]">
        {translate("customers.title")}
      </h1>

      <CustomerFilter
        filter={filter}
        setFilter={setFilter}
        handleFilterChange={handleFilterChange}
      />
    </div>
  );
};

export default TableFunctions;
