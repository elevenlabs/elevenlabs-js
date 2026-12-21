import * as core from '../../core';

export interface PendingExternalAudiosMetadataModel {
  targetGlobalOffsetMs?: number;
  externalAudioIds: string[];
}
/**
 * zurg schema for the PendingExternalAudiosMetadataModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const pendingExternalAudiosMetadataModel: core.serialization.Schema<
  any,
  PendingExternalAudiosMetadataModel
> = core.serialization.object({
  targetGlobalOffsetMs: core.serialization.property(
    'target_global_offset_ms',
    core.serialization.number().optional(),
  ),
  externalAudioIds: core.serialization.property(
    'external_audio_ids',
    core.serialization.list(core.serialization.string()),
  ),
});
export const pendingExternalAudiosMetadataModelResponse = pendingExternalAudiosMetadataModel;
export const pendingExternalAudiosMetadataModelRequest = pendingExternalAudiosMetadataModel;
