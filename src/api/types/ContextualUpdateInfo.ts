import * as core from '../../core';

export interface ContextualUpdateInfo {
  /** Client-supplied identifier grouping related contextual updates. */
  contextId: string;
  /** True when this contextual update has been replaced by a newer update with the same context_id. */
  isSuperseded?: boolean;
}
/**
 * zurg schema for the ContextualUpdateInfo model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const contextualUpdateInfo: core.serialization.Schema<any, ContextualUpdateInfo> =
  core.serialization.object({
    contextId: core.serialization.property('context_id', core.serialization.string()),
    isSuperseded: core.serialization.property(
      'is_superseded',
      core.serialization.boolean().optional(),
    ),
  });
export const contextualUpdateInfoResponse = contextualUpdateInfo;
export const contextualUpdateInfoRequest = contextualUpdateInfo;
