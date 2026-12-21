import * as core from '../../core';

export interface WhatsAppVoiceConfig {
  /** The approved template that asks the contact for permission to call. */
  whatsappCallPermissionRequestTemplateName: string;
  /** The language code of that template. */
  whatsappCallPermissionRequestTemplateLanguageCode: string;
}
/**
 * zurg schema for the WhatsAppVoiceConfig model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const whatsAppVoiceConfig: core.serialization.Schema<any, WhatsAppVoiceConfig> =
  core.serialization.object({
    whatsappCallPermissionRequestTemplateName: core.serialization.property(
      'whatsapp_call_permission_request_template_name',
      core.serialization.string(),
    ),
    whatsappCallPermissionRequestTemplateLanguageCode: core.serialization.property(
      'whatsapp_call_permission_request_template_language_code',
      core.serialization.string(),
    ),
  });
export const whatsAppVoiceConfigResponse = whatsAppVoiceConfig;
export const whatsAppVoiceConfigRequest = whatsAppVoiceConfig;
