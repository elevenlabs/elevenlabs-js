import * as core from '../../core';
import {
  WhatsAppTemplateImageParamDetails,
  whatsAppTemplateImageParamDetails,
} from './WhatsAppTemplateImageParamDetails';

export interface WhatsAppTemplateImageParam {
  image: WhatsAppTemplateImageParamDetails;
}
/**
 * zurg schema for the WhatsAppTemplateImageParam model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const whatsAppTemplateImageParam: core.serialization.Schema<
  any,
  WhatsAppTemplateImageParam
> = core.serialization.object({
  image: core.serialization.lazy(() => whatsAppTemplateImageParamDetails),
});
export const whatsAppTemplateImageParamResponse = whatsAppTemplateImageParam;
export const whatsAppTemplateImageParamRequest = whatsAppTemplateImageParam;
