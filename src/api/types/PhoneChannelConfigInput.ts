import * as core from '../../core';
import { PhoneVoiceConfigInput, phoneVoiceConfigInput } from './PhoneVoiceConfigInput';

export interface PhoneChannelConfigInput {
  /** The phone number to call from. */
  agentPhoneNumberId: string;
  modeConfig?: PhoneVoiceConfigInput;
}
/**
 * zurg schema for the PhoneChannelConfigInput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const phoneChannelConfigInput: core.serialization.Schema<any, PhoneChannelConfigInput> =
  core.serialization.object({
    agentPhoneNumberId: core.serialization.property(
      'agent_phone_number_id',
      core.serialization.string(),
    ),
    modeConfig: core.serialization.property(
      'mode_config',
      core.serialization.lazy(() => phoneVoiceConfigInput).optional(),
    ),
  });
export const phoneChannelConfigInputResponse = phoneChannelConfigInput;
export const phoneChannelConfigInputRequest = phoneChannelConfigInput;
