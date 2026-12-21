import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  telephonyCallConfigOutputRequest,
  telephonyCallConfigOutputResponse,
} from '../../api/types/TelephonyCallConfigOutput';
import type { TwilioMachineDetectionConfig } from './TwilioMachineDetectionConfig';

export const TelephonyCallConfigOutput: core.serialization.Schema<
  TelephonyCallConfigOutput.Raw,
  ElevenLabs.TelephonyCallConfigOutput
> = telephonyCallConfigOutputResponse;

export declare namespace TelephonyCallConfigOutput {
  export interface Raw {
    ringing_timeout_secs?: number | null;
    twilio_call_recording_enabled?: boolean | null;
    twilio_machine_detection?: TwilioMachineDetectionConfig.Raw | null;
  }
}
