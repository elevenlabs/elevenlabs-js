import { describe, it, expect } from '@jest/globals';
import {
  updateOAuth2ClientCredsRequest,
  updateOAuth2ClientCredsRequestRequest,
  updateOAuth2ClientCredsRequestResponse,
} from '../../../../src/api/types/UpdateOAuth2ClientCredsRequest';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('UpdateOAuth2ClientCredsRequest', () => {
  it('round-trips fully populated', () => {
    const value = {
      provider: 'test-value',
      clientId: 'test-value',
      scopes: ['test-value'],
      extraParams: { key: 'test-value' },
      basicAuthInHeader: true,
      clientSecret: 'test-value',
      customHeaders: { key: 'test-value' },
    } as never;
    const wire = updateOAuth2ClientCredsRequestRequest.jsonOrThrow(value);
    const roundTripped = updateOAuth2ClientCredsRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit provider', () => {
    const value = {
      clientId: 'test-value',
      scopes: ['test-value'],
      extraParams: { key: 'test-value' },
      basicAuthInHeader: true,
      clientSecret: 'test-value',
      customHeaders: { key: 'test-value' },
    } as never;
    const wire = updateOAuth2ClientCredsRequestRequest.jsonOrThrow(value);
    const roundTripped = updateOAuth2ClientCredsRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit clientId', () => {
    const value = {
      provider: 'test-value',
      scopes: ['test-value'],
      extraParams: { key: 'test-value' },
      basicAuthInHeader: true,
      clientSecret: 'test-value',
      customHeaders: { key: 'test-value' },
    } as never;
    const wire = updateOAuth2ClientCredsRequestRequest.jsonOrThrow(value);
    const roundTripped = updateOAuth2ClientCredsRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit scopes', () => {
    const value = {
      provider: 'test-value',
      clientId: 'test-value',
      extraParams: { key: 'test-value' },
      basicAuthInHeader: true,
      clientSecret: 'test-value',
      customHeaders: { key: 'test-value' },
    } as never;
    const wire = updateOAuth2ClientCredsRequestRequest.jsonOrThrow(value);
    const roundTripped = updateOAuth2ClientCredsRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit extraParams', () => {
    const value = {
      provider: 'test-value',
      clientId: 'test-value',
      scopes: ['test-value'],
      basicAuthInHeader: true,
      clientSecret: 'test-value',
      customHeaders: { key: 'test-value' },
    } as never;
    const wire = updateOAuth2ClientCredsRequestRequest.jsonOrThrow(value);
    const roundTripped = updateOAuth2ClientCredsRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit basicAuthInHeader', () => {
    const value = {
      provider: 'test-value',
      clientId: 'test-value',
      scopes: ['test-value'],
      extraParams: { key: 'test-value' },
      clientSecret: 'test-value',
      customHeaders: { key: 'test-value' },
    } as never;
    const wire = updateOAuth2ClientCredsRequestRequest.jsonOrThrow(value);
    const roundTripped = updateOAuth2ClientCredsRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit clientSecret', () => {
    const value = {
      provider: 'test-value',
      clientId: 'test-value',
      scopes: ['test-value'],
      extraParams: { key: 'test-value' },
      basicAuthInHeader: true,
      customHeaders: { key: 'test-value' },
    } as never;
    const wire = updateOAuth2ClientCredsRequestRequest.jsonOrThrow(value);
    const roundTripped = updateOAuth2ClientCredsRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit customHeaders', () => {
    const value = {
      provider: 'test-value',
      clientId: 'test-value',
      scopes: ['test-value'],
      extraParams: { key: 'test-value' },
      basicAuthInHeader: true,
      clientSecret: 'test-value',
    } as never;
    const wire = updateOAuth2ClientCredsRequestRequest.jsonOrThrow(value);
    const roundTripped = updateOAuth2ClientCredsRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
