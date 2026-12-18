import { describe, it, expect } from '@jest/globals';
import {
  playDtmfToolConfig,
  playDtmfToolConfigRequest,
  playDtmfToolConfigResponse,
} from '../../../../src/api/types/PlayDtmfToolConfig';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('PlayDtmfToolConfig', () => {
  it('round-trips fully populated', () => {
    const value = { useOutOfBandDtmf: true, suppressTurnAfterDtmf: true } as never;
    const wire = playDtmfToolConfigRequest.jsonOrThrow(value);
    const roundTripped = playDtmfToolConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit useOutOfBandDtmf', () => {
    const value = { suppressTurnAfterDtmf: true } as never;
    const wire = playDtmfToolConfigRequest.jsonOrThrow(value);
    const roundTripped = playDtmfToolConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit suppressTurnAfterDtmf', () => {
    const value = { useOutOfBandDtmf: true } as never;
    const wire = playDtmfToolConfigRequest.jsonOrThrow(value);
    const roundTripped = playDtmfToolConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
