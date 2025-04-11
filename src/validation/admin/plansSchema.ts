import { PlanDetailFields } from "@/enums/admin/plans";
import * as yup from "yup";

export const generatePlansValidation = (translate: Function) => {
  return yup.object().shape({
    [PlanDetailFields.name]: yup.string().required(translate("validationMessages.required")),

    [PlanDetailFields.priceMonthly]: yup
      .number()
      .required(translate("validationMessages.required")),
    [PlanDetailFields.anuallDiscount]: yup
      .number()
      .required(translate("validationMessages.required")),
    [PlanDetailFields.employeeNo]: yup
      .number()
      .required(translate("validationMessages.required")),

    [PlanDetailFields.requestNo]: yup
      .number()
      .required(translate("validationMessages.required")),
    [PlanDetailFields.description]: yup
      .string()
      .required(translate("validationMessages.required")),
    [PlanDetailFields.accountingReports]: yup
      .boolean()
      .required(translate("validationMessages.required")),
    [PlanDetailFields.customEmails]: yup
      .boolean()
      .required(translate("validationMessages.required")),
    [PlanDetailFields.waterMark]: yup
      .boolean()
      .required(translate("validationMessages.required")),
    [PlanDetailFields.apifeature]: yup
      .boolean()
      .required(translate("validationMessages.required")),
    [PlanDetailFields.slug]: yup
      .string()
      .required(translate("validationMessages.required")),
    [PlanDetailFields.currency]: yup
      .string()
      .required(translate("validationMessages.required")),
    [PlanDetailFields.isTrialEnabled]: yup
      .boolean()
      .required(translate("validationMessages.required")),

    [PlanDetailFields.trialDays]: yup
      .number()
      .transform((value, originalValue) => (originalValue === "" ? undefined : value)) 
      .when("isTrialEnabled", {
        is: true,
        then: (schema) => schema.required(translate("validationMessages.required")),
        otherwise: (schema) => schema.notRequired(),
      }),
  });
};
