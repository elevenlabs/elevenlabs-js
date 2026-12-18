import * as core from '../../core';

/**
 * Represents a calendar date as individual numeric components.
 */
export interface DateModel {
  /** Year */
  year: number;
  /** Month (1-12) */
  month: number;
  /** Day of month (1-31) */
  day: number;
}
/**
 * zurg schema for the DateModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const dateModel: core.serialization.Schema<any, DateModel> = core.serialization.object({
  year: core.serialization.number(),
  month: core.serialization.number(),
  day: core.serialization.number(),
});
export const dateModelResponse = dateModel;
export const dateModelRequest = dateModel;
