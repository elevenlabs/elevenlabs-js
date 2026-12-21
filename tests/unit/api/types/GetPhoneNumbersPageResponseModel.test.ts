import { describe, it, expect } from '@jest/globals';
import {
  getPhoneNumbersPageResponseModel,
  getPhoneNumbersPageResponseModelRequest,
  getPhoneNumbersPageResponseModelResponse,
} from '../../../../src/api/types/GetPhoneNumbersPageResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('GetPhoneNumbersPageResponseModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      phoneNumbers: [
        {
          phoneNumber: 'test-value',
          label: 'test-value',
          supportsInbound: true,
          supportsOutbound: true,
          phoneNumberId: 'test-value',
          provider: 'twilio',
        },
      ],
      nextCursor: 'test-value',
      hasMore: true,
    } as never;
    const wire = getPhoneNumbersPageResponseModelRequest.jsonOrThrow(value);
    const roundTripped = getPhoneNumbersPageResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit nextCursor', () => {
    const value = {
      phoneNumbers: [
        {
          phoneNumber: 'test-value',
          label: 'test-value',
          supportsInbound: true,
          supportsOutbound: true,
          phoneNumberId: 'test-value',
          provider: 'twilio',
        },
      ],
      hasMore: true,
    } as never;
    const wire = getPhoneNumbersPageResponseModelRequest.jsonOrThrow(value);
    const roundTripped = getPhoneNumbersPageResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit hasMore', () => {
    const value = {
      phoneNumbers: [
        {
          phoneNumber: 'test-value',
          label: 'test-value',
          supportsInbound: true,
          supportsOutbound: true,
          phoneNumberId: 'test-value',
          provider: 'twilio',
        },
      ],
      nextCursor: 'test-value',
    } as never;
    const wire = getPhoneNumbersPageResponseModelRequest.jsonOrThrow(value);
    const roundTripped = getPhoneNumbersPageResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
