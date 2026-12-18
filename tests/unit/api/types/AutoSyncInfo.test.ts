import { describe, it, expect } from '@jest/globals';
import {
  autoSyncInfo,
  autoSyncInfoRequest,
  autoSyncInfoResponse,
} from '../../../../src/api/types/AutoSyncInfo';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('AutoSyncInfo', () => {
  it('round-trips fully populated', () => {
    const value = {
      minimumFrequencyDays: 1,
      autoRemove: true,
      consecFailures: 0,
      nextRefreshBy: 1,
    } as never;
    const wire = autoSyncInfoRequest.jsonOrThrow(value);
    const roundTripped = autoSyncInfoResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit minimumFrequencyDays', () => {
    const value = { autoRemove: true, consecFailures: 0, nextRefreshBy: 1 } as never;
    const wire = autoSyncInfoRequest.jsonOrThrow(value);
    const roundTripped = autoSyncInfoResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit autoRemove', () => {
    const value = { minimumFrequencyDays: 1, consecFailures: 0, nextRefreshBy: 1 } as never;
    const wire = autoSyncInfoRequest.jsonOrThrow(value);
    const roundTripped = autoSyncInfoResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit consecFailures', () => {
    const value = { minimumFrequencyDays: 1, autoRemove: true, nextRefreshBy: 1 } as never;
    const wire = autoSyncInfoRequest.jsonOrThrow(value);
    const roundTripped = autoSyncInfoResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit nextRefreshBy', () => {
    const value = { minimumFrequencyDays: 1, autoRemove: true, consecFailures: 0 } as never;
    const wire = autoSyncInfoRequest.jsonOrThrow(value);
    const roundTripped = autoSyncInfoResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
