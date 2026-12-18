import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  telephonyCallConfigInputRequest,
  telephonyCallConfigInputResponse,
} from '../../api/types/TelephonyCallConfigInput';
import type { TwilioMachineDetectionConfig } from './TwilioMachineDetectionConfig';

export const TelephonyCallConfigInput: core.serialization.Schema<
  TelephonyCallConfigInput.Raw,
  ElevenLabs.TelephonyCallConfigInput
> = telephonyCallConfigInputResponse;

export declare namespace TelephonyCallConfigInput {
  export interface Raw {
    ringing_timeout_secs?: number | null;
    twilio_call_recording_enabled?: boolean | null;
    twilio_machine_detection?: TwilioMachineDetectionConfig.Raw | null;
  }
}
