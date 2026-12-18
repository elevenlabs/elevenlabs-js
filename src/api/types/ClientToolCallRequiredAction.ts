import * as core from '../../core';
import {
  ClientToolCallRequiredActionType,
  clientToolCallRequiredActionType,
} from './ClientToolCallRequiredActionType';

export interface ClientToolCallRequiredAction {
  type?: ClientToolCallRequiredActionType;
  toolCallId: string;
  toolName: string;
  parameters: Record<string, unknown>;
}
/**
 * zurg schema for the ClientToolCallRequiredAction model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const clientToolCallRequiredAction: core.serialization.Schema<
  any,
  ClientToolCallRequiredAction
> = core.serialization.object({
  type: core.serialization.lazy(() => clientToolCallRequiredActionType).optional(),
  toolCallId: core.serialization.property('tool_call_id', core.serialization.string()),
  toolName: core.serialization.property('tool_name', core.serialization.string()),
  parameters: core.serialization.record(core.serialization.string(), core.serialization.unknown()),
});
export const clientToolCallRequiredActionResponse = clientToolCallRequiredAction;
export const clientToolCallRequiredActionRequest = clientToolCallRequiredAction;
