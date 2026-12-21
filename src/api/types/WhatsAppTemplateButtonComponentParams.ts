import * as core from '../../core';
import { WhatsAppTemplateTextParam, whatsAppTemplateTextParam } from './WhatsAppTemplateTextParam';

export interface WhatsAppTemplateButtonComponentParams {
  parameters: WhatsAppTemplateTextParam[];
  index: number;
  subType: string;
}
/**
 * zurg schema for the WhatsAppTemplateButtonComponentParams model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const whatsAppTemplateButtonComponentParams: core.serialization.Schema<
  any,
  WhatsAppTemplateButtonComponentParams
> = core.serialization.object({
  parameters: core.serialization.list(core.serialization.lazy(() => whatsAppTemplateTextParam)),
  index: core.serialization.number(),
  subType: core.serialization.property('sub_type', core.serialization.string()),
});
export const whatsAppTemplateButtonComponentParamsResponse = whatsAppTemplateButtonComponentParams;
export const whatsAppTemplateButtonComponentParamsRequest = whatsAppTemplateButtonComponentParams;
