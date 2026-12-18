import { describe, it, expect } from '@jest/globals';
import {
  createExotelPhoneNumberRequest,
  createExotelPhoneNumberRequestRequest,
  createExotelPhoneNumberRequestResponse,
} from '../../../../src/api/types/CreateExotelPhoneNumberRequest';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('CreateExotelPhoneNumberRequest', () => {
  it('round-trips fully populated', () => {
    const value = {
      phoneNumber: 'test-value',
      label: 'test-value',
      supportsInbound: true,
      supportsOutbound: true,
      agentId: 'test-value',
      accountSid: 'test-value',
      apiKey: 'test-value',
      apiToken: 'test-value',
      apiSubdomain: 'api.in.exotel.com',
      appId: 'test-value',
      appletUrl: 'test-value',
    } as never;
    const wire = createExotelPhoneNumberRequestRequest.jsonOrThrow(value);
    const roundTripped = createExotelPhoneNumberRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit supportsInbound', () => {
    const value = {
      phoneNumber: 'test-value',
      label: 'test-value',
      supportsOutbound: true,
      agentId: 'test-value',
      accountSid: 'test-value',
      apiKey: 'test-value',
      apiToken: 'test-value',
      apiSubdomain: 'api.in.exotel.com',
      appId: 'test-value',
      appletUrl: 'test-value',
    } as never;
    const wire = createExotelPhoneNumberRequestRequest.jsonOrThrow(value);
    const roundTripped = createExotelPhoneNumberRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit supportsOutbound', () => {
    const value = {
      phoneNumber: 'test-value',
      label: 'test-value',
      supportsInbound: true,
      agentId: 'test-value',
      accountSid: 'test-value',
      apiKey: 'test-value',
      apiToken: 'test-value',
      apiSubdomain: 'api.in.exotel.com',
      appId: 'test-value',
      appletUrl: 'test-value',
    } as never;
    const wire = createExotelPhoneNumberRequestRequest.jsonOrThrow(value);
    const roundTripped = createExotelPhoneNumberRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit agentId', () => {
    const value = {
      phoneNumber: 'test-value',
      label: 'test-value',
      supportsInbound: true,
      supportsOutbound: true,
      accountSid: 'test-value',
      apiKey: 'test-value',
      apiToken: 'test-value',
      apiSubdomain: 'api.in.exotel.com',
      appId: 'test-value',
      appletUrl: 'test-value',
    } as never;
    const wire = createExotelPhoneNumberRequestRequest.jsonOrThrow(value);
    const roundTripped = createExotelPhoneNumberRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit appletUrl', () => {
    const value = {
      phoneNumber: 'test-value',
      label: 'test-value',
      supportsInbound: true,
      supportsOutbound: true,
      agentId: 'test-value',
      accountSid: 'test-value',
      apiKey: 'test-value',
      apiToken: 'test-value',
      apiSubdomain: 'api.in.exotel.com',
      appId: 'test-value',
    } as never;
    const wire = createExotelPhoneNumberRequestRequest.jsonOrThrow(value);
    const roundTripped = createExotelPhoneNumberRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string phoneNumber', () => {
    const value = {
      phoneNumber: 42,
      label: 'test-value',
      supportsInbound: true,
      supportsOutbound: true,
      agentId: 'test-value',
      accountSid: 'test-value',
      apiKey: 'test-value',
      apiToken: 'test-value',
      apiSubdomain: 'api.in.exotel.com',
      appId: 'test-value',
      appletUrl: 'test-value',
    } as unknown;
    expect(() => createExotelPhoneNumberRequestRequest.jsonOrThrow(value)).toThrow();
  });
});
