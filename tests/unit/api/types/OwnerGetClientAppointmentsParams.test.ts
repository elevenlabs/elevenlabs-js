import { describe, it, expect } from '@jest/globals';
import {
  ownerGetClientAppointmentsParams,
  ownerGetClientAppointmentsParamsRequest,
  ownerGetClientAppointmentsParamsResponse,
} from '../../../../src/api/types/OwnerGetClientAppointmentsParams';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('OwnerGetClientAppointmentsParams', () => {
  it('round-trips fully populated', () => {
    const value = { includeCancelled: true, smbToolType: 'owner_get_client_appointments' } as never;
    const wire = ownerGetClientAppointmentsParamsRequest.jsonOrThrow(value);
    const roundTripped = ownerGetClientAppointmentsParamsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit includeCancelled', () => {
    const value = { smbToolType: 'owner_get_client_appointments' } as never;
    const wire = ownerGetClientAppointmentsParamsRequest.jsonOrThrow(value);
    const roundTripped = ownerGetClientAppointmentsParamsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit smbToolType', () => {
    const value = { includeCancelled: true } as never;
    const wire = ownerGetClientAppointmentsParamsRequest.jsonOrThrow(value);
    const roundTripped = ownerGetClientAppointmentsParamsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
