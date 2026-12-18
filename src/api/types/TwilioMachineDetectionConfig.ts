import * as core from '../../core';
import {
  TwilioMachineDetectionMode,
  twilioMachineDetectionMode,
} from './TwilioMachineDetectionMode';
import {
  TwilioMachineDetectionRule,
  twilioMachineDetectionRule,
} from './TwilioMachineDetectionRule';

/**
 * How to run Twilio's carrier-level answering machine detection (AMD) on a call.
 */
export interface TwilioMachineDetectionConfig {
  /** Which Twilio answering-machine-detection (AMD) mode to request for a call.

`enable` returns a verdict as soon as Twilio can tell a human from a machine.
`detect_message_end` additionally waits for the greeting to finish, which is what
distinguishes the `machine_end_*` verdicts, at the cost of a later result. */
  mode?: TwilioMachineDetectionMode;
  /** Actions to take on the call per AMD verdict. Each action can appear in at most one rule, so list all of its verdicts together. Verdicts without a rule leave the call running. */
  actions?: TwilioMachineDetectionRule[];
}
/**
 * zurg schema for the TwilioMachineDetectionConfig model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const twilioMachineDetectionConfig: core.serialization.Schema<
  any,
  TwilioMachineDetectionConfig
> = core.serialization.object({
  mode: core.serialization.lazy(() => twilioMachineDetectionMode).optional(),
  actions: core.serialization
    .list(core.serialization.lazy(() => twilioMachineDetectionRule))
    .optional(),
});
export const twilioMachineDetectionConfigResponse = twilioMachineDetectionConfig;
export const twilioMachineDetectionConfigRequest = twilioMachineDetectionConfig;
