import * as core from '../../core';
import { WhatsAppTemplateTextParam, whatsAppTemplateTextParam } from './WhatsAppTemplateTextParam';

export interface WhatsAppTemplateBodyComponentParams {
  parameters: WhatsAppTemplateTextParam[];
}
/**
 * zurg schema for the WhatsAppTemplateBodyComponentParams model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const whatsAppTemplateBodyComponentParams: core.serialization.Schema<
  any,
  WhatsAppTemplateBodyComponentParams
> = core.serialization.object({
  parameters: core.serialization.list(core.serialization.lazy(() => whatsAppTemplateTextParam)),
});
export const whatsAppTemplateBodyComponentParamsResponse = whatsAppTemplateBodyComponentParams;
export const whatsAppTemplateBodyComponentParamsRequest = whatsAppTemplateBodyComponentParams;
