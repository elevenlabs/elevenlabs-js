import * as core from '../../core';
import { PhoneVoiceConfigOutput, phoneVoiceConfigOutput } from './PhoneVoiceConfigOutput';

export interface PhoneChannelConfigOutput {
  /** The phone number to call from. */
  agentPhoneNumberId: string;
  modeConfig?: PhoneVoiceConfigOutput;
}
/**
 * zurg schema for the PhoneChannelConfigOutput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const phoneChannelConfigOutput: core.serialization.Schema<any, PhoneChannelConfigOutput> =
  core.serialization.object({
    agentPhoneNumberId: core.serialization.property(
      'agent_phone_number_id',
      core.serialization.string(),
    ),
    modeConfig: core.serialization.property(
      'mode_config',
      core.serialization.lazy(() => phoneVoiceConfigOutput).optional(),
    ),
  });
export const phoneChannelConfigOutputResponse = phoneChannelConfigOutput;
export const phoneChannelConfigOutputRequest = phoneChannelConfigOutput;
