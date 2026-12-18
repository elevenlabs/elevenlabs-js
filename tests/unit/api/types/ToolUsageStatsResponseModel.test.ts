import { describe, it, expect } from '@jest/globals';
import {
  toolUsageStatsResponseModel,
  toolUsageStatsResponseModelRequest,
  toolUsageStatsResponseModelResponse,
} from '../../../../src/api/types/ToolUsageStatsResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ToolUsageStatsResponseModel', () => {
  it('round-trips fully populated', () => {
    const value = { totalCalls: 1, avgLatencySecs: 1 } as never;
    const wire = toolUsageStatsResponseModelRequest.jsonOrThrow(value);
    const roundTripped = toolUsageStatsResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit totalCalls', () => {
    const value = { avgLatencySecs: 1 } as never;
    const wire = toolUsageStatsResponseModelRequest.jsonOrThrow(value);
    const roundTripped = toolUsageStatsResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-numeric avgLatencySecs', () => {
    const value = { totalCalls: 1, avgLatencySecs: 'not-a-number' } as unknown;
    expect(() => toolUsageStatsResponseModelRequest.jsonOrThrow(value)).toThrow();
  });
});
