import * as core from '../../core';

export interface Error_ {
  message: string;
  error: string;
  code: number;
  param?: string;
}
/**
 * zurg schema for the Error_ model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const error_: core.serialization.Schema<any, Error_> = core.serialization.object({
  message: core.serialization.string(),
  error: core.serialization.string(),
  code: core.serialization.number(),
  param: core.serialization.string().optional(),
});
export const errorResponse = error_;
export const errorRequest = error_;
