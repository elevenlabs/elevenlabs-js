import { describe, it, expect } from '@jest/globals';
import {
  numericDistributionAggregate,
  numericDistributionAggregateRequest,
  numericDistributionAggregateResponse,
} from '../../../../src/api/types/NumericDistributionAggregate';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('NumericDistributionAggregate', () => {
  it('round-trips fully populated', () => {
    const value = { count: 1, sum: 1, min: 1, max: 1 } as never;
    const wire = numericDistributionAggregateRequest.jsonOrThrow(value);
    const roundTripped = numericDistributionAggregateResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit count', () => {
    const value = { sum: 1, min: 1, max: 1 } as never;
    const wire = numericDistributionAggregateRequest.jsonOrThrow(value);
    const roundTripped = numericDistributionAggregateResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit sum', () => {
    const value = { count: 1, min: 1, max: 1 } as never;
    const wire = numericDistributionAggregateRequest.jsonOrThrow(value);
    const roundTripped = numericDistributionAggregateResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit min', () => {
    const value = { count: 1, sum: 1, max: 1 } as never;
    const wire = numericDistributionAggregateRequest.jsonOrThrow(value);
    const roundTripped = numericDistributionAggregateResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit max', () => {
    const value = { count: 1, sum: 1, min: 1 } as never;
    const wire = numericDistributionAggregateRequest.jsonOrThrow(value);
    const roundTripped = numericDistributionAggregateResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
