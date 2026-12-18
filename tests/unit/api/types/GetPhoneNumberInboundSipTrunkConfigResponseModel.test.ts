import { describe, it, expect } from '@jest/globals';
import {
  getPhoneNumberInboundSipTrunkConfigResponseModel,
  getPhoneNumberInboundSipTrunkConfigResponseModelRequest,
  getPhoneNumberInboundSipTrunkConfigResponseModelResponse,
} from '../../../../src/api/types/GetPhoneNumberInboundSipTrunkConfigResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('GetPhoneNumberInboundSipTrunkConfigResponseModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      allowedAddresses: ['test-value'],
      allowedNumbers: ['test-value'],
      mediaEncryption: 'disabled',
      hasAuthCredentials: true,
      username: 'test-value',
      remoteDomains: ['test-value'],
      attributesToHeaders: { key: 'test-value' },
    } as never;
    const wire = getPhoneNumberInboundSipTrunkConfigResponseModelRequest.jsonOrThrow(value);
    const roundTripped =
      getPhoneNumberInboundSipTrunkConfigResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit username', () => {
    const value = {
      allowedAddresses: ['test-value'],
      allowedNumbers: ['test-value'],
      mediaEncryption: 'disabled',
      hasAuthCredentials: true,
      remoteDomains: ['test-value'],
      attributesToHeaders: { key: 'test-value' },
    } as never;
    const wire = getPhoneNumberInboundSipTrunkConfigResponseModelRequest.jsonOrThrow(value);
    const roundTripped =
      getPhoneNumberInboundSipTrunkConfigResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit remoteDomains', () => {
    const value = {
      allowedAddresses: ['test-value'],
      allowedNumbers: ['test-value'],
      mediaEncryption: 'disabled',
      hasAuthCredentials: true,
      username: 'test-value',
      attributesToHeaders: { key: 'test-value' },
    } as never;
    const wire = getPhoneNumberInboundSipTrunkConfigResponseModelRequest.jsonOrThrow(value);
    const roundTripped =
      getPhoneNumberInboundSipTrunkConfigResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit attributesToHeaders', () => {
    const value = {
      allowedAddresses: ['test-value'],
      allowedNumbers: ['test-value'],
      mediaEncryption: 'disabled',
      hasAuthCredentials: true,
      username: 'test-value',
      remoteDomains: ['test-value'],
    } as never;
    const wire = getPhoneNumberInboundSipTrunkConfigResponseModelRequest.jsonOrThrow(value);
    const roundTripped =
      getPhoneNumberInboundSipTrunkConfigResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
