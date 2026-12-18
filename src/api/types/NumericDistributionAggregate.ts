import * as core from '../../core';

export interface NumericDistributionAggregate {
  count?: number;
  sum?: number;
  min?: number;
  max?: number;
}
/**
 * zurg schema for the NumericDistributionAggregate model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const numericDistributionAggregate: core.serialization.Schema<
  any,
  NumericDistributionAggregate
> = core.serialization.object({
  count: core.serialization.number().optional(),
  sum: core.serialization.number().optional(),
  min: core.serialization.number().optional(),
  max: core.serialization.number().optional(),
});
export const numericDistributionAggregateResponse = numericDistributionAggregate;
export const numericDistributionAggregateRequest = numericDistributionAggregate;
