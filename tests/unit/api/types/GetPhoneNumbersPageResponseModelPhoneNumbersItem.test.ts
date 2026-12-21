import { describe, it, expect } from '@jest/globals';
import {
  getPhoneNumbersPageResponseModelPhoneNumbersItem,
  getPhoneNumbersPageResponseModelPhoneNumbersItemRequest,
  getPhoneNumbersPageResponseModelPhoneNumbersItemResponse,
} from '../../../../src/api/types/GetPhoneNumbersPageResponseModelPhoneNumbersItem';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('GetPhoneNumbersPageResponseModelPhoneNumbersItem', () => {
  it('accepts branch: GetPhoneNumberTwilioResponseModel', () => {
    const value = {
      phoneNumber: 'test-value',
      label: 'test-value',
      supportsInbound: true,
      supportsOutbound: true,
      phoneNumberId: 'test-value',
      assignedAgent: {
        agentId: 'test-value',
        agentName: 'test-value',
        environment: 'test-value',
        branchId: 'test-value',
      },
      provider: 'twilio',
    } as never;
    expect(() =>
      getPhoneNumbersPageResponseModelPhoneNumbersItemResponse.parseOrThrow(
        getPhoneNumbersPageResponseModelPhoneNumbersItemRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: GetPhoneNumberExotelResponseModel', () => {
    const value = {
      phoneNumber: 'test-value',
      label: 'test-value',
      supportsInbound: true,
      supportsOutbound: true,
      phoneNumberId: 'test-value',
      assignedAgent: {
        agentId: 'test-value',
        agentName: 'test-value',
        environment: 'test-value',
        branchId: 'test-value',
      },
      provider: 'exotel',
    } as never;
    expect(() =>
      getPhoneNumbersPageResponseModelPhoneNumbersItemResponse.parseOrThrow(
        getPhoneNumbersPageResponseModelPhoneNumbersItemRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: GetPhoneNumberSipTrunkResponseModel', () => {
    const value = {
      phoneNumber: 'test-value',
      label: 'test-value',
      supportsInbound: true,
      supportsOutbound: true,
      phoneNumberId: 'test-value',
      assignedAgent: {
        agentId: 'test-value',
        agentName: 'test-value',
        environment: 'test-value',
        branchId: 'test-value',
      },
      providerConfig: {
        address: 'test-value',
        transport: 'auto',
        mediaEncryption: 'disabled',
        headers: { key: 'test-value' },
        attributesToHeaders: { key: 'test-value' },
        hasAuthCredentials: true,
        username: 'test-value',
        hasOutboundTrunk: true,
      },
      outboundTrunk: {
        address: 'test-value',
        transport: 'auto',
        mediaEncryption: 'disabled',
        headers: { key: 'test-value' },
        attributesToHeaders: { key: 'test-value' },
        hasAuthCredentials: true,
        username: 'test-value',
        hasOutboundTrunk: true,
      },
      inboundTrunk: {
        allowedAddresses: ['test-value'],
        allowedNumbers: ['test-value'],
        mediaEncryption: 'disabled',
        hasAuthCredentials: true,
        username: 'test-value',
        remoteDomains: ['test-value'],
        attributesToHeaders: { key: 'test-value' },
      },
      livekitStack: 'standard',
      storeSipMessages: true,
      provider: 'sip_trunk',
    } as never;
    expect(() =>
      getPhoneNumbersPageResponseModelPhoneNumbersItemResponse.parseOrThrow(
        getPhoneNumbersPageResponseModelPhoneNumbersItemRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
});
