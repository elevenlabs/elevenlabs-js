import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  phoneVoiceConfigInputRequest,
  phoneVoiceConfigInputResponse,
} from '../../api/types/PhoneVoiceConfigInput';
import type { PhoneVoiceConfigInputMode } from './PhoneVoiceConfigInputMode';
import type { TwilioMachineDetectionConfig } from './TwilioMachineDetectionConfig';

export const PhoneVoiceConfigInput: core.serialization.Schema<
  PhoneVoiceConfigInput.Raw,
  ElevenLabs.PhoneVoiceConfigInput
> = phoneVoiceConfigInputResponse;

export declare namespace PhoneVoiceConfigInput {
  export interface Raw {
    ringing_timeout_secs?: number | null;
    twilio_call_recording_enabled?: boolean | null;
    twilio_machine_detection?: TwilioMachineDetectionConfig.Raw | null;
    mode?: PhoneVoiceConfigInputMode.Raw | null;
  }
}
