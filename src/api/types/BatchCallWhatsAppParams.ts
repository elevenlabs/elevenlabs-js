import * as core from '../../core';

export interface BatchCallWhatsAppParams {
  whatsappPhoneNumberId?: string;
  whatsappCallPermissionRequestTemplateName: string;
  whatsappCallPermissionRequestTemplateLanguageCode: string;
}
/**
 * zurg schema for the BatchCallWhatsAppParams model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const batchCallWhatsAppParams: core.serialization.Schema<any, BatchCallWhatsAppParams> =
  core.serialization.object({
    whatsappPhoneNumberId: core.serialization.property(
      'whatsapp_phone_number_id',
      core.serialization.string().optional(),
    ),
    whatsappCallPermissionRequestTemplateName: core.serialization.property(
      'whatsapp_call_permission_request_template_name',
      core.serialization.string(),
    ),
    whatsappCallPermissionRequestTemplateLanguageCode: core.serialization.property(
      'whatsapp_call_permission_request_template_language_code',
      core.serialization.string(),
    ),
  });
export const batchCallWhatsAppParamsResponse = batchCallWhatsAppParams;
export const batchCallWhatsAppParamsRequest = batchCallWhatsAppParams;
