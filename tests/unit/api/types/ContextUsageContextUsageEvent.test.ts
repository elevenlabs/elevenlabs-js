import { describe, it, expect } from '@jest/globals';
import {
  contextUsageContextUsageEvent,
  contextUsageContextUsageEventRequest,
  contextUsageContextUsageEventResponse,
} from '../../../../src/api/types/ContextUsageContextUsageEvent';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ContextUsageContextUsageEvent', () => {
  it('round-trips fully populated', () => {
    const value = {
      eventId: 1,
      model: 'test-value',
      contextTokens: 1,
      contextLimitTokens: 1,
    } as never;
    const wire = contextUsageContextUsageEventRequest.jsonOrThrow(value);
    const roundTripped = contextUsageContextUsageEventResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-numeric eventId', () => {
    const value = {
      eventId: 'not-a-number',
      model: 'test-value',
      contextTokens: 1,
      contextLimitTokens: 1,
    } as unknown;
    expect(() => contextUsageContextUsageEventRequest.jsonOrThrow(value)).toThrow();
  });
});
