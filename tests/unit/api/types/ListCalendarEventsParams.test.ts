import { describe, it, expect } from '@jest/globals';
import {
  listCalendarEventsParams,
  listCalendarEventsParamsRequest,
  listCalendarEventsParamsResponse,
} from '../../../../src/api/types/ListCalendarEventsParams';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ListCalendarEventsParams', () => {
  it('round-trips fully populated', () => {
    const value = { smbToolType: 'list_calendar_events', includeCancelled: true } as never;
    const wire = listCalendarEventsParamsRequest.jsonOrThrow(value);
    const roundTripped = listCalendarEventsParamsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit smbToolType', () => {
    const value = { includeCancelled: true } as never;
    const wire = listCalendarEventsParamsRequest.jsonOrThrow(value);
    const roundTripped = listCalendarEventsParamsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit includeCancelled', () => {
    const value = { smbToolType: 'list_calendar_events' } as never;
    const wire = listCalendarEventsParamsRequest.jsonOrThrow(value);
    const roundTripped = listCalendarEventsParamsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
