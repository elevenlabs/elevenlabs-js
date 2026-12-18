import { describe, it, expect } from '@jest/globals';
import {
  playDtmfResultSuccessModel,
  playDtmfResultSuccessModelRequest,
  playDtmfResultSuccessModelResponse,
} from '../../../../src/api/types/PlayDtmfResultSuccessModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('PlayDtmfResultSuccessModel', () => {
  it('round-trips fully populated', () => {
    const value = { status: 'success', dtmfTones: 'test-value', reason: 'test-value' } as never;
    const wire = playDtmfResultSuccessModelRequest.jsonOrThrow(value);
    const roundTripped = playDtmfResultSuccessModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit status', () => {
    const value = { dtmfTones: 'test-value', reason: 'test-value' } as never;
    const wire = playDtmfResultSuccessModelRequest.jsonOrThrow(value);
    const roundTripped = playDtmfResultSuccessModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit reason', () => {
    const value = { status: 'success', dtmfTones: 'test-value' } as never;
    const wire = playDtmfResultSuccessModelRequest.jsonOrThrow(value);
    const roundTripped = playDtmfResultSuccessModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string dtmfTones', () => {
    const value = { status: 'success', dtmfTones: 42, reason: 'test-value' } as unknown;
    expect(() => playDtmfResultSuccessModelRequest.jsonOrThrow(value)).toThrow();
  });
});
