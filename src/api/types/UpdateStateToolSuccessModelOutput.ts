import * as core from '../../core';
import {
  UpdateStateToolSuccessModelOutputResultType,
  updateStateToolSuccessModelOutputResultType,
} from './UpdateStateToolSuccessModelOutputResultType';
import {
  UpdateStateToolSuccessModelOutputStatus,
  updateStateToolSuccessModelOutputStatus,
} from './UpdateStateToolSuccessModelOutputStatus';

export interface UpdateStateToolSuccessModelOutput {
  resultType: 'update_state_success';
  status: UpdateStateToolSuccessModelOutputStatus;
  updates: Record<string, unknown>;
}
/**
 * zurg schema for the UpdateStateToolSuccessModelOutput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const updateStateToolSuccessModelOutput: core.serialization.Schema<
  any,
  UpdateStateToolSuccessModelOutput
> = core.serialization.object({
  status: core.serialization.lazy(() => updateStateToolSuccessModelOutputStatus),
  updates: core.serialization.record(core.serialization.string(), core.serialization.unknown()),
}) as unknown as core.serialization.Schema<any, UpdateStateToolSuccessModelOutput>;
export const updateStateToolSuccessModelOutputResponse = updateStateToolSuccessModelOutput;
export const updateStateToolSuccessModelOutputRequest = updateStateToolSuccessModelOutput;
