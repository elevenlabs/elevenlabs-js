import * as core from '../../core';
import {
  TwilioMachineDetectionAction,
  twilioMachineDetectionAction,
} from './TwilioMachineDetectionAction';
import { TwilioAnsweredBy, twilioAnsweredBy } from './TwilioAnsweredBy';

/**
 * Action to take on a live call for the given AMD verdicts.
 */
export interface TwilioMachineDetectionRule {
  action: TwilioMachineDetectionAction;
  /** Verdicts that trigger the action. */
  answeredBy: TwilioAnsweredBy[];
}
/**
 * zurg schema for the TwilioMachineDetectionRule model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const twilioMachineDetectionRule: core.serialization.Schema<
  any,
  TwilioMachineDetectionRule
> = core.serialization.object({
  action: core.serialization.lazy(() => twilioMachineDetectionAction),
  answeredBy: core.serialization.property(
    'answered_by',
    core.serialization.list(core.serialization.lazy(() => twilioAnsweredBy)),
  ),
});
export const twilioMachineDetectionRuleResponse = twilioMachineDetectionRule;
export const twilioMachineDetectionRuleRequest = twilioMachineDetectionRule;
