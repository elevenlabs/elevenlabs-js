import * as core from '../../core';

export interface WhatsAppTemplateLocationParamDetails {
  latitude: string;
  longitude: string;
  name: string;
  address: string;
}
/**
 * zurg schema for the WhatsAppTemplateLocationParamDetails model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const whatsAppTemplateLocationParamDetails: core.serialization.Schema<
  any,
  WhatsAppTemplateLocationParamDetails
> = core.serialization.object({
  latitude: core.serialization.string(),
  longitude: core.serialization.string(),
  name: core.serialization.string(),
  address: core.serialization.string(),
});
export const whatsAppTemplateLocationParamDetailsResponse = whatsAppTemplateLocationParamDetails;
export const whatsAppTemplateLocationParamDetailsRequest = whatsAppTemplateLocationParamDetails;
