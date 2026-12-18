import * as core from '../../core';

export interface DataCollectionPolicy {
  callbackTime?: string;
  redirectPhoneNumber?: string;
  stop?: string;
  /** Copies data collection results into dynamic variables for later calls: each key is a data collection item ID and its value the variable's name. */
  mappings?: Record<string, string>;
}
/**
 * zurg schema for the DataCollectionPolicy model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const dataCollectionPolicy: core.serialization.Schema<any, DataCollectionPolicy> =
  core.serialization.object({
    callbackTime: core.serialization.property(
      'callback_time',
      core.serialization.string().optional(),
    ),
    redirectPhoneNumber: core.serialization.property(
      'redirect_phone_number',
      core.serialization.string().optional(),
    ),
    stop: core.serialization.string().optional(),
    mappings: core.serialization
      .record(core.serialization.string(), core.serialization.string())
      .optional(),
  });
export const dataCollectionPolicyResponse = dataCollectionPolicy;
export const dataCollectionPolicyRequest = dataCollectionPolicy;
