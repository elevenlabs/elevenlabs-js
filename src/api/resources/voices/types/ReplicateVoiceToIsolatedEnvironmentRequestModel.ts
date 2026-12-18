import * as core from '../../../../core';

export interface ReplicateVoiceToIsolatedEnvironmentRequestModel {
  /** ID of the workspace to replicate the voice into. It must belong to the same consolidated billing group as the calling workspace; the target's data residency is derived from that link. */
  targetWorkspaceId: string;
  /** When true (default) the replicated voice keeps the same voice ID in the target residency; set to false to assign a new voice ID. */
  preserveVoiceId?: boolean;
}
/**
 * zurg schema for the ReplicateVoiceToIsolatedEnvironmentRequestModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const replicateVoiceToIsolatedEnvironmentRequestModel: core.serialization.Schema<
  any,
  ReplicateVoiceToIsolatedEnvironmentRequestModel
> = core.serialization.object({
  targetWorkspaceId: core.serialization.property(
    'target_workspace_id',
    core.serialization.string(),
  ),
  preserveVoiceId: core.serialization.property(
    'preserve_voice_id',
    core.serialization.boolean().optional(),
  ),
});
export const replicateVoiceToIsolatedEnvironmentRequestModelResponse =
  replicateVoiceToIsolatedEnvironmentRequestModel;
export const replicateVoiceToIsolatedEnvironmentRequestModelRequest =
  replicateVoiceToIsolatedEnvironmentRequestModel;
