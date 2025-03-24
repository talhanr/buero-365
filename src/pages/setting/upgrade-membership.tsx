import UpgradePlan from '@/components/setting/billing/UpgradePlan';
import { withLayout } from '@/hoc/withLayout';
import { Locale } from '@/types';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import React from 'react'

function UpgradeMembership() {
    return (
        <UpgradePlan />
    )
}
export default withLayout(UpgradeMembership);

export const getStaticProps = async ({ locale }: Locale) => ({
    props: {
        ...(await serverSideTranslations(locale, ["common"])),
    },
});
