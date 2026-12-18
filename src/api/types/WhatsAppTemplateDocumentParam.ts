import * as core from '../../core';
import {
  WhatsAppTemplateDocumentParamDetails,
  whatsAppTemplateDocumentParamDetails,
} from './WhatsAppTemplateDocumentParamDetails';

export interface WhatsAppTemplateDocumentParam {
  document: WhatsAppTemplateDocumentParamDetails;
}
/**
 * zurg schema for the WhatsAppTemplateDocumentParam model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const whatsAppTemplateDocumentParam: core.serialization.Schema<
  any,
  WhatsAppTemplateDocumentParam
> = core.serialization.object({
  document: core.serialization.lazy(() => whatsAppTemplateDocumentParamDetails),
});
export const whatsAppTemplateDocumentParamResponse = whatsAppTemplateDocumentParam;
export const whatsAppTemplateDocumentParamRequest = whatsAppTemplateDocumentParam;
