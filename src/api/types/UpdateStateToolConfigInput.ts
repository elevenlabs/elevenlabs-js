import * as core from '../../core';
import { StateUpdateInput, stateUpdateInput } from './StateUpdateInput';

/**
 * Allows the agent to update the conversation state (e.g. dynamic variables)
using user-defined expressions.
 */
export interface UpdateStateToolConfigInput {
  /** List of state updates to apply. */
  updates: StateUpdateInput[];
}
/**
 * zurg schema for the UpdateStateToolConfigInput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const updateStateToolConfigInput: core.serialization.Schema<
  any,
  UpdateStateToolConfigInput
> = core.serialization.object({
  updates: core.serialization.list(core.serialization.lazy(() => stateUpdateInput)),
});
export const updateStateToolConfigInputResponse = updateStateToolConfigInput;
export const updateStateToolConfigInputRequest = updateStateToolConfigInput;
