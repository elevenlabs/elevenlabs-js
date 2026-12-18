import * as core from '../../core';
import {
  UpdateStateToolErrorModelOutputResultType,
  updateStateToolErrorModelOutputResultType,
} from './UpdateStateToolErrorModelOutputResultType';
import {
  UpdateStateToolErrorModelOutputStatus,
  updateStateToolErrorModelOutputStatus,
} from './UpdateStateToolErrorModelOutputStatus';

export interface UpdateStateToolErrorModelOutput {
  resultType: 'update_state_error';
  status: UpdateStateToolErrorModelOutputStatus;
  error: string;
}
/**
 * zurg schema for the UpdateStateToolErrorModelOutput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const updateStateToolErrorModelOutput: core.serialization.Schema<
  any,
  UpdateStateToolErrorModelOutput
> = core.serialization.object({
  status: core.serialization.lazy(() => updateStateToolErrorModelOutputStatus),
  error: core.serialization.string(),
}) as unknown as core.serialization.Schema<any, UpdateStateToolErrorModelOutput>;
export const updateStateToolErrorModelOutputResponse = updateStateToolErrorModelOutput;
export const updateStateToolErrorModelOutputRequest = updateStateToolErrorModelOutput;
