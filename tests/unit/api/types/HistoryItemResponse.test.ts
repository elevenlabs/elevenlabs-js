import { describe, it, expect } from '@jest/globals';
import {
  historyItemResponse,
  historyItemResponseRequest,
  historyItemResponseResponse,
} from '../../../../src/api/types/HistoryItemResponse';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('HistoryItemResponse', () => {
  it('round-trips fully populated', () => {
    const value = { state: {}, voiceCategory: {} } as never;
    const wire = historyItemResponseRequest.jsonOrThrow(value);
    const roundTripped = historyItemResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit state', () => {
    const value = { voiceCategory: {} } as never;
    const wire = historyItemResponseRequest.jsonOrThrow(value);
    const roundTripped = historyItemResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit voiceCategory', () => {
    const value = { state: {} } as never;
    const wire = historyItemResponseRequest.jsonOrThrow(value);
    const roundTripped = historyItemResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
