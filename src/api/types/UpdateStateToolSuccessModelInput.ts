import * as core from '../../core';
import {
  UpdateStateToolSuccessModelInputStatus,
  updateStateToolSuccessModelInputStatus,
} from './UpdateStateToolSuccessModelInputStatus';

export interface UpdateStateToolSuccessModelInput {
  status?: UpdateStateToolSuccessModelInputStatus;
  updates?: Record<string, unknown>;
}
/**
 * zurg schema for the UpdateStateToolSuccessModelInput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const updateStateToolSuccessModelInput: core.serialization.Schema<
  any,
  UpdateStateToolSuccessModelInput
> = core.serialization.object({
  status: core.serialization.lazy(() => updateStateToolSuccessModelInputStatus).optional(),
  updates: core.serialization
    .record(core.serialization.string(), core.serialization.unknown())
    .optional(),
});
export const updateStateToolSuccessModelInputResponse = updateStateToolSuccessModelInput;
export const updateStateToolSuccessModelInputRequest = updateStateToolSuccessModelInput;
