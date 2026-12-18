import * as core from '../../core';

export interface WhatsAppTemplateDocumentParamDetails {
  link: string;
  filename?: string;
}
/**
 * zurg schema for the WhatsAppTemplateDocumentParamDetails model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const whatsAppTemplateDocumentParamDetails: core.serialization.Schema<
  any,
  WhatsAppTemplateDocumentParamDetails
> = core.serialization.object({
  link: core.serialization.string(),
  filename: core.serialization.string().optional(),
});
export const whatsAppTemplateDocumentParamDetailsResponse = whatsAppTemplateDocumentParamDetails;
export const whatsAppTemplateDocumentParamDetailsRequest = whatsAppTemplateDocumentParamDetails;
