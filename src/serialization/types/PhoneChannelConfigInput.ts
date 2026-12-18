import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  phoneChannelConfigInputRequest,
  phoneChannelConfigInputResponse,
} from '../../api/types/PhoneChannelConfigInput';
import type { PhoneVoiceConfigInput } from './PhoneVoiceConfigInput';

export const PhoneChannelConfigInput: core.serialization.Schema<
  PhoneChannelConfigInput.Raw,
  ElevenLabs.PhoneChannelConfigInput
> = phoneChannelConfigInputResponse;

export declare namespace PhoneChannelConfigInput {
  export interface Raw {
    agent_phone_number_id: string;
    mode_config?: PhoneVoiceConfigInput.Raw | null;
  }
}
