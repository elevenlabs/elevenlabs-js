import * as core from '../../core';

export interface BadRequestErrorBody {
  error?: string;
  message?: string;
}
/**
 * zurg schema for the BadRequestErrorBody model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const badRequestErrorBody: core.serialization.Schema<any, BadRequestErrorBody> =
  core.serialization.object({
    error: core.serialization.string().optional(),
    message: core.serialization.string().optional(),
  });
export const badRequestErrorBodyResponse = badRequestErrorBody;
export const badRequestErrorBodyRequest = badRequestErrorBody;
