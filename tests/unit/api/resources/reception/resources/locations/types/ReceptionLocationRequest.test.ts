import { describe, it, expect } from '@jest/globals';
import {
  receptionLocationRequest,
  receptionLocationRequestRequest,
  receptionLocationRequestResponse,
} from '../../../../../../../../src/api/resources/reception/resources/locations/types/ReceptionLocationRequest';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ReceptionLocationRequest', () => {
  it('round-trips fully populated', () => {
    const value = {
      name: 'test-value',
      address: 'test-value',
      notes: 'test-value',
      operatingHours: {
        hours: { key: [{ startHour: 0, startMinute: 0, endHour: 0, endMinute: 0 }] },
        timezone: 'test-value',
      },
      customerFacingName: 'test-value',
      maxConcurrentAppointments: 1,
      isActive: true,
    } as never;
    const wire = receptionLocationRequestRequest.jsonOrThrow(value);
    const roundTripped = receptionLocationRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit address', () => {
    const value = {
      name: 'test-value',
      notes: 'test-value',
      operatingHours: {
        hours: { key: [{ startHour: 0, startMinute: 0, endHour: 0, endMinute: 0 }] },
        timezone: 'test-value',
      },
      customerFacingName: 'test-value',
      maxConcurrentAppointments: 1,
      isActive: true,
    } as never;
    const wire = receptionLocationRequestRequest.jsonOrThrow(value);
    const roundTripped = receptionLocationRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit notes', () => {
    const value = {
      name: 'test-value',
      address: 'test-value',
      operatingHours: {
        hours: { key: [{ startHour: 0, startMinute: 0, endHour: 0, endMinute: 0 }] },
        timezone: 'test-value',
      },
      customerFacingName: 'test-value',
      maxConcurrentAppointments: 1,
      isActive: true,
    } as never;
    const wire = receptionLocationRequestRequest.jsonOrThrow(value);
    const roundTripped = receptionLocationRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit operatingHours', () => {
    const value = {
      name: 'test-value',
      address: 'test-value',
      notes: 'test-value',
      customerFacingName: 'test-value',
      maxConcurrentAppointments: 1,
      isActive: true,
    } as never;
    const wire = receptionLocationRequestRequest.jsonOrThrow(value);
    const roundTripped = receptionLocationRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit customerFacingName', () => {
    const value = {
      name: 'test-value',
      address: 'test-value',
      notes: 'test-value',
      operatingHours: {
        hours: { key: [{ startHour: 0, startMinute: 0, endHour: 0, endMinute: 0 }] },
        timezone: 'test-value',
      },
      maxConcurrentAppointments: 1,
      isActive: true,
    } as never;
    const wire = receptionLocationRequestRequest.jsonOrThrow(value);
    const roundTripped = receptionLocationRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit maxConcurrentAppointments', () => {
    const value = {
      name: 'test-value',
      address: 'test-value',
      notes: 'test-value',
      operatingHours: {
        hours: { key: [{ startHour: 0, startMinute: 0, endHour: 0, endMinute: 0 }] },
        timezone: 'test-value',
      },
      customerFacingName: 'test-value',
      isActive: true,
    } as never;
    const wire = receptionLocationRequestRequest.jsonOrThrow(value);
    const roundTripped = receptionLocationRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit isActive', () => {
    const value = {
      name: 'test-value',
      address: 'test-value',
      notes: 'test-value',
      operatingHours: {
        hours: { key: [{ startHour: 0, startMinute: 0, endHour: 0, endMinute: 0 }] },
        timezone: 'test-value',
      },
      customerFacingName: 'test-value',
      maxConcurrentAppointments: 1,
    } as never;
    const wire = receptionLocationRequestRequest.jsonOrThrow(value);
    const roundTripped = receptionLocationRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string name', () => {
    const value = {
      name: 42,
      address: 'test-value',
      notes: 'test-value',
      operatingHours: {
        hours: { key: [{ startHour: 0, startMinute: 0, endHour: 0, endMinute: 0 }] },
        timezone: 'test-value',
      },
      customerFacingName: 'test-value',
      maxConcurrentAppointments: 1,
      isActive: true,
    } as unknown;
    expect(() => receptionLocationRequestRequest.jsonOrThrow(value)).toThrow();
  });
});
