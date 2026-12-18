import { describe, it, expect } from '@jest/globals';
import {
  getPhoneNumberExotelResponseModel,
  getPhoneNumberExotelResponseModelRequest,
  getPhoneNumberExotelResponseModelResponse,
} from '../../../../src/api/types/GetPhoneNumberExotelResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('GetPhoneNumberExotelResponseModel', () => {
  it('round-trips fully populated', () => {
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
    } as never;
    const wire = getPhoneNumberExotelResponseModelRequest.jsonOrThrow(value);
    const roundTripped = getPhoneNumberExotelResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit supportsInbound', () => {
    const value = {
      phoneNumber: 'test-value',
      label: 'test-value',
      supportsOutbound: true,
      phoneNumberId: 'test-value',
      assignedAgent: {
        agentId: 'test-value',
        agentName: 'test-value',
        environment: 'test-value',
        branchId: 'test-value',
      },
    } as never;
    const wire = getPhoneNumberExotelResponseModelRequest.jsonOrThrow(value);
    const roundTripped = getPhoneNumberExotelResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit supportsOutbound', () => {
    const value = {
      phoneNumber: 'test-value',
      label: 'test-value',
      supportsInbound: true,
      phoneNumberId: 'test-value',
      assignedAgent: {
        agentId: 'test-value',
        agentName: 'test-value',
        environment: 'test-value',
        branchId: 'test-value',
      },
    } as never;
    const wire = getPhoneNumberExotelResponseModelRequest.jsonOrThrow(value);
    const roundTripped = getPhoneNumberExotelResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit assignedAgent', () => {
    const value = {
      phoneNumber: 'test-value',
      label: 'test-value',
      supportsInbound: true,
      supportsOutbound: true,
      phoneNumberId: 'test-value',
    } as never;
    const wire = getPhoneNumberExotelResponseModelRequest.jsonOrThrow(value);
    const roundTripped = getPhoneNumberExotelResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string phoneNumber', () => {
    const value = {
      phoneNumber: 42,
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
    } as unknown;
    expect(() => getPhoneNumberExotelResponseModelRequest.jsonOrThrow(value)).toThrow();
  });
});
