import { describe, it, expect } from '@jest/globals';
import {
  receptionServiceUpdateResponse,
  receptionServiceUpdateResponseRequest,
  receptionServiceUpdateResponseResponse,
} from '../../../../src/api/types/ReceptionServiceUpdateResponse';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ReceptionServiceUpdateResponse', () => {
  it('round-trips fully populated', () => {
    const value = {
      service: {
        pricingMode: 'fixed',
        intakeQuestions: [
          {
            id: 'test-value',
            label: 'test-value',
            options: ['test-value'],
            required: true,
            isActive: true,
          },
        ],
        groups: [{ label: 'test-value', rank: 0 }],
        ungroupedRank: 0,
        name: 'test-value',
        description: 'test-value',
        variants: [{ id: 'test-value', durationMinutes: 43200, price: 0, isActive: true }],
        kind: 'classic',
        bufferMinutes: 0,
        serviceLocation: 'business',
        addOns: [
          {
            id: 'test-value',
            name: 'test-value',
            description: 'test-value',
            addDurationMinutes: 0,
            addPrice: 0,
          },
        ],
        maxParticipants: 2,
        capacity: 1,
        isActive: true,
        anyStaffMember: true,
        staffIds: ['test-value'],
        assetIds: ['test-value'],
        advanceBookingMinutes: 0,
        locationIds: ['test-value'],
        displayOnBookingPage: true,
        travelMinutes: 0,
        travelBefore: true,
        travelAfter: true,
        promotions: [
          {
            id: 'test-value',
            name: 'test-value',
            variantId: 'test-value',
            addOnId: 'test-value',
            promotionalPrice: 0,
            daysOfWeek: [0],
            startDate: 'test-value',
            endDate: 'test-value',
            isActive: true,
          },
        ],
        id: 'test-value',
        createdAtUnix: 1,
        updatedAtUnix: 1,
        durationMinutes: 1,
        price: 1,
      },
      hasAffectedEvents: true,
    } as never;
    const wire = receptionServiceUpdateResponseRequest.jsonOrThrow(value);
    const roundTripped = receptionServiceUpdateResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit service', () => {
    const value = { hasAffectedEvents: true } as never;
    const wire = receptionServiceUpdateResponseRequest.jsonOrThrow(value);
    const roundTripped = receptionServiceUpdateResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
