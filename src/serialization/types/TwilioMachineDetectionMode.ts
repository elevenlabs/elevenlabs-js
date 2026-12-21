import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { twilioMachineDetectionMode } from '../../api/types/TwilioMachineDetectionMode';

export const TwilioMachineDetectionMode: core.serialization.Schema<
  TwilioMachineDetectionMode.Raw,
  ElevenLabs.TwilioMachineDetectionMode
> = twilioMachineDetectionMode;

export declare namespace TwilioMachineDetectionMode {
  export type Raw = 'enable' | 'detect_message_end';
}
