import * as core from '../../core';
import { ContextualUpdateType, contextualUpdateType } from './ContextualUpdateType';

export interface ContextualUpdate {
  type?: ContextualUpdateType;
  /** Context text to inject into the conversation without interrupting. */
  text: string;
  /** Optional client-supplied identifier. When a newer update with the same context_id arrives, the older one supersedes it: the older update is dropped from the LLM view and visually marked as superseded in the rendered transcript. */
  contextId?: string;
}
/**
 * zurg schema for the ContextualUpdate model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const contextualUpdate: core.serialization.Schema<any, ContextualUpdate> =
  core.serialization.object({
    type: core.serialization.lazy(() => contextualUpdateType).optional(),
    text: core.serialization.string(),
    contextId: core.serialization.property('context_id', core.serialization.string().optional()),
  });
export const contextualUpdateResponse = contextualUpdate;
export const contextualUpdateRequest = contextualUpdate;
