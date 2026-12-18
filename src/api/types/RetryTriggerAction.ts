import * as core from '../../core';

export interface RetryTriggerAction {
  /** Custom feedback to inject into the agent when retrying after guardrail trigger. */
  feedback?: string;
}
/**
 * zurg schema for the RetryTriggerAction model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const retryTriggerAction: core.serialization.Schema<any, RetryTriggerAction> =
  core.serialization.object({
    feedback: core.serialization.string().optional(),
  });
export const retryTriggerActionResponse = retryTriggerAction;
export const retryTriggerActionRequest = retryTriggerAction;
