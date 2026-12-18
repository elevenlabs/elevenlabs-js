import * as core from '../../core';

/**
 * Used to reference a secret from the agent's secret store.
 */
export interface ConvAiSecretLocator {
  secretId: string;
}
/**
 * zurg schema for the ConvAiSecretLocator model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const convAiSecretLocator: core.serialization.Schema<any, ConvAiSecretLocator> =
  core.serialization.object({
    secretId: core.serialization.property('secret_id', core.serialization.string()),
  });
export const convAiSecretLocatorResponse = convAiSecretLocator;
export const convAiSecretLocatorRequest = convAiSecretLocator;
