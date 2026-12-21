import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { twilioMachineDetectionAction } from '../../api/types/TwilioMachineDetectionAction';

export const TwilioMachineDetectionAction: core.serialization.Schema<
  TwilioMachineDetectionAction.Raw,
  ElevenLabs.TwilioMachineDetectionAction
> = twilioMachineDetectionAction;

export declare namespace TwilioMachineDetectionAction {
  export type Raw = 'hang_up';
}
