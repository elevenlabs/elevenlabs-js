import { describe, it, expect } from '@jest/globals';
import {
  createOAuth2ClientCredsRequest,
  createOAuth2ClientCredsRequestRequest,
  createOAuth2ClientCredsRequestResponse,
} from '../../../../src/api/types/CreateOAuth2ClientCredsRequest';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('CreateOAuth2ClientCredsRequest', () => {
  it('round-trips fully populated', () => {
    const value = {
      name: 'test-value',
      provider: 'test-value',
      clientId: 'test-value',
      tokenUrl: 'test-value',
      scopes: ['test-value'],
      extraParams: { key: 'test-value' },
      basicAuthInHeader: true,
      clientSecret: 'test-value',
      customHeaders: { key: 'test-value' },
    } as never;
    const wire = createOAuth2ClientCredsRequestRequest.jsonOrThrow(value);
    const roundTripped = createOAuth2ClientCredsRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit scopes', () => {
    const value = {
      name: 'test-value',
      provider: 'test-value',
      clientId: 'test-value',
      tokenUrl: 'test-value',
      extraParams: { key: 'test-value' },
      basicAuthInHeader: true,
      clientSecret: 'test-value',
      customHeaders: { key: 'test-value' },
    } as never;
    const wire = createOAuth2ClientCredsRequestRequest.jsonOrThrow(value);
    const roundTripped = createOAuth2ClientCredsRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit extraParams', () => {
    const value = {
      name: 'test-value',
      provider: 'test-value',
      clientId: 'test-value',
      tokenUrl: 'test-value',
      scopes: ['test-value'],
      basicAuthInHeader: true,
      clientSecret: 'test-value',
      customHeaders: { key: 'test-value' },
    } as never;
    const wire = createOAuth2ClientCredsRequestRequest.jsonOrThrow(value);
    const roundTripped = createOAuth2ClientCredsRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit basicAuthInHeader', () => {
    const value = {
      name: 'test-value',
      provider: 'test-value',
      clientId: 'test-value',
      tokenUrl: 'test-value',
      scopes: ['test-value'],
      extraParams: { key: 'test-value' },
      clientSecret: 'test-value',
      customHeaders: { key: 'test-value' },
    } as never;
    const wire = createOAuth2ClientCredsRequestRequest.jsonOrThrow(value);
    const roundTripped = createOAuth2ClientCredsRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit customHeaders', () => {
    const value = {
      name: 'test-value',
      provider: 'test-value',
      clientId: 'test-value',
      tokenUrl: 'test-value',
      scopes: ['test-value'],
      extraParams: { key: 'test-value' },
      basicAuthInHeader: true,
      clientSecret: 'test-value',
    } as never;
    const wire = createOAuth2ClientCredsRequestRequest.jsonOrThrow(value);
    const roundTripped = createOAuth2ClientCredsRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string name', () => {
    const value = {
      name: 42,
      provider: 'test-value',
      clientId: 'test-value',
      tokenUrl: 'test-value',
      scopes: ['test-value'],
      extraParams: { key: 'test-value' },
      basicAuthInHeader: true,
      clientSecret: 'test-value',
      customHeaders: { key: 'test-value' },
    } as unknown;
    expect(() => createOAuth2ClientCredsRequestRequest.jsonOrThrow(value)).toThrow();
  });
});
