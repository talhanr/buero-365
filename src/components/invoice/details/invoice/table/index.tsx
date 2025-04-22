import React from "react";
import TableRows from "./TableRows";
import TableLayout from "@/layout/TableLayout";
import TableHeading from "./TableHeading";
import { InvoiceDetailsTableProps } from "@/types/invoice";
import { TableCardLayout } from "@/layout/TableCardLayout";

export default function InvoiceDetailsTable({
  collectiveInvoice,
  handlePaymentStatusUpdate,
  handleInvoiceStatusUpdate,
  handleInvoiceEdit,
  handleRecurringInvoiceEdit,
  onPaymentStatusChange,
}: InvoiceDetailsTableProps) {
  const isRemainder = collectiveInvoice.some(
    (invoice) => invoice.remindersCount != 0
  );
  console.log(isRemainder);
  return (
    <TableCardLayout>
      <TableLayout>
        <TableHeading isRemainder={isRemainder} />
        <TableRows
          dataToAdd={collectiveInvoice}
          handleInvoiceStatusUpdate={handleInvoiceStatusUpdate}
          handlePaymentStatusUpdate={handlePaymentStatusUpdate}
          handleInvoiceEdit={handleInvoiceEdit}
          handleRecurringInvoiceEdit={handleRecurringInvoiceEdit}
          onPaymentStatusChange={onPaymentStatusChange}
        />
      </TableLayout>
    </TableCardLayout>
  );
}
