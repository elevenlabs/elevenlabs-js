import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  twilioMachineDetectionConfigRequest,
  twilioMachineDetectionConfigResponse,
} from '../../api/types/TwilioMachineDetectionConfig';
import type { TwilioMachineDetectionMode } from './TwilioMachineDetectionMode';
import type { TwilioMachineDetectionRule } from './TwilioMachineDetectionRule';

export const TwilioMachineDetectionConfig: core.serialization.Schema<
  TwilioMachineDetectionConfig.Raw,
  ElevenLabs.TwilioMachineDetectionConfig
> = twilioMachineDetectionConfigResponse;

export declare namespace TwilioMachineDetectionConfig {
  export interface Raw {
    mode?: TwilioMachineDetectionMode.Raw | null;
    actions?: TwilioMachineDetectionRule.Raw[] | null;
  }
}
