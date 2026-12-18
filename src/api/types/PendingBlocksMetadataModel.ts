import * as core from '../../core';

export interface PendingBlocksMetadataModel {
  targetGlobalOffsetMs?: number;
  blockIds: string[];
}
/**
 * zurg schema for the PendingBlocksMetadataModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const pendingBlocksMetadataModel: core.serialization.Schema<
  any,
  PendingBlocksMetadataModel
> = core.serialization.object({
  targetGlobalOffsetMs: core.serialization.property(
    'target_global_offset_ms',
    core.serialization.number().optional(),
  ),
  blockIds: core.serialization.property(
    'block_ids',
    core.serialization.list(core.serialization.string()),
  ),
});
export const pendingBlocksMetadataModelResponse = pendingBlocksMetadataModel;
export const pendingBlocksMetadataModelRequest = pendingBlocksMetadataModel;
