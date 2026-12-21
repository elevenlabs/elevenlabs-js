import { describe, it, expect } from '@jest/globals';
import {
  platformLimits,
  platformLimitsRequest,
  platformLimitsResponse,
} from '../../../../src/api/types/PlatformLimits';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('PlatformLimits', () => {
  it('round-trips fully populated', () => {
    const value = {
      credits: { limit: 1, usage: 1 },
      pvc: { limit: 1 },
      concurrency: { limit: 1 },
      dubbingConcurrency: { limit: 1 },
      musicConcurrency: { limit: 1 },
    } as never;
    const wire = platformLimitsRequest.jsonOrThrow(value);
    const roundTripped = platformLimitsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit credits', () => {
    const value = {
      pvc: { limit: 1 },
      concurrency: { limit: 1 },
      dubbingConcurrency: { limit: 1 },
      musicConcurrency: { limit: 1 },
    } as never;
    const wire = platformLimitsRequest.jsonOrThrow(value);
    const roundTripped = platformLimitsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit pvc', () => {
    const value = {
      credits: { limit: 1, usage: 1 },
      concurrency: { limit: 1 },
      dubbingConcurrency: { limit: 1 },
      musicConcurrency: { limit: 1 },
    } as never;
    const wire = platformLimitsRequest.jsonOrThrow(value);
    const roundTripped = platformLimitsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit concurrency', () => {
    const value = {
      credits: { limit: 1, usage: 1 },
      pvc: { limit: 1 },
      dubbingConcurrency: { limit: 1 },
      musicConcurrency: { limit: 1 },
    } as never;
    const wire = platformLimitsRequest.jsonOrThrow(value);
    const roundTripped = platformLimitsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit dubbingConcurrency', () => {
    const value = {
      credits: { limit: 1, usage: 1 },
      pvc: { limit: 1 },
      concurrency: { limit: 1 },
      musicConcurrency: { limit: 1 },
    } as never;
    const wire = platformLimitsRequest.jsonOrThrow(value);
    const roundTripped = platformLimitsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit musicConcurrency', () => {
    const value = {
      credits: { limit: 1, usage: 1 },
      pvc: { limit: 1 },
      concurrency: { limit: 1 },
      dubbingConcurrency: { limit: 1 },
    } as never;
    const wire = platformLimitsRequest.jsonOrThrow(value);
    const roundTripped = platformLimitsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
