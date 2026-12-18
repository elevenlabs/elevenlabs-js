import * as core from '../../core';

export interface TokenResponseModel {
  token: string;
  conversationId: string;
}
/**
 * zurg schema for the TokenResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const tokenResponseModel: core.serialization.Schema<any, TokenResponseModel> =
  core.serialization.object({
    token: core.serialization.string(),
    conversationId: core.serialization.property('conversation_id', core.serialization.string()),
  });
export const tokenResponseModelResponse = tokenResponseModel;
export const tokenResponseModelRequest = tokenResponseModel;
