import * as core from '../../core';
import {
  SubmitWhatsAppChannelConfigModeConfig,
  submitWhatsAppChannelConfigModeConfig,
} from './SubmitWhatsAppChannelConfigModeConfig';

export interface SubmitWhatsAppChannelConfig {
  /** The WhatsApp phone number to call or message from. */
  whatsappPhoneNumberId: string;
  modeConfig: SubmitWhatsAppChannelConfigModeConfig;
}
/**
 * zurg schema for the SubmitWhatsAppChannelConfig model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const submitWhatsAppChannelConfig: core.serialization.Schema<
  any,
  SubmitWhatsAppChannelConfig
> = core.serialization.object({
  whatsappPhoneNumberId: core.serialization.property(
    'whatsapp_phone_number_id',
    core.serialization.string(),
  ),
  modeConfig: core.serialization.property(
    'mode_config',
    core.serialization.lazy(() => submitWhatsAppChannelConfigModeConfig),
  ),
});
export const submitWhatsAppChannelConfigResponse = submitWhatsAppChannelConfig;
export const submitWhatsAppChannelConfigRequest = submitWhatsAppChannelConfig;
