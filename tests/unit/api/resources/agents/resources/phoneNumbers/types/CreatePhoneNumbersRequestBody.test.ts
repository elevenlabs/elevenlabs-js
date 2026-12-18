import { describe, it, expect } from '@jest/globals';
import {
  createPhoneNumbersRequestBody,
  createPhoneNumbersRequestBodyRequest,
  createPhoneNumbersRequestBodyResponse,
} from '../../../../../../../../src/api/resources/agents/resources/phoneNumbers/types/CreatePhoneNumbersRequestBody';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('CreatePhoneNumbersRequestBody', () => {
  it('accepts branch: CreateTwilioPhoneNumberRequest', () => {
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
      provider: 'twilio',
    } as never;
    expect(() =>
      createPhoneNumbersRequestBodyResponse.parseOrThrow(
        createPhoneNumbersRequestBodyRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: CreateExotelPhoneNumberRequest', () => {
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
      provider: 'exotel',
    } as never;
    expect(() =>
      createPhoneNumbersRequestBodyResponse.parseOrThrow(
        createPhoneNumbersRequestBodyRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: CreateSipTrunkPhoneNumberRequest', () => {
    const value = {
      phoneNumber: 'test-value',
      label: 'test-value',
      supportsInbound: true,
      supportsOutbound: true,
      agentId: 'test-value',
      inboundTrunkConfig: {
        allowedAddresses: ['test-value'],
        allowedNumbers: ['test-value'],
        remoteDomains: ['test-value'],
        attributesToHeaders: { key: 'test-value' },
      },
      outboundTrunkConfig: {
        address: 'test-value',
        headers: { key: 'test-value' },
        attributesToHeaders: { key: 'test-value' },
      },
      provider: 'sip_trunk',
    } as never;
    expect(() =>
      createPhoneNumbersRequestBodyResponse.parseOrThrow(
        createPhoneNumbersRequestBodyRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
});
