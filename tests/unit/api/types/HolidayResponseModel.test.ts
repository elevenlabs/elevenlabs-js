import { describe, it, expect } from '@jest/globals';
import {
  holidayResponseModel,
  holidayResponseModelRequest,
  holidayResponseModelResponse,
} from '../../../../src/api/types/HolidayResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('HolidayResponseModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      name: 'test-value',
      startDate: { year: 2026, month: 1, day: 1 },
      endDate: { year: 2026, month: 1, day: 1 },
      holidayType: 'closed',
      overrideHours: [{ startHour: 0, startMinute: 0, endHour: 0, endMinute: 0 }],
      timeOffType: 'staff',
      resourceId: 'test-value',
      locationId: 'test-value',
      reason: 'test-value',
      id: 'test-value',
      createdAtUnix: 1,
      updatedAtUnix: 1,
    } as never;
    const wire = holidayResponseModelRequest.jsonOrThrow(value);
    const roundTripped = holidayResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit holidayType', () => {
    const value = {
      name: 'test-value',
      startDate: { year: 2026, month: 1, day: 1 },
      endDate: { year: 2026, month: 1, day: 1 },
      overrideHours: [{ startHour: 0, startMinute: 0, endHour: 0, endMinute: 0 }],
      timeOffType: 'staff',
      resourceId: 'test-value',
      locationId: 'test-value',
      reason: 'test-value',
      id: 'test-value',
      createdAtUnix: 1,
      updatedAtUnix: 1,
    } as never;
    const wire = holidayResponseModelRequest.jsonOrThrow(value);
    const roundTripped = holidayResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit overrideHours', () => {
    const value = {
      name: 'test-value',
      startDate: { year: 2026, month: 1, day: 1 },
      endDate: { year: 2026, month: 1, day: 1 },
      holidayType: 'closed',
      timeOffType: 'staff',
      resourceId: 'test-value',
      locationId: 'test-value',
      reason: 'test-value',
      id: 'test-value',
      createdAtUnix: 1,
      updatedAtUnix: 1,
    } as never;
    const wire = holidayResponseModelRequest.jsonOrThrow(value);
    const roundTripped = holidayResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit resourceId', () => {
    const value = {
      name: 'test-value',
      startDate: { year: 2026, month: 1, day: 1 },
      endDate: { year: 2026, month: 1, day: 1 },
      holidayType: 'closed',
      overrideHours: [{ startHour: 0, startMinute: 0, endHour: 0, endMinute: 0 }],
      timeOffType: 'staff',
      locationId: 'test-value',
      reason: 'test-value',
      id: 'test-value',
      createdAtUnix: 1,
      updatedAtUnix: 1,
    } as never;
    const wire = holidayResponseModelRequest.jsonOrThrow(value);
    const roundTripped = holidayResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit locationId', () => {
    const value = {
      name: 'test-value',
      startDate: { year: 2026, month: 1, day: 1 },
      endDate: { year: 2026, month: 1, day: 1 },
      holidayType: 'closed',
      overrideHours: [{ startHour: 0, startMinute: 0, endHour: 0, endMinute: 0 }],
      timeOffType: 'staff',
      resourceId: 'test-value',
      reason: 'test-value',
      id: 'test-value',
      createdAtUnix: 1,
      updatedAtUnix: 1,
    } as never;
    const wire = holidayResponseModelRequest.jsonOrThrow(value);
    const roundTripped = holidayResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit reason', () => {
    const value = {
      name: 'test-value',
      startDate: { year: 2026, month: 1, day: 1 },
      endDate: { year: 2026, month: 1, day: 1 },
      holidayType: 'closed',
      overrideHours: [{ startHour: 0, startMinute: 0, endHour: 0, endMinute: 0 }],
      timeOffType: 'staff',
      resourceId: 'test-value',
      locationId: 'test-value',
      id: 'test-value',
      createdAtUnix: 1,
      updatedAtUnix: 1,
    } as never;
    const wire = holidayResponseModelRequest.jsonOrThrow(value);
    const roundTripped = holidayResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string name', () => {
    const value = {
      name: 42,
      startDate: { year: 2026, month: 1, day: 1 },
      endDate: { year: 2026, month: 1, day: 1 },
      holidayType: 'closed',
      overrideHours: [{ startHour: 0, startMinute: 0, endHour: 0, endMinute: 0 }],
      timeOffType: 'staff',
      resourceId: 'test-value',
      locationId: 'test-value',
      reason: 'test-value',
      id: 'test-value',
      createdAtUnix: 1,
      updatedAtUnix: 1,
    } as unknown;
    expect(() => holidayResponseModelRequest.jsonOrThrow(value)).toThrow();
  });
});
