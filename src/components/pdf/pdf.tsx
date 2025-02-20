import { ProductPurchasedItemsDetails } from "./preview/productDetails/purchased-items-details";
import { PdfProps, TemplateType } from "@/types/types";
import { PaymentQRCodeDetails } from "./preview/qrCode/payment-qr-code-details";
import { ProductItemNewPage } from "./preview/productDetails/product-item-next-page";
import { Container } from "./container";
import { ServiceList } from "@/types/offers";
import { EmailTemplate } from "@/types/settings";

export const Pdf = <T,>({
  newPageData,
  pdfData,
  templateSettings,
  isQr,
  totalPages,
  emailTemplateSettings,
}: {
  pdfData: PdfProps<T>;
  newPageData: ServiceList[][];
  templateSettings: TemplateType | null;
  isQr?: boolean;
  totalPages: number;
  emailTemplateSettings: EmailTemplate | null;
}) => {
  return (
    <Container>
      <div className="flex flex-col gap-y-[30px]">
        {newPageData.length > 0 && (
          <ProductPurchasedItemsDetails
            {...pdfData}
            serviceItem={newPageData[0]}
            isShowTotal={newPageData.length === 1}
            templateSettings={templateSettings}
            totalPages={totalPages}
            isOffer={pdfData.isOffer}
          />
        )}
        {newPageData.slice(1).map((pageItems, index) => (
          <ProductItemNewPage
            key={index}
            serviceItem={pageItems}
            footerDetails={pdfData.footerDetails}
            headerDetails={pdfData.headerDetails}
            serviceItemFooter={pdfData.serviceItemFooter}
            isShowTotal={index === newPageData.length - 2}
            templateSettings={templateSettings}
            totalPages={totalPages}
            currPage={index + 2}
            emailTemplateSettings={emailTemplateSettings}
          />
        ))}

        {isQr && (
          <PaymentQRCodeDetails
            contactAddress={pdfData.contactAddress}
            headerDetails={pdfData.headerDetails}
          />
        )}
      </div>
    </Container>
  );
};
