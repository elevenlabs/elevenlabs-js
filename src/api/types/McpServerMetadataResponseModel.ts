import * as core from '../../core';

export interface McpServerMetadataResponseModel {
  createdAt: number;
  ownerUserId?: string;
}
/**
 * zurg schema for the McpServerMetadataResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const mcpServerMetadataResponseModel: core.serialization.Schema<
  any,
  McpServerMetadataResponseModel
> = core.serialization.object({
  createdAt: core.serialization.property('created_at', core.serialization.number()),
  ownerUserId: core.serialization.property('owner_user_id', core.serialization.string().optional()),
});
export const mcpServerMetadataResponseModelResponse = mcpServerMetadataResponseModel;
export const mcpServerMetadataResponseModelRequest = mcpServerMetadataResponseModel;
