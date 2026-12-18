import { describe, it, expect } from '@jest/globals';
import {
  userMemorySettingsOutput,
  userMemorySettingsOutputRequest,
  userMemorySettingsOutputResponse,
} from '../../../../src/api/types/UserMemorySettingsOutput';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('UserMemorySettingsOutput', () => {
  it('round-trips fully populated', () => {
    const value = {
      enabled: true,
      scale: 'minimal',
      identityPolicy: { rules: [{ verificationMethod: 'unverified' }] },
    } as never;
    const wire = userMemorySettingsOutputRequest.jsonOrThrow(value);
    const roundTripped = userMemorySettingsOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit enabled', () => {
    const value = {
      scale: 'minimal',
      identityPolicy: { rules: [{ verificationMethod: 'unverified' }] },
    } as never;
    const wire = userMemorySettingsOutputRequest.jsonOrThrow(value);
    const roundTripped = userMemorySettingsOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit scale', () => {
    const value = {
      enabled: true,
      identityPolicy: { rules: [{ verificationMethod: 'unverified' }] },
    } as never;
    const wire = userMemorySettingsOutputRequest.jsonOrThrow(value);
    const roundTripped = userMemorySettingsOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit identityPolicy', () => {
    const value = { enabled: true, scale: 'minimal' } as never;
    const wire = userMemorySettingsOutputRequest.jsonOrThrow(value);
    const roundTripped = userMemorySettingsOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
