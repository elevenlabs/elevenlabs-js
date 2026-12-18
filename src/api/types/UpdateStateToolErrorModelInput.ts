import * as core from '../../core';
import {
  UpdateStateToolErrorModelInputStatus,
  updateStateToolErrorModelInputStatus,
} from './UpdateStateToolErrorModelInputStatus';

export interface UpdateStateToolErrorModelInput {
  status?: UpdateStateToolErrorModelInputStatus;
  error: string;
}
/**
 * zurg schema for the UpdateStateToolErrorModelInput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const updateStateToolErrorModelInput: core.serialization.Schema<
  any,
  UpdateStateToolErrorModelInput
> = core.serialization.object({
  status: core.serialization.lazy(() => updateStateToolErrorModelInputStatus).optional(),
  error: core.serialization.string(),
});
export const updateStateToolErrorModelInputResponse = updateStateToolErrorModelInput;
export const updateStateToolErrorModelInputRequest = updateStateToolErrorModelInput;
