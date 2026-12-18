import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  phoneVoiceConfigOutputRequest,
  phoneVoiceConfigOutputResponse,
} from '../../api/types/PhoneVoiceConfigOutput';
import type { PhoneVoiceConfigOutputMode } from './PhoneVoiceConfigOutputMode';
import type { TwilioMachineDetectionConfig } from './TwilioMachineDetectionConfig';

export const PhoneVoiceConfigOutput: core.serialization.Schema<
  PhoneVoiceConfigOutput.Raw,
  ElevenLabs.PhoneVoiceConfigOutput
> = phoneVoiceConfigOutputResponse;

export declare namespace PhoneVoiceConfigOutput {
  export interface Raw {
    ringing_timeout_secs?: number | null;
    twilio_call_recording_enabled?: boolean | null;
    twilio_machine_detection?: TwilioMachineDetectionConfig.Raw | null;
    mode?: PhoneVoiceConfigOutputMode.Raw | null;
  }
}
