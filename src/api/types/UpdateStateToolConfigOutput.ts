import * as core from '../../core';
import {
  UpdateStateToolConfigOutputSystemToolType,
  updateStateToolConfigOutputSystemToolType,
} from './UpdateStateToolConfigOutputSystemToolType';
import { StateUpdateOutput, stateUpdateOutput } from './StateUpdateOutput';

/**
 * Allows the agent to update the conversation state (e.g. dynamic variables)
using user-defined expressions.
 */
export interface UpdateStateToolConfigOutput {
  systemToolType: 'update_state';
  /** List of state updates to apply. */
  updates: StateUpdateOutput[];
}
/**
 * zurg schema for the UpdateStateToolConfigOutput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const updateStateToolConfigOutput: core.serialization.Schema<
  any,
  UpdateStateToolConfigOutput
> = core.serialization.object({
  updates: core.serialization.list(core.serialization.lazy(() => stateUpdateOutput)),
}) as unknown as core.serialization.Schema<any, UpdateStateToolConfigOutput>;
export const updateStateToolConfigOutputResponse = updateStateToolConfigOutput;
export const updateStateToolConfigOutputRequest = updateStateToolConfigOutput;
