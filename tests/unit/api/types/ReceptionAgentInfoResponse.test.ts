import { describe, it, expect } from '@jest/globals';
import {
  receptionAgentInfoResponse,
  receptionAgentInfoResponseRequest,
  receptionAgentInfoResponseResponse,
} from '../../../../src/api/types/ReceptionAgentInfoResponse';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ReceptionAgentInfoResponse', () => {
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
      id: 'test-value',
      createdAtUnix: 1,
      updatedAtUnix: 1,
      workspaceNow: { today: { year: 2026, month: 1, day: 1 }, hour: 0, minute: 0, fetchedAtMs: 1 },
    } as never;
    const wire = receptionAgentInfoResponseRequest.jsonOrThrow(value);
    const roundTripped = receptionAgentInfoResponseResponse.parseOrThrow(wire);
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
      id: 'test-value',
      createdAtUnix: 1,
      updatedAtUnix: 1,
      workspaceNow: { today: { year: 2026, month: 1, day: 1 }, hour: 0, minute: 0, fetchedAtMs: 1 },
    } as never;
    const wire = receptionAgentInfoResponseRequest.jsonOrThrow(value);
    const roundTripped = receptionAgentInfoResponseResponse.parseOrThrow(wire);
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
      id: 'test-value',
      createdAtUnix: 1,
      updatedAtUnix: 1,
      workspaceNow: { today: { year: 2026, month: 1, day: 1 }, hour: 0, minute: 0, fetchedAtMs: 1 },
    } as never;
    const wire = receptionAgentInfoResponseRequest.jsonOrThrow(value);
    const roundTripped = receptionAgentInfoResponseResponse.parseOrThrow(wire);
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
      id: 'test-value',
      createdAtUnix: 1,
      updatedAtUnix: 1,
      workspaceNow: { today: { year: 2026, month: 1, day: 1 }, hour: 0, minute: 0, fetchedAtMs: 1 },
    } as never;
    const wire = receptionAgentInfoResponseRequest.jsonOrThrow(value);
    const roundTripped = receptionAgentInfoResponseResponse.parseOrThrow(wire);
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
      id: 'test-value',
      createdAtUnix: 1,
      updatedAtUnix: 1,
      workspaceNow: { today: { year: 2026, month: 1, day: 1 }, hour: 0, minute: 0, fetchedAtMs: 1 },
    } as never;
    const wire = receptionAgentInfoResponseRequest.jsonOrThrow(value);
    const roundTripped = receptionAgentInfoResponseResponse.parseOrThrow(wire);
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
      id: 'test-value',
      createdAtUnix: 1,
      updatedAtUnix: 1,
      workspaceNow: { today: { year: 2026, month: 1, day: 1 }, hour: 0, minute: 0, fetchedAtMs: 1 },
    } as never;
    const wire = receptionAgentInfoResponseRequest.jsonOrThrow(value);
    const roundTripped = receptionAgentInfoResponseResponse.parseOrThrow(wire);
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
      id: 'test-value',
      createdAtUnix: 1,
      updatedAtUnix: 1,
      workspaceNow: { today: { year: 2026, month: 1, day: 1 }, hour: 0, minute: 0, fetchedAtMs: 1 },
    } as never;
    const wire = receptionAgentInfoResponseRequest.jsonOrThrow(value);
    const roundTripped = receptionAgentInfoResponseResponse.parseOrThrow(wire);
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
      id: 'test-value',
      createdAtUnix: 1,
      updatedAtUnix: 1,
      workspaceNow: { today: { year: 2026, month: 1, day: 1 }, hour: 0, minute: 0, fetchedAtMs: 1 },
    } as never;
    const wire = receptionAgentInfoResponseRequest.jsonOrThrow(value);
    const roundTripped = receptionAgentInfoResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit workspaceNow', () => {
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
      id: 'test-value',
      createdAtUnix: 1,
      updatedAtUnix: 1,
    } as never;
    const wire = receptionAgentInfoResponseRequest.jsonOrThrow(value);
    const roundTripped = receptionAgentInfoResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string id', () => {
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
      id: 42,
      createdAtUnix: 1,
      updatedAtUnix: 1,
      workspaceNow: { today: { year: 2026, month: 1, day: 1 }, hour: 0, minute: 0, fetchedAtMs: 1 },
    } as unknown;
    expect(() => receptionAgentInfoResponseRequest.jsonOrThrow(value)).toThrow();
  });
});
