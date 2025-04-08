import { Layout } from "@/layout";
import React from "react";
import FormCard from "@/layout/customers/FormCard";
import { CustomPuffLoader } from "@/base-components/ui/loader/puff-loader";
import { BackIcon } from "@/assets/svgs/components/back-icon";
import useSubscriptionDetail from "@/hooks/admin/subscription/useSubscriptionDetails";
import PlansForm from "../../plans/Form";
import LeadsCardLayout from "@/layout/Leads/LeadsCardLayout";
import { formatDateToCustomFormat, getSubscriptionColor } from "@/utils/utility";

const SubscriptionDetails = () => {
  const {
    subscriptionDetails,
    loading,
    translate,
    handleBack,
  } = useSubscriptionDetail(true);

  return (
    <Layout>
      {loading ? (
        <CustomPuffLoader />
      ) : (
        <FormCard containerClassName="p-5">
          <div className="flex items-center gap-x-4 border-b border-b-[#000] border-opacity-10 pb-5">
            <BackIcon onClick={handleBack} />
            <p className="font-semibold text-lg xMini:text-2xl">
              {translate("common.subscription_detail")}
            </p>
          </div>
          <LeadsCardLayout>
            <div className="my-5 p-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-4 gap-x-3 gap-y-5 rounded-lg px-2 py-3 bg-[#EDF4FF]">
                <div>
                  <label className="text-[#4D4D4D] mb-3 block text-sm">
                    {translate("admin.payment_details.refID")}
                  </label>
                  <div className="rounded-lg border border-[#EBEBEB] bg-white p-4 text-[#4B4B4B] font-medium min-h-[58px] truncate">
                    {subscriptionDetails?.refID}
                  </div>
                </div>
                <div>
                  <label className="text-[#4D4D4D] mb-3 block text-sm">
                    {translate(
                      "admin.payment_details.slug"
                    )}
                  </label>
                  <div className="rounded-lg border border-[#EBEBEB] bg-white p-4 text-[#4B4B4B] font-medium min-h-[58px] truncate">
                    {subscriptionDetails?.slug}
                  </div>
                </div>
                <div>
                  <label className="text-[#4D4D4D] mb-3 block text-sm">
                    {translate(
                      "admin.payment_details.billingCycle"
                    )}
                  </label>
                  <div
                    className="rounded-lg border border-[#EBEBEB] bg-white p-4 text-[#4B4B4B] font-medium min-h-[58px] truncate"
                    style={{
                      overflow: "hidden",
                      whiteSpace: "nowrap",
                      textOverflow: "ellipsis",
                      maxWidth: "100%",
                    }}
                  >
                    {translate(`Subscription.billingCycle.${subscriptionDetails?.billingCycle}`)}
                  </div>
                </div>
                <div>
                  <label className="text-[#4D4D4D] mb-3 block text-sm">
                    {translate("admin.payment_details.companyName")}
                  </label>
                  <div className="rounded-lg border border-[#EBEBEB] bg-white p-4 text-[#4B4B4B] font-medium min-h-[58px] truncate">
                    {typeof subscriptionDetails?.company !== "string" && subscriptionDetails?.company?.companyName}
                  </div>
                </div>
                <div>
                  <label className="text-[#4D4D4D] mb-3 block text-sm">
                    {translate(
                      "admin.payment_details.createdAt"
                    )}
                  </label>
                  <div className="rounded-lg border border-[#EBEBEB] bg-white p-4  text-[#4B4B4B] font-medium min-h-[58px] truncate">
                    {formatDateToCustomFormat(subscriptionDetails?.createdAt!, "DD.MM.YYYY")}
                  </div>
                </div>
                {/* <div>
                  <label className="text-[#4D4D4D] mb-3 block text-sm">
                    {translate(
                      "admin.payment_details.hasUsedTrial"
                    )}
                  </label>
                  <div className="rounded-lg border border-[#EBEBEB] bg-white p-4  text-[#4B4B4B] font-medium min-h-[58px] truncate">
                    {"subscriptionDetails?.company?.phoneNumber"}
                  </div>
                </div> */}
              </div>

              <div className="mt-5">

                <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-4 gap-x-3 gap-y-5 rounded-lg px-2 py-3 bg-[#EDF4FF]">

                  <div>
                    <label className="text-[#4D4D4D] mb-3 block text-sm">
                      {translate(
                        "admin.payment_details.startDate"
                      )}
                    </label>
                    <div className="rounded-lg border border-[#EBEBEB] bg-white p-4 text-[#4B4B4B] font-medium min-h-[58px] truncate">
                      {formatDateToCustomFormat(subscriptionDetails?.startDate!, "DD.MM.YYYY")}

                    </div>
                  </div>
                  <div>
                    <label className="text-[#4D4D4D] mb-3 block text-sm">
                      {translate(
                        "admin.payment_details.nextBillingDate"
                      )}
                    </label>
                    <div className="rounded-lg border border-[#EBEBEB] bg-white p-4 text-[#4B4B4B] font-medium min-h-[58px] truncate">
                      {formatDateToCustomFormat(subscriptionDetails?.nextBillingDate!, "DD.MM.YYYY")}

                    </div>
                  </div>
                  <div>
                    <label className="text-[#4D4D4D] mb-3 block text-sm">
                      {translate("admin.payment_details.status")}
                    </label>
                    <div className={`rounded-lg broder border-[#EBEBEB] bg-white text-[${getSubscriptionColor(subscriptionDetails?.status!)}] p-4  font-medium min-h-[58px] truncate`}>
                      {translate(`Subscription.status.${subscriptionDetails?.status}`)}

                    </div>
                  </div>

                </div>
              </div>

              <div className="mt-5">

                <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-4 gap-x-3 gap-y-5 rounded-lg px-2 py-3 bg-[#EDF4FF]">

                  <div>
                    <label className="text-[#4D4D4D] mb-3 block text-sm">
                      {translate(
                        "admin.plan_details.plans_name"
                      )}
                    </label>
                    <div className="rounded-lg border border-[#EBEBEB] bg-white p-4 text-[#4B4B4B] font-medium min-h-[58px] truncate">
                      {subscriptionDetails?.plan?.planName}

                    </div>
                  </div>
                  <div>
                    <label className="text-[#4D4D4D] mb-3 block text-sm">
                      {translate(
                        "admin.plan_details.pricing"
                      )}
                    </label>
                    <div className="rounded-lg border border-[#EBEBEB] bg-white p-4 text-[#4B4B4B] font-medium min-h-[58px] truncate">
                      {subscriptionDetails?.plan?.monthlyPrice}

                    </div>
                  </div>
                  <div>
                    <label className="text-[#4D4D4D] mb-3 block text-sm">
                      {translate("admin.plan_details.yearly_price")}
                    </label>
                    <div className={`rounded-lg broder border-[#EBEBEB] bg-white text-[#4B4B4B] p-4  font-medium min-h-[58px] truncate`}>
                      {subscriptionDetails?.plan?.yearlyPrice}

                    </div>
                  </div>

                </div>
              </div>
            </div>
          </LeadsCardLayout>

        </FormCard>
      )}

    </Layout>
  );
};

export default SubscriptionDetails;
