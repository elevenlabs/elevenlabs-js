import { describe, it, expect } from '@jest/globals';
import {
  playDtmfResultErrorModel,
  playDtmfResultErrorModelRequest,
  playDtmfResultErrorModelResponse,
} from '../../../../src/api/types/PlayDtmfResultErrorModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('PlayDtmfResultErrorModel', () => {
  it('round-trips fully populated', () => {
    const value = { status: 'error', error: 'test-value', details: 'test-value' } as never;
    const wire = playDtmfResultErrorModelRequest.jsonOrThrow(value);
    const roundTripped = playDtmfResultErrorModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit status', () => {
    const value = { error: 'test-value', details: 'test-value' } as never;
    const wire = playDtmfResultErrorModelRequest.jsonOrThrow(value);
    const roundTripped = playDtmfResultErrorModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit details', () => {
    const value = { status: 'error', error: 'test-value' } as never;
    const wire = playDtmfResultErrorModelRequest.jsonOrThrow(value);
    const roundTripped = playDtmfResultErrorModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string error', () => {
    const value = { status: 'error', error: 42, details: 'test-value' } as unknown;
    expect(() => playDtmfResultErrorModelRequest.jsonOrThrow(value)).toThrow();
  });
});
