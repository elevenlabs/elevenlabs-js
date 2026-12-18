import { describe, it, expect } from '@jest/globals';
import {
  createTwilioPhoneNumberRequest,
  createTwilioPhoneNumberRequestRequest,
  createTwilioPhoneNumberRequestResponse,
} from '../../../../src/api/types/CreateTwilioPhoneNumberRequest';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('CreateTwilioPhoneNumberRequest', () => {
  it('round-trips fully populated', () => {
    const value = {
      phoneNumber: 'test-value',
      label: 'test-value',
      supportsInbound: true,
      supportsOutbound: true,
      agentId: 'test-value',
      sid: 'test-value',
      token: 'test-value',
      accountAuthToken: 'test-value',
      regionConfig: { regionId: 'us1', token: 'test-value', edgeLocation: 'ashburn' },
      enableSms: true,
    } as never;
    const wire = createTwilioPhoneNumberRequestRequest.jsonOrThrow(value);
    const roundTripped = createTwilioPhoneNumberRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit supportsInbound', () => {
    const value = {
      phoneNumber: 'test-value',
      label: 'test-value',
      supportsOutbound: true,
      agentId: 'test-value',
      sid: 'test-value',
      token: 'test-value',
      accountAuthToken: 'test-value',
      regionConfig: { regionId: 'us1', token: 'test-value', edgeLocation: 'ashburn' },
      enableSms: true,
    } as never;
    const wire = createTwilioPhoneNumberRequestRequest.jsonOrThrow(value);
    const roundTripped = createTwilioPhoneNumberRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit supportsOutbound', () => {
    const value = {
      phoneNumber: 'test-value',
      label: 'test-value',
      supportsInbound: true,
      agentId: 'test-value',
      sid: 'test-value',
      token: 'test-value',
      accountAuthToken: 'test-value',
      regionConfig: { regionId: 'us1', token: 'test-value', edgeLocation: 'ashburn' },
      enableSms: true,
    } as never;
    const wire = createTwilioPhoneNumberRequestRequest.jsonOrThrow(value);
    const roundTripped = createTwilioPhoneNumberRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit agentId', () => {
    const value = {
      phoneNumber: 'test-value',
      label: 'test-value',
      supportsInbound: true,
      supportsOutbound: true,
      sid: 'test-value',
      token: 'test-value',
      accountAuthToken: 'test-value',
      regionConfig: { regionId: 'us1', token: 'test-value', edgeLocation: 'ashburn' },
      enableSms: true,
    } as never;
    const wire = createTwilioPhoneNumberRequestRequest.jsonOrThrow(value);
    const roundTripped = createTwilioPhoneNumberRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit accountAuthToken', () => {
    const value = {
      phoneNumber: 'test-value',
      label: 'test-value',
      supportsInbound: true,
      supportsOutbound: true,
      agentId: 'test-value',
      sid: 'test-value',
      token: 'test-value',
      regionConfig: { regionId: 'us1', token: 'test-value', edgeLocation: 'ashburn' },
      enableSms: true,
    } as never;
    const wire = createTwilioPhoneNumberRequestRequest.jsonOrThrow(value);
    const roundTripped = createTwilioPhoneNumberRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit regionConfig', () => {
    const value = {
      phoneNumber: 'test-value',
      label: 'test-value',
      supportsInbound: true,
      supportsOutbound: true,
      agentId: 'test-value',
      sid: 'test-value',
      token: 'test-value',
      accountAuthToken: 'test-value',
      enableSms: true,
    } as never;
    const wire = createTwilioPhoneNumberRequestRequest.jsonOrThrow(value);
    const roundTripped = createTwilioPhoneNumberRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit enableSms', () => {
    const value = {
      phoneNumber: 'test-value',
      label: 'test-value',
      supportsInbound: true,
      supportsOutbound: true,
      agentId: 'test-value',
      sid: 'test-value',
      token: 'test-value',
      accountAuthToken: 'test-value',
      regionConfig: { regionId: 'us1', token: 'test-value', edgeLocation: 'ashburn' },
    } as never;
    const wire = createTwilioPhoneNumberRequestRequest.jsonOrThrow(value);
    const roundTripped = createTwilioPhoneNumberRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string phoneNumber', () => {
    const value = {
      phoneNumber: 42,
      label: 'test-value',
      supportsInbound: true,
      supportsOutbound: true,
      agentId: 'test-value',
      sid: 'test-value',
      token: 'test-value',
      accountAuthToken: 'test-value',
      regionConfig: { regionId: 'us1', token: 'test-value', edgeLocation: 'ashburn' },
      enableSms: true,
    } as unknown;
    expect(() => createTwilioPhoneNumberRequestRequest.jsonOrThrow(value)).toThrow();
  });
});
