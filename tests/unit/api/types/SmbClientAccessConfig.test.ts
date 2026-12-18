import { describe, it, expect } from '@jest/globals';
import {
  smbClientAccessConfig,
  smbClientAccessConfigRequest,
  smbClientAccessConfigResponse,
} from '../../../../src/api/types/SmbClientAccessConfig';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('SmbClientAccessConfig', () => {
  it('round-trips fully populated', () => {
    const value = {
      enableSecureMode: true,
      identityVerificationEnabled: true,
      identityVerificationEmailEnabled: true,
      identityVerificationSmsEnabled: true,
    } as never;
    const wire = smbClientAccessConfigRequest.jsonOrThrow(value);
    const roundTripped = smbClientAccessConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit enableSecureMode', () => {
    const value = {
      identityVerificationEnabled: true,
      identityVerificationEmailEnabled: true,
      identityVerificationSmsEnabled: true,
    } as never;
    const wire = smbClientAccessConfigRequest.jsonOrThrow(value);
    const roundTripped = smbClientAccessConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit identityVerificationEnabled', () => {
    const value = {
      enableSecureMode: true,
      identityVerificationEmailEnabled: true,
      identityVerificationSmsEnabled: true,
    } as never;
    const wire = smbClientAccessConfigRequest.jsonOrThrow(value);
    const roundTripped = smbClientAccessConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit identityVerificationEmailEnabled', () => {
    const value = {
      enableSecureMode: true,
      identityVerificationEnabled: true,
      identityVerificationSmsEnabled: true,
    } as never;
    const wire = smbClientAccessConfigRequest.jsonOrThrow(value);
    const roundTripped = smbClientAccessConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit identityVerificationSmsEnabled', () => {
    const value = {
      enableSecureMode: true,
      identityVerificationEnabled: true,
      identityVerificationEmailEnabled: true,
    } as never;
    const wire = smbClientAccessConfigRequest.jsonOrThrow(value);
    const roundTripped = smbClientAccessConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
