import * as core from '../../core';

export interface PlainPlatformMetadata {
  threadId: string;
  workspaceId: string;
}
/**
 * zurg schema for the PlainPlatformMetadata model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const plainPlatformMetadata: core.serialization.Schema<any, PlainPlatformMetadata> =
  core.serialization.object({
    threadId: core.serialization.property('thread_id', core.serialization.string()),
    workspaceId: core.serialization.property('workspace_id', core.serialization.string()),
  });
export const plainPlatformMetadataResponse = plainPlatformMetadata;
export const plainPlatformMetadataRequest = plainPlatformMetadata;
