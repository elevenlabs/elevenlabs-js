import * as core from '../../core';
import {
  WhatsAppTemplateLocationParamDetails,
  whatsAppTemplateLocationParamDetails,
} from './WhatsAppTemplateLocationParamDetails';

export interface WhatsAppTemplateLocationParam {
  location: WhatsAppTemplateLocationParamDetails;
}
/**
 * zurg schema for the WhatsAppTemplateLocationParam model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const whatsAppTemplateLocationParam: core.serialization.Schema<
  any,
  WhatsAppTemplateLocationParam
> = core.serialization.object({
  location: core.serialization.lazy(() => whatsAppTemplateLocationParamDetails),
});
export const whatsAppTemplateLocationParamResponse = whatsAppTemplateLocationParam;
export const whatsAppTemplateLocationParamRequest = whatsAppTemplateLocationParam;
