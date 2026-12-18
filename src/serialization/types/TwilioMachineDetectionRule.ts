import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  twilioMachineDetectionRuleRequest,
  twilioMachineDetectionRuleResponse,
} from '../../api/types/TwilioMachineDetectionRule';
import type { TwilioAnsweredBy } from './TwilioAnsweredBy';
import type { TwilioMachineDetectionAction } from './TwilioMachineDetectionAction';

export const TwilioMachineDetectionRule: core.serialization.Schema<
  TwilioMachineDetectionRule.Raw,
  ElevenLabs.TwilioMachineDetectionRule
> = twilioMachineDetectionRuleResponse;

export declare namespace TwilioMachineDetectionRule {
  export interface Raw {
    action: TwilioMachineDetectionAction.Raw;
    answered_by: TwilioAnsweredBy.Raw[];
  }
}
