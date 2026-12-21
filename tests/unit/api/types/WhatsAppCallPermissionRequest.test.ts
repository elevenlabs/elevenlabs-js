import { describe, it, expect } from '@jest/globals';
import {
  whatsAppCallPermissionRequest,
  whatsAppCallPermissionRequestRequest,
  whatsAppCallPermissionRequestResponse,
} from '../../../../src/api/types/WhatsAppCallPermissionRequest';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('WhatsAppCallPermissionRequest', () => {
  it('round-trips fully populated', () => {
    const value = {
      state: 'blocked',
      requestedAtUnix: 1,
      respondedAtUnix: 1,
      permanent: true,
      grantedByUserCall: true,
    } as never;
    const wire = whatsAppCallPermissionRequestRequest.jsonOrThrow(value);
    const roundTripped = whatsAppCallPermissionRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit requestedAtUnix', () => {
    const value = {
      state: 'blocked',
      respondedAtUnix: 1,
      permanent: true,
      grantedByUserCall: true,
    } as never;
    const wire = whatsAppCallPermissionRequestRequest.jsonOrThrow(value);
    const roundTripped = whatsAppCallPermissionRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit respondedAtUnix', () => {
    const value = {
      state: 'blocked',
      requestedAtUnix: 1,
      permanent: true,
      grantedByUserCall: true,
    } as never;
    const wire = whatsAppCallPermissionRequestRequest.jsonOrThrow(value);
    const roundTripped = whatsAppCallPermissionRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit permanent', () => {
    const value = {
      state: 'blocked',
      requestedAtUnix: 1,
      respondedAtUnix: 1,
      grantedByUserCall: true,
    } as never;
    const wire = whatsAppCallPermissionRequestRequest.jsonOrThrow(value);
    const roundTripped = whatsAppCallPermissionRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit grantedByUserCall', () => {
    const value = {
      state: 'blocked',
      requestedAtUnix: 1,
      respondedAtUnix: 1,
      permanent: true,
    } as never;
    const wire = whatsAppCallPermissionRequestRequest.jsonOrThrow(value);
    const roundTripped = whatsAppCallPermissionRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
