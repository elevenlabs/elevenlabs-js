import { describe, it, expect } from '@jest/globals';
import {
  receptionUpdateStaffRequestPatch,
  receptionUpdateStaffRequestPatchRequest,
  receptionUpdateStaffRequestPatchResponse,
} from '../../../../../../../../src/api/resources/reception/resources/staff/types/ReceptionUpdateStaffRequestPatch';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ReceptionUpdateStaffRequestPatch', () => {
  it('round-trips fully populated', () => {
    const value = {
      groups: [{ label: 'test-value', rank: 0 }],
      ungroupedRank: 1,
      name: 'test-value',
      description: 'test-value',
      isActive: true,
      email: 'test-value',
      phone: 'test-value',
      smsNotificationsOptedIn: true,
      photoUrl: 'test-value',
      locationId: 'test-value',
      workingHours: {
        hours: { key: [{ startHour: 0, startMinute: 0, endHour: 0, endMinute: 0 }] },
        timezone: 'test-value',
      },
      displayOnBookingPage: true,
      customerFacingName: 'test-value',
    } as never;
    const wire = receptionUpdateStaffRequestPatchRequest.jsonOrThrow(value);
    const roundTripped = receptionUpdateStaffRequestPatchResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit groups', () => {
    const value = {
      ungroupedRank: 1,
      name: 'test-value',
      description: 'test-value',
      isActive: true,
      email: 'test-value',
      phone: 'test-value',
      smsNotificationsOptedIn: true,
      photoUrl: 'test-value',
      locationId: 'test-value',
      workingHours: {
        hours: { key: [{ startHour: 0, startMinute: 0, endHour: 0, endMinute: 0 }] },
        timezone: 'test-value',
      },
      displayOnBookingPage: true,
      customerFacingName: 'test-value',
    } as never;
    const wire = receptionUpdateStaffRequestPatchRequest.jsonOrThrow(value);
    const roundTripped = receptionUpdateStaffRequestPatchResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit ungroupedRank', () => {
    const value = {
      groups: [{ label: 'test-value', rank: 0 }],
      name: 'test-value',
      description: 'test-value',
      isActive: true,
      email: 'test-value',
      phone: 'test-value',
      smsNotificationsOptedIn: true,
      photoUrl: 'test-value',
      locationId: 'test-value',
      workingHours: {
        hours: { key: [{ startHour: 0, startMinute: 0, endHour: 0, endMinute: 0 }] },
        timezone: 'test-value',
      },
      displayOnBookingPage: true,
      customerFacingName: 'test-value',
    } as never;
    const wire = receptionUpdateStaffRequestPatchRequest.jsonOrThrow(value);
    const roundTripped = receptionUpdateStaffRequestPatchResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit name', () => {
    const value = {
      groups: [{ label: 'test-value', rank: 0 }],
      ungroupedRank: 1,
      description: 'test-value',
      isActive: true,
      email: 'test-value',
      phone: 'test-value',
      smsNotificationsOptedIn: true,
      photoUrl: 'test-value',
      locationId: 'test-value',
      workingHours: {
        hours: { key: [{ startHour: 0, startMinute: 0, endHour: 0, endMinute: 0 }] },
        timezone: 'test-value',
      },
      displayOnBookingPage: true,
      customerFacingName: 'test-value',
    } as never;
    const wire = receptionUpdateStaffRequestPatchRequest.jsonOrThrow(value);
    const roundTripped = receptionUpdateStaffRequestPatchResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit description', () => {
    const value = {
      groups: [{ label: 'test-value', rank: 0 }],
      ungroupedRank: 1,
      name: 'test-value',
      isActive: true,
      email: 'test-value',
      phone: 'test-value',
      smsNotificationsOptedIn: true,
      photoUrl: 'test-value',
      locationId: 'test-value',
      workingHours: {
        hours: { key: [{ startHour: 0, startMinute: 0, endHour: 0, endMinute: 0 }] },
        timezone: 'test-value',
      },
      displayOnBookingPage: true,
      customerFacingName: 'test-value',
    } as never;
    const wire = receptionUpdateStaffRequestPatchRequest.jsonOrThrow(value);
    const roundTripped = receptionUpdateStaffRequestPatchResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit isActive', () => {
    const value = {
      groups: [{ label: 'test-value', rank: 0 }],
      ungroupedRank: 1,
      name: 'test-value',
      description: 'test-value',
      email: 'test-value',
      phone: 'test-value',
      smsNotificationsOptedIn: true,
      photoUrl: 'test-value',
      locationId: 'test-value',
      workingHours: {
        hours: { key: [{ startHour: 0, startMinute: 0, endHour: 0, endMinute: 0 }] },
        timezone: 'test-value',
      },
      displayOnBookingPage: true,
      customerFacingName: 'test-value',
    } as never;
    const wire = receptionUpdateStaffRequestPatchRequest.jsonOrThrow(value);
    const roundTripped = receptionUpdateStaffRequestPatchResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit email', () => {
    const value = {
      groups: [{ label: 'test-value', rank: 0 }],
      ungroupedRank: 1,
      name: 'test-value',
      description: 'test-value',
      isActive: true,
      phone: 'test-value',
      smsNotificationsOptedIn: true,
      photoUrl: 'test-value',
      locationId: 'test-value',
      workingHours: {
        hours: { key: [{ startHour: 0, startMinute: 0, endHour: 0, endMinute: 0 }] },
        timezone: 'test-value',
      },
      displayOnBookingPage: true,
      customerFacingName: 'test-value',
    } as never;
    const wire = receptionUpdateStaffRequestPatchRequest.jsonOrThrow(value);
    const roundTripped = receptionUpdateStaffRequestPatchResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit phone', () => {
    const value = {
      groups: [{ label: 'test-value', rank: 0 }],
      ungroupedRank: 1,
      name: 'test-value',
      description: 'test-value',
      isActive: true,
      email: 'test-value',
      smsNotificationsOptedIn: true,
      photoUrl: 'test-value',
      locationId: 'test-value',
      workingHours: {
        hours: { key: [{ startHour: 0, startMinute: 0, endHour: 0, endMinute: 0 }] },
        timezone: 'test-value',
      },
      displayOnBookingPage: true,
      customerFacingName: 'test-value',
    } as never;
    const wire = receptionUpdateStaffRequestPatchRequest.jsonOrThrow(value);
    const roundTripped = receptionUpdateStaffRequestPatchResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit smsNotificationsOptedIn', () => {
    const value = {
      groups: [{ label: 'test-value', rank: 0 }],
      ungroupedRank: 1,
      name: 'test-value',
      description: 'test-value',
      isActive: true,
      email: 'test-value',
      phone: 'test-value',
      photoUrl: 'test-value',
      locationId: 'test-value',
      workingHours: {
        hours: { key: [{ startHour: 0, startMinute: 0, endHour: 0, endMinute: 0 }] },
        timezone: 'test-value',
      },
      displayOnBookingPage: true,
      customerFacingName: 'test-value',
    } as never;
    const wire = receptionUpdateStaffRequestPatchRequest.jsonOrThrow(value);
    const roundTripped = receptionUpdateStaffRequestPatchResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit photoUrl', () => {
    const value = {
      groups: [{ label: 'test-value', rank: 0 }],
      ungroupedRank: 1,
      name: 'test-value',
      description: 'test-value',
      isActive: true,
      email: 'test-value',
      phone: 'test-value',
      smsNotificationsOptedIn: true,
      locationId: 'test-value',
      workingHours: {
        hours: { key: [{ startHour: 0, startMinute: 0, endHour: 0, endMinute: 0 }] },
        timezone: 'test-value',
      },
      displayOnBookingPage: true,
      customerFacingName: 'test-value',
    } as never;
    const wire = receptionUpdateStaffRequestPatchRequest.jsonOrThrow(value);
    const roundTripped = receptionUpdateStaffRequestPatchResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit locationId', () => {
    const value = {
      groups: [{ label: 'test-value', rank: 0 }],
      ungroupedRank: 1,
      name: 'test-value',
      description: 'test-value',
      isActive: true,
      email: 'test-value',
      phone: 'test-value',
      smsNotificationsOptedIn: true,
      photoUrl: 'test-value',
      workingHours: {
        hours: { key: [{ startHour: 0, startMinute: 0, endHour: 0, endMinute: 0 }] },
        timezone: 'test-value',
      },
      displayOnBookingPage: true,
      customerFacingName: 'test-value',
    } as never;
    const wire = receptionUpdateStaffRequestPatchRequest.jsonOrThrow(value);
    const roundTripped = receptionUpdateStaffRequestPatchResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit workingHours', () => {
    const value = {
      groups: [{ label: 'test-value', rank: 0 }],
      ungroupedRank: 1,
      name: 'test-value',
      description: 'test-value',
      isActive: true,
      email: 'test-value',
      phone: 'test-value',
      smsNotificationsOptedIn: true,
      photoUrl: 'test-value',
      locationId: 'test-value',
      displayOnBookingPage: true,
      customerFacingName: 'test-value',
    } as never;
    const wire = receptionUpdateStaffRequestPatchRequest.jsonOrThrow(value);
    const roundTripped = receptionUpdateStaffRequestPatchResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit displayOnBookingPage', () => {
    const value = {
      groups: [{ label: 'test-value', rank: 0 }],
      ungroupedRank: 1,
      name: 'test-value',
      description: 'test-value',
      isActive: true,
      email: 'test-value',
      phone: 'test-value',
      smsNotificationsOptedIn: true,
      photoUrl: 'test-value',
      locationId: 'test-value',
      workingHours: {
        hours: { key: [{ startHour: 0, startMinute: 0, endHour: 0, endMinute: 0 }] },
        timezone: 'test-value',
      },
      customerFacingName: 'test-value',
    } as never;
    const wire = receptionUpdateStaffRequestPatchRequest.jsonOrThrow(value);
    const roundTripped = receptionUpdateStaffRequestPatchResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit customerFacingName', () => {
    const value = {
      groups: [{ label: 'test-value', rank: 0 }],
      ungroupedRank: 1,
      name: 'test-value',
      description: 'test-value',
      isActive: true,
      email: 'test-value',
      phone: 'test-value',
      smsNotificationsOptedIn: true,
      photoUrl: 'test-value',
      locationId: 'test-value',
      workingHours: {
        hours: { key: [{ startHour: 0, startMinute: 0, endHour: 0, endMinute: 0 }] },
        timezone: 'test-value',
      },
      displayOnBookingPage: true,
    } as never;
    const wire = receptionUpdateStaffRequestPatchRequest.jsonOrThrow(value);
    const roundTripped = receptionUpdateStaffRequestPatchResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
