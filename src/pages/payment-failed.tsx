import { BaseButton } from '@/base-components/ui/button/base-button';
import { updateQuery } from '@/utils/update-query';
import { useRouter } from 'next/router';
import React from 'react'
import paymentFailed from "@/assets/pngs/payment-failed-icon.png"
import Image from 'next/image';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import { Locale } from '@/types';
import { ErrorIcon } from '@/assets/svgs/components/error-icon';
export default function PaymentFailed() {
    const router = useRouter();

    const handleRedirect = () => {
        router.pathname = "/dashboard";
        updateQuery(router, router.locale as string);
    };
    return (
        <div className="flex justify-center items-center w-full min-h-[90vh] px-4 bg-[#F5F5F5]">
            <div className="flex flex-col justify-center items-center gap-8 bg-[#fff] px-4 py-8 lg:py-[50px] lg:px-[70px] rounded-3xl w-[100%] sm:w-[90%] md:w-[40%] lg:w-[35%]">
              <ErrorIcon />
                <h1 className="text-2xl font-medium text-center color-[#272727">
                    {translate("payments.something_went_wrong")}
                </h1>
                <div className="">
                    <p className="text-center text-base color-[#616161]">
                        {translate("payments.payment_failed_description")}
                    </p>
                    <p className="text-center text-base text-primary font-medium">info@buero-365.com</p>
                </div>
                <BaseButton
                    onClick={handleRedirect}
                    containerClassName="bg-primary rounded-lg p-2 w-full max-w-[376px]"
                    textClassName="text-[#fff] text-center"
                    buttonText={translate("payments.go_to_payments")}
                />
            </div>
        </div>
    )
}
export const getStaticProps = async ({ locale }: Locale) => ({
  props: {
    ...(await serverSideTranslations(locale, ["common"])),
  },
});