import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  phoneChannelConfigOutputRequest,
  phoneChannelConfigOutputResponse,
} from '../../api/types/PhoneChannelConfigOutput';
import type { PhoneVoiceConfigOutput } from './PhoneVoiceConfigOutput';

export const PhoneChannelConfigOutput: core.serialization.Schema<
  PhoneChannelConfigOutput.Raw,
  ElevenLabs.PhoneChannelConfigOutput
> = phoneChannelConfigOutputResponse;

export declare namespace PhoneChannelConfigOutput {
  export interface Raw {
    agent_phone_number_id: string;
    mode_config?: PhoneVoiceConfigOutput.Raw | null;
  }
}
