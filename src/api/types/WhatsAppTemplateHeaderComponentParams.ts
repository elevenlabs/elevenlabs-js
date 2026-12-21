import * as core from '../../core';
import {
  WhatsAppTemplateHeaderComponentParamsParametersItem,
  whatsAppTemplateHeaderComponentParamsParametersItem,
} from './WhatsAppTemplateHeaderComponentParamsParametersItem';

export interface WhatsAppTemplateHeaderComponentParams {
  parameters: WhatsAppTemplateHeaderComponentParamsParametersItem[];
}
/**
 * zurg schema for the WhatsAppTemplateHeaderComponentParams model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const whatsAppTemplateHeaderComponentParams: core.serialization.Schema<
  any,
  WhatsAppTemplateHeaderComponentParams
> = core.serialization.object({
  parameters: core.serialization.list(
    core.serialization.lazy(() => whatsAppTemplateHeaderComponentParamsParametersItem),
  ),
});
export const whatsAppTemplateHeaderComponentParamsResponse = whatsAppTemplateHeaderComponentParams;
export const whatsAppTemplateHeaderComponentParamsRequest = whatsAppTemplateHeaderComponentParams;
