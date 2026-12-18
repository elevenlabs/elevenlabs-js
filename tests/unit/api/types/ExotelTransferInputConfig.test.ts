import { describe, it, expect } from '@jest/globals';
import {
  exotelTransferInputConfig,
  exotelTransferInputConfigRequest,
  exotelTransferInputConfigResponse,
} from '../../../../src/api/types/ExotelTransferInputConfig';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ExotelTransferInputConfig', () => {
  it('accepts branch: ExotelColdBlindTransferConfigInput', () => {
    const value = {
      transferDestination: { destination: 'test-value', type: 'phone' },
      type: 'exotel_cold_blind_transfer',
    } as never;
    expect(() =>
      exotelTransferInputConfigResponse.parseOrThrow(
        exotelTransferInputConfigRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: ExotelWarmTransferConfigInput', () => {
    const value = {
      transferDestination: { destination: 'test-value', type: 'phone' },
      type: 'exotel_warm_transfer',
    } as never;
    expect(() =>
      exotelTransferInputConfigResponse.parseOrThrow(
        exotelTransferInputConfigRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
});
