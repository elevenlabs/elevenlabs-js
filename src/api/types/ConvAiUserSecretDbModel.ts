import * as core from '../../core';

/**
 * User-specific secret model that are not shared with other users in a workspace.
 */
export interface ConvAiUserSecretDbModel {
  name: string;
  encryptedValue: string;
  nonce: string;
  id: string;
}
/**
 * zurg schema for the ConvAiUserSecretDbModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const convAiUserSecretDbModel: core.serialization.Schema<any, ConvAiUserSecretDbModel> =
  core.serialization.object({
    name: core.serialization.string(),
    encryptedValue: core.serialization.property('encrypted_value', core.serialization.string()),
    nonce: core.serialization.string(),
    id: core.serialization.string(),
  });
export const convAiUserSecretDbModelResponse = convAiUserSecretDbModel;
export const convAiUserSecretDbModelRequest = convAiUserSecretDbModel;
