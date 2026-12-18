import { describe, it, expect } from '@jest/globals';
import {
  createMtlsAuthRequest,
  createMtlsAuthRequestRequest,
  createMtlsAuthRequestResponse,
} from '../../../../src/api/types/CreateMtlsAuthRequest';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('CreateMtlsAuthRequest', () => {
  it('round-trips fully populated', () => {
    const value = {
      name: 'test-value',
      provider: 'test-value',
      clientCertificate: 'test-value',
      clientKey: 'test-value',
      caCertificate: 'test-value',
      keyPassphrase: 'test-value',
    } as never;
    const wire = createMtlsAuthRequestRequest.jsonOrThrow(value);
    const roundTripped = createMtlsAuthRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit caCertificate', () => {
    const value = {
      name: 'test-value',
      provider: 'test-value',
      clientCertificate: 'test-value',
      clientKey: 'test-value',
      keyPassphrase: 'test-value',
    } as never;
    const wire = createMtlsAuthRequestRequest.jsonOrThrow(value);
    const roundTripped = createMtlsAuthRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit keyPassphrase', () => {
    const value = {
      name: 'test-value',
      provider: 'test-value',
      clientCertificate: 'test-value',
      clientKey: 'test-value',
      caCertificate: 'test-value',
    } as never;
    const wire = createMtlsAuthRequestRequest.jsonOrThrow(value);
    const roundTripped = createMtlsAuthRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string name', () => {
    const value = {
      name: 42,
      provider: 'test-value',
      clientCertificate: 'test-value',
      clientKey: 'test-value',
      caCertificate: 'test-value',
      keyPassphrase: 'test-value',
    } as unknown;
    expect(() => createMtlsAuthRequestRequest.jsonOrThrow(value)).toThrow();
  });
});
