import * as core from '../../core';

/**
 * The agent's data collection items that steer follow-up calls. Each defaults
to the built-in item for its purpose; `null` turns it off.
 */
export interface DataCollectionConfig {
  /** The item holding when the contact asked to be called back. */
  callbackTime?: string;
  /** The item holding another number the contact asked to be called on. */
  redirectPhoneNumber?: string;
  /** The item that is true when the contact asked not to be called again. */
  stop?: string;
  /** Copies data collection results into dynamic variables for later calls: each key is a data collection item ID and its value the variable's name. */
  mappings?: Record<string, string>;
}
/**
 * zurg schema for the DataCollectionConfig model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const dataCollectionConfig: core.serialization.Schema<any, DataCollectionConfig> =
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
export const dataCollectionConfigResponse = dataCollectionConfig;
export const dataCollectionConfigRequest = dataCollectionConfig;
