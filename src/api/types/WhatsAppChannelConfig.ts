import * as core from '../../core';
import {
  WhatsAppChannelConfigModeConfig,
  whatsAppChannelConfigModeConfig,
} from './WhatsAppChannelConfigModeConfig';

export interface WhatsAppChannelConfig {
  /** The WhatsApp phone number to call or message from. */
  whatsappPhoneNumberId: string;
  modeConfig: WhatsAppChannelConfigModeConfig;
}
/**
 * zurg schema for the WhatsAppChannelConfig model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const whatsAppChannelConfig: core.serialization.Schema<any, WhatsAppChannelConfig> =
  core.serialization.object({
    whatsappPhoneNumberId: core.serialization.property(
      'whatsapp_phone_number_id',
      core.serialization.string(),
    ),
    modeConfig: core.serialization.property(
      'mode_config',
      core.serialization.lazy(() => whatsAppChannelConfigModeConfig),
    ),
  });
export const whatsAppChannelConfigResponse = whatsAppChannelConfig;
export const whatsAppChannelConfigRequest = whatsAppChannelConfig;
