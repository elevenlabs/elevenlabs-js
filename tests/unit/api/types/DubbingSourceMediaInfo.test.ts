import { describe, it, expect } from '@jest/globals';
import {
  dubbingSourceMediaInfo,
  dubbingSourceMediaInfoRequest,
  dubbingSourceMediaInfoResponse,
} from '../../../../src/api/types/DubbingSourceMediaInfo';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('DubbingSourceMediaInfo', () => {
  it('round-trips fully populated', () => {
    const value = {
      filename: 'test-value',
      durationS: 1,
      hasVideo: true,
      mimeType: 'test-value',
    } as never;
    const wire = dubbingSourceMediaInfoRequest.jsonOrThrow(value);
    const roundTripped = dubbingSourceMediaInfoResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit filename', () => {
    const value = { durationS: 1, hasVideo: true, mimeType: 'test-value' } as never;
    const wire = dubbingSourceMediaInfoRequest.jsonOrThrow(value);
    const roundTripped = dubbingSourceMediaInfoResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit durationS', () => {
    const value = { filename: 'test-value', hasVideo: true, mimeType: 'test-value' } as never;
    const wire = dubbingSourceMediaInfoRequest.jsonOrThrow(value);
    const roundTripped = dubbingSourceMediaInfoResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit hasVideo', () => {
    const value = { filename: 'test-value', durationS: 1, mimeType: 'test-value' } as never;
    const wire = dubbingSourceMediaInfoRequest.jsonOrThrow(value);
    const roundTripped = dubbingSourceMediaInfoResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit mimeType', () => {
    const value = { filename: 'test-value', durationS: 1, hasVideo: true } as never;
    const wire = dubbingSourceMediaInfoRequest.jsonOrThrow(value);
    const roundTripped = dubbingSourceMediaInfoResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
