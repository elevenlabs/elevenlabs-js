import * as core from '../../core';
import {
  WhatsAppTemplateTextParamType,
  whatsAppTemplateTextParamType,
} from './WhatsAppTemplateTextParamType';

export interface WhatsAppTemplateTextParam {
  parameterName?: string;
  type?: 'text';
  text: string;
}
/**
 * zurg schema for the WhatsAppTemplateTextParam model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const whatsAppTemplateTextParam: core.serialization.Schema<any, WhatsAppTemplateTextParam> =
  core.serialization.object({
    parameterName: core.serialization.property(
      'parameter_name',
      core.serialization.string().optional(),
    ),
    type: core.serialization.lazy(() => whatsAppTemplateTextParamType).optional(),
    text: core.serialization.string(),
  }) as unknown as core.serialization.Schema<any, WhatsAppTemplateTextParam>;
export const whatsAppTemplateTextParamResponse = whatsAppTemplateTextParam;
export const whatsAppTemplateTextParamRequest = whatsAppTemplateTextParam;
