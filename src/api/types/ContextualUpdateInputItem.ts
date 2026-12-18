import * as core from '../../core';
import {
  ContextualUpdateInputItemType,
  contextualUpdateInputItemType,
} from './ContextualUpdateInputItemType';
import { ContextualUpdatePlacement, contextualUpdatePlacement } from './ContextualUpdatePlacement';

export interface ContextualUpdateInputItem {
  type: 'contextual_update';
  /** Context for the agent that the user did not write, such as the client's current state. */
  text: string;
  /** What the update describes. The agent sees only the latest update for each `context_id`. */
  contextId: string;
  /** Where the LLM view renders a contextual update. */
  placement?: ContextualUpdatePlacement;
}
/**
 * zurg schema for the ContextualUpdateInputItem model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const contextualUpdateInputItem: core.serialization.Schema<any, ContextualUpdateInputItem> =
  core.serialization.object({
    text: core.serialization.string(),
    contextId: core.serialization.property('context_id', core.serialization.string()),
    placement: core.serialization.lazy(() => contextualUpdatePlacement).optional(),
  }) as unknown as core.serialization.Schema<any, ContextualUpdateInputItem>;
export const contextualUpdateInputItemResponse = contextualUpdateInputItem;
export const contextualUpdateInputItemRequest = contextualUpdateInputItem;
