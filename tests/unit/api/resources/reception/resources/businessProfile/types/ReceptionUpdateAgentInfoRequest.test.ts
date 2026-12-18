import { describe, it, expect } from '@jest/globals';
import {
  receptionUpdateAgentInfoRequest,
  receptionUpdateAgentInfoRequestRequest,
  receptionUpdateAgentInfoRequestResponse,
} from '../../../../../../../../src/api/resources/reception/resources/businessProfile/types/ReceptionUpdateAgentInfoRequest';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ReceptionUpdateAgentInfoRequest', () => {
  it('round-trips fully populated', () => {
    const value = {
      businessName: 'test-value',
      businessCountry: 'test-value',
      businessDescription: 'test-value',
      timezone: 'test-value',
      currency: 'USD',
      operatingHours: {
        hours: { key: [{ startHour: 0, startMinute: 0, endHour: 0, endMinute: 0 }] },
        timezone: 'test-value',
      },
      toolCallSound: 'typing',
    } as never;
    const wire = receptionUpdateAgentInfoRequestRequest.jsonOrThrow(value);
    const roundTripped = receptionUpdateAgentInfoRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit businessName', () => {
    const value = {
      businessCountry: 'test-value',
      businessDescription: 'test-value',
      timezone: 'test-value',
      currency: 'USD',
      operatingHours: {
        hours: { key: [{ startHour: 0, startMinute: 0, endHour: 0, endMinute: 0 }] },
        timezone: 'test-value',
      },
      toolCallSound: 'typing',
    } as never;
    const wire = receptionUpdateAgentInfoRequestRequest.jsonOrThrow(value);
    const roundTripped = receptionUpdateAgentInfoRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit businessCountry', () => {
    const value = {
      businessName: 'test-value',
      businessDescription: 'test-value',
      timezone: 'test-value',
      currency: 'USD',
      operatingHours: {
        hours: { key: [{ startHour: 0, startMinute: 0, endHour: 0, endMinute: 0 }] },
        timezone: 'test-value',
      },
      toolCallSound: 'typing',
    } as never;
    const wire = receptionUpdateAgentInfoRequestRequest.jsonOrThrow(value);
    const roundTripped = receptionUpdateAgentInfoRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit businessDescription', () => {
    const value = {
      businessName: 'test-value',
      businessCountry: 'test-value',
      timezone: 'test-value',
      currency: 'USD',
      operatingHours: {
        hours: { key: [{ startHour: 0, startMinute: 0, endHour: 0, endMinute: 0 }] },
        timezone: 'test-value',
      },
      toolCallSound: 'typing',
    } as never;
    const wire = receptionUpdateAgentInfoRequestRequest.jsonOrThrow(value);
    const roundTripped = receptionUpdateAgentInfoRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit timezone', () => {
    const value = {
      businessName: 'test-value',
      businessCountry: 'test-value',
      businessDescription: 'test-value',
      currency: 'USD',
      operatingHours: {
        hours: { key: [{ startHour: 0, startMinute: 0, endHour: 0, endMinute: 0 }] },
        timezone: 'test-value',
      },
      toolCallSound: 'typing',
    } as never;
    const wire = receptionUpdateAgentInfoRequestRequest.jsonOrThrow(value);
    const roundTripped = receptionUpdateAgentInfoRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit currency', () => {
    const value = {
      businessName: 'test-value',
      businessCountry: 'test-value',
      businessDescription: 'test-value',
      timezone: 'test-value',
      operatingHours: {
        hours: { key: [{ startHour: 0, startMinute: 0, endHour: 0, endMinute: 0 }] },
        timezone: 'test-value',
      },
      toolCallSound: 'typing',
    } as never;
    const wire = receptionUpdateAgentInfoRequestRequest.jsonOrThrow(value);
    const roundTripped = receptionUpdateAgentInfoRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit operatingHours', () => {
    const value = {
      businessName: 'test-value',
      businessCountry: 'test-value',
      businessDescription: 'test-value',
      timezone: 'test-value',
      currency: 'USD',
      toolCallSound: 'typing',
    } as never;
    const wire = receptionUpdateAgentInfoRequestRequest.jsonOrThrow(value);
    const roundTripped = receptionUpdateAgentInfoRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit toolCallSound', () => {
    const value = {
      businessName: 'test-value',
      businessCountry: 'test-value',
      businessDescription: 'test-value',
      timezone: 'test-value',
      currency: 'USD',
      operatingHours: {
        hours: { key: [{ startHour: 0, startMinute: 0, endHour: 0, endMinute: 0 }] },
        timezone: 'test-value',
      },
    } as never;
    const wire = receptionUpdateAgentInfoRequestRequest.jsonOrThrow(value);
    const roundTripped = receptionUpdateAgentInfoRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
