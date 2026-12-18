import { describe, it, expect } from '@jest/globals';
import {
  receptionConfirmServiceUpdateRequest,
  receptionConfirmServiceUpdateRequestRequest,
  receptionConfirmServiceUpdateRequestResponse,
} from '../../../../../../../../src/api/resources/reception/resources/services/types/ReceptionConfirmServiceUpdateRequest';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ReceptionConfirmServiceUpdateRequest', () => {
  it('round-trips fully populated', () => {
    const value = {
      pricingMode: 'fixed',
      intakeQuestions: [
        {
          id: 'test-value',
          label: 'test-value',
          kind: 'text',
          options: ['test-value'],
          required: true,
          isActive: true,
        },
      ],
      groups: [{ label: 'test-value', rank: 0 }],
      ungroupedRank: 1,
      name: 'test-value',
      description: 'test-value',
      variants: [{ id: 'test-value', durationMinutes: 43200, price: 0, isActive: true }],
      kind: 'classic',
      bufferMinutes: 1,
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
      advanceBookingMinutes: 1,
      locationIds: ['test-value'],
      displayOnBookingPage: true,
      travelMinutes: 1,
      travelBefore: true,
      travelAfter: true,
      promotions: [
        {
          id: 'test-value',
          name: 'test-value',
          target: 'service',
          variantId: 'test-value',
          addOnId: 'test-value',
          promotionalPrice: 0,
          daysOfWeek: [0],
          startDate: 'test-value',
          endDate: 'test-value',
          isActive: true,
        },
      ],
      durationMinutes: 43200,
      price: 0,
    } as never;
    const wire = receptionConfirmServiceUpdateRequestRequest.jsonOrThrow(value);
    const roundTripped = receptionConfirmServiceUpdateRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit pricingMode', () => {
    const value = {
      intakeQuestions: [
        {
          id: 'test-value',
          label: 'test-value',
          kind: 'text',
          options: ['test-value'],
          required: true,
          isActive: true,
        },
      ],
      groups: [{ label: 'test-value', rank: 0 }],
      ungroupedRank: 1,
      name: 'test-value',
      description: 'test-value',
      variants: [{ id: 'test-value', durationMinutes: 43200, price: 0, isActive: true }],
      kind: 'classic',
      bufferMinutes: 1,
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
      advanceBookingMinutes: 1,
      locationIds: ['test-value'],
      displayOnBookingPage: true,
      travelMinutes: 1,
      travelBefore: true,
      travelAfter: true,
      promotions: [
        {
          id: 'test-value',
          name: 'test-value',
          target: 'service',
          variantId: 'test-value',
          addOnId: 'test-value',
          promotionalPrice: 0,
          daysOfWeek: [0],
          startDate: 'test-value',
          endDate: 'test-value',
          isActive: true,
        },
      ],
      durationMinutes: 43200,
      price: 0,
    } as never;
    const wire = receptionConfirmServiceUpdateRequestRequest.jsonOrThrow(value);
    const roundTripped = receptionConfirmServiceUpdateRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit intakeQuestions', () => {
    const value = {
      pricingMode: 'fixed',
      groups: [{ label: 'test-value', rank: 0 }],
      ungroupedRank: 1,
      name: 'test-value',
      description: 'test-value',
      variants: [{ id: 'test-value', durationMinutes: 43200, price: 0, isActive: true }],
      kind: 'classic',
      bufferMinutes: 1,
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
      advanceBookingMinutes: 1,
      locationIds: ['test-value'],
      displayOnBookingPage: true,
      travelMinutes: 1,
      travelBefore: true,
      travelAfter: true,
      promotions: [
        {
          id: 'test-value',
          name: 'test-value',
          target: 'service',
          variantId: 'test-value',
          addOnId: 'test-value',
          promotionalPrice: 0,
          daysOfWeek: [0],
          startDate: 'test-value',
          endDate: 'test-value',
          isActive: true,
        },
      ],
      durationMinutes: 43200,
      price: 0,
    } as never;
    const wire = receptionConfirmServiceUpdateRequestRequest.jsonOrThrow(value);
    const roundTripped = receptionConfirmServiceUpdateRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit groups', () => {
    const value = {
      pricingMode: 'fixed',
      intakeQuestions: [
        {
          id: 'test-value',
          label: 'test-value',
          kind: 'text',
          options: ['test-value'],
          required: true,
          isActive: true,
        },
      ],
      ungroupedRank: 1,
      name: 'test-value',
      description: 'test-value',
      variants: [{ id: 'test-value', durationMinutes: 43200, price: 0, isActive: true }],
      kind: 'classic',
      bufferMinutes: 1,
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
      advanceBookingMinutes: 1,
      locationIds: ['test-value'],
      displayOnBookingPage: true,
      travelMinutes: 1,
      travelBefore: true,
      travelAfter: true,
      promotions: [
        {
          id: 'test-value',
          name: 'test-value',
          target: 'service',
          variantId: 'test-value',
          addOnId: 'test-value',
          promotionalPrice: 0,
          daysOfWeek: [0],
          startDate: 'test-value',
          endDate: 'test-value',
          isActive: true,
        },
      ],
      durationMinutes: 43200,
      price: 0,
    } as never;
    const wire = receptionConfirmServiceUpdateRequestRequest.jsonOrThrow(value);
    const roundTripped = receptionConfirmServiceUpdateRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit ungroupedRank', () => {
    const value = {
      pricingMode: 'fixed',
      intakeQuestions: [
        {
          id: 'test-value',
          label: 'test-value',
          kind: 'text',
          options: ['test-value'],
          required: true,
          isActive: true,
        },
      ],
      groups: [{ label: 'test-value', rank: 0 }],
      name: 'test-value',
      description: 'test-value',
      variants: [{ id: 'test-value', durationMinutes: 43200, price: 0, isActive: true }],
      kind: 'classic',
      bufferMinutes: 1,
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
      advanceBookingMinutes: 1,
      locationIds: ['test-value'],
      displayOnBookingPage: true,
      travelMinutes: 1,
      travelBefore: true,
      travelAfter: true,
      promotions: [
        {
          id: 'test-value',
          name: 'test-value',
          target: 'service',
          variantId: 'test-value',
          addOnId: 'test-value',
          promotionalPrice: 0,
          daysOfWeek: [0],
          startDate: 'test-value',
          endDate: 'test-value',
          isActive: true,
        },
      ],
      durationMinutes: 43200,
      price: 0,
    } as never;
    const wire = receptionConfirmServiceUpdateRequestRequest.jsonOrThrow(value);
    const roundTripped = receptionConfirmServiceUpdateRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit name', () => {
    const value = {
      pricingMode: 'fixed',
      intakeQuestions: [
        {
          id: 'test-value',
          label: 'test-value',
          kind: 'text',
          options: ['test-value'],
          required: true,
          isActive: true,
        },
      ],
      groups: [{ label: 'test-value', rank: 0 }],
      ungroupedRank: 1,
      description: 'test-value',
      variants: [{ id: 'test-value', durationMinutes: 43200, price: 0, isActive: true }],
      kind: 'classic',
      bufferMinutes: 1,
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
      advanceBookingMinutes: 1,
      locationIds: ['test-value'],
      displayOnBookingPage: true,
      travelMinutes: 1,
      travelBefore: true,
      travelAfter: true,
      promotions: [
        {
          id: 'test-value',
          name: 'test-value',
          target: 'service',
          variantId: 'test-value',
          addOnId: 'test-value',
          promotionalPrice: 0,
          daysOfWeek: [0],
          startDate: 'test-value',
          endDate: 'test-value',
          isActive: true,
        },
      ],
      durationMinutes: 43200,
      price: 0,
    } as never;
    const wire = receptionConfirmServiceUpdateRequestRequest.jsonOrThrow(value);
    const roundTripped = receptionConfirmServiceUpdateRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit description', () => {
    const value = {
      pricingMode: 'fixed',
      intakeQuestions: [
        {
          id: 'test-value',
          label: 'test-value',
          kind: 'text',
          options: ['test-value'],
          required: true,
          isActive: true,
        },
      ],
      groups: [{ label: 'test-value', rank: 0 }],
      ungroupedRank: 1,
      name: 'test-value',
      variants: [{ id: 'test-value', durationMinutes: 43200, price: 0, isActive: true }],
      kind: 'classic',
      bufferMinutes: 1,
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
      advanceBookingMinutes: 1,
      locationIds: ['test-value'],
      displayOnBookingPage: true,
      travelMinutes: 1,
      travelBefore: true,
      travelAfter: true,
      promotions: [
        {
          id: 'test-value',
          name: 'test-value',
          target: 'service',
          variantId: 'test-value',
          addOnId: 'test-value',
          promotionalPrice: 0,
          daysOfWeek: [0],
          startDate: 'test-value',
          endDate: 'test-value',
          isActive: true,
        },
      ],
      durationMinutes: 43200,
      price: 0,
    } as never;
    const wire = receptionConfirmServiceUpdateRequestRequest.jsonOrThrow(value);
    const roundTripped = receptionConfirmServiceUpdateRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit variants', () => {
    const value = {
      pricingMode: 'fixed',
      intakeQuestions: [
        {
          id: 'test-value',
          label: 'test-value',
          kind: 'text',
          options: ['test-value'],
          required: true,
          isActive: true,
        },
      ],
      groups: [{ label: 'test-value', rank: 0 }],
      ungroupedRank: 1,
      name: 'test-value',
      description: 'test-value',
      kind: 'classic',
      bufferMinutes: 1,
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
      advanceBookingMinutes: 1,
      locationIds: ['test-value'],
      displayOnBookingPage: true,
      travelMinutes: 1,
      travelBefore: true,
      travelAfter: true,
      promotions: [
        {
          id: 'test-value',
          name: 'test-value',
          target: 'service',
          variantId: 'test-value',
          addOnId: 'test-value',
          promotionalPrice: 0,
          daysOfWeek: [0],
          startDate: 'test-value',
          endDate: 'test-value',
          isActive: true,
        },
      ],
      durationMinutes: 43200,
      price: 0,
    } as never;
    const wire = receptionConfirmServiceUpdateRequestRequest.jsonOrThrow(value);
    const roundTripped = receptionConfirmServiceUpdateRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit kind', () => {
    const value = {
      pricingMode: 'fixed',
      intakeQuestions: [
        {
          id: 'test-value',
          label: 'test-value',
          kind: 'text',
          options: ['test-value'],
          required: true,
          isActive: true,
        },
      ],
      groups: [{ label: 'test-value', rank: 0 }],
      ungroupedRank: 1,
      name: 'test-value',
      description: 'test-value',
      variants: [{ id: 'test-value', durationMinutes: 43200, price: 0, isActive: true }],
      bufferMinutes: 1,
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
      advanceBookingMinutes: 1,
      locationIds: ['test-value'],
      displayOnBookingPage: true,
      travelMinutes: 1,
      travelBefore: true,
      travelAfter: true,
      promotions: [
        {
          id: 'test-value',
          name: 'test-value',
          target: 'service',
          variantId: 'test-value',
          addOnId: 'test-value',
          promotionalPrice: 0,
          daysOfWeek: [0],
          startDate: 'test-value',
          endDate: 'test-value',
          isActive: true,
        },
      ],
      durationMinutes: 43200,
      price: 0,
    } as never;
    const wire = receptionConfirmServiceUpdateRequestRequest.jsonOrThrow(value);
    const roundTripped = receptionConfirmServiceUpdateRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit bufferMinutes', () => {
    const value = {
      pricingMode: 'fixed',
      intakeQuestions: [
        {
          id: 'test-value',
          label: 'test-value',
          kind: 'text',
          options: ['test-value'],
          required: true,
          isActive: true,
        },
      ],
      groups: [{ label: 'test-value', rank: 0 }],
      ungroupedRank: 1,
      name: 'test-value',
      description: 'test-value',
      variants: [{ id: 'test-value', durationMinutes: 43200, price: 0, isActive: true }],
      kind: 'classic',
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
      advanceBookingMinutes: 1,
      locationIds: ['test-value'],
      displayOnBookingPage: true,
      travelMinutes: 1,
      travelBefore: true,
      travelAfter: true,
      promotions: [
        {
          id: 'test-value',
          name: 'test-value',
          target: 'service',
          variantId: 'test-value',
          addOnId: 'test-value',
          promotionalPrice: 0,
          daysOfWeek: [0],
          startDate: 'test-value',
          endDate: 'test-value',
          isActive: true,
        },
      ],
      durationMinutes: 43200,
      price: 0,
    } as never;
    const wire = receptionConfirmServiceUpdateRequestRequest.jsonOrThrow(value);
    const roundTripped = receptionConfirmServiceUpdateRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit serviceLocation', () => {
    const value = {
      pricingMode: 'fixed',
      intakeQuestions: [
        {
          id: 'test-value',
          label: 'test-value',
          kind: 'text',
          options: ['test-value'],
          required: true,
          isActive: true,
        },
      ],
      groups: [{ label: 'test-value', rank: 0 }],
      ungroupedRank: 1,
      name: 'test-value',
      description: 'test-value',
      variants: [{ id: 'test-value', durationMinutes: 43200, price: 0, isActive: true }],
      kind: 'classic',
      bufferMinutes: 1,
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
      advanceBookingMinutes: 1,
      locationIds: ['test-value'],
      displayOnBookingPage: true,
      travelMinutes: 1,
      travelBefore: true,
      travelAfter: true,
      promotions: [
        {
          id: 'test-value',
          name: 'test-value',
          target: 'service',
          variantId: 'test-value',
          addOnId: 'test-value',
          promotionalPrice: 0,
          daysOfWeek: [0],
          startDate: 'test-value',
          endDate: 'test-value',
          isActive: true,
        },
      ],
      durationMinutes: 43200,
      price: 0,
    } as never;
    const wire = receptionConfirmServiceUpdateRequestRequest.jsonOrThrow(value);
    const roundTripped = receptionConfirmServiceUpdateRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit addOns', () => {
    const value = {
      pricingMode: 'fixed',
      intakeQuestions: [
        {
          id: 'test-value',
          label: 'test-value',
          kind: 'text',
          options: ['test-value'],
          required: true,
          isActive: true,
        },
      ],
      groups: [{ label: 'test-value', rank: 0 }],
      ungroupedRank: 1,
      name: 'test-value',
      description: 'test-value',
      variants: [{ id: 'test-value', durationMinutes: 43200, price: 0, isActive: true }],
      kind: 'classic',
      bufferMinutes: 1,
      serviceLocation: 'business',
      maxParticipants: 2,
      capacity: 1,
      isActive: true,
      anyStaffMember: true,
      staffIds: ['test-value'],
      assetIds: ['test-value'],
      advanceBookingMinutes: 1,
      locationIds: ['test-value'],
      displayOnBookingPage: true,
      travelMinutes: 1,
      travelBefore: true,
      travelAfter: true,
      promotions: [
        {
          id: 'test-value',
          name: 'test-value',
          target: 'service',
          variantId: 'test-value',
          addOnId: 'test-value',
          promotionalPrice: 0,
          daysOfWeek: [0],
          startDate: 'test-value',
          endDate: 'test-value',
          isActive: true,
        },
      ],
      durationMinutes: 43200,
      price: 0,
    } as never;
    const wire = receptionConfirmServiceUpdateRequestRequest.jsonOrThrow(value);
    const roundTripped = receptionConfirmServiceUpdateRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit maxParticipants', () => {
    const value = {
      pricingMode: 'fixed',
      intakeQuestions: [
        {
          id: 'test-value',
          label: 'test-value',
          kind: 'text',
          options: ['test-value'],
          required: true,
          isActive: true,
        },
      ],
      groups: [{ label: 'test-value', rank: 0 }],
      ungroupedRank: 1,
      name: 'test-value',
      description: 'test-value',
      variants: [{ id: 'test-value', durationMinutes: 43200, price: 0, isActive: true }],
      kind: 'classic',
      bufferMinutes: 1,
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
      capacity: 1,
      isActive: true,
      anyStaffMember: true,
      staffIds: ['test-value'],
      assetIds: ['test-value'],
      advanceBookingMinutes: 1,
      locationIds: ['test-value'],
      displayOnBookingPage: true,
      travelMinutes: 1,
      travelBefore: true,
      travelAfter: true,
      promotions: [
        {
          id: 'test-value',
          name: 'test-value',
          target: 'service',
          variantId: 'test-value',
          addOnId: 'test-value',
          promotionalPrice: 0,
          daysOfWeek: [0],
          startDate: 'test-value',
          endDate: 'test-value',
          isActive: true,
        },
      ],
      durationMinutes: 43200,
      price: 0,
    } as never;
    const wire = receptionConfirmServiceUpdateRequestRequest.jsonOrThrow(value);
    const roundTripped = receptionConfirmServiceUpdateRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit capacity', () => {
    const value = {
      pricingMode: 'fixed',
      intakeQuestions: [
        {
          id: 'test-value',
          label: 'test-value',
          kind: 'text',
          options: ['test-value'],
          required: true,
          isActive: true,
        },
      ],
      groups: [{ label: 'test-value', rank: 0 }],
      ungroupedRank: 1,
      name: 'test-value',
      description: 'test-value',
      variants: [{ id: 'test-value', durationMinutes: 43200, price: 0, isActive: true }],
      kind: 'classic',
      bufferMinutes: 1,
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
      isActive: true,
      anyStaffMember: true,
      staffIds: ['test-value'],
      assetIds: ['test-value'],
      advanceBookingMinutes: 1,
      locationIds: ['test-value'],
      displayOnBookingPage: true,
      travelMinutes: 1,
      travelBefore: true,
      travelAfter: true,
      promotions: [
        {
          id: 'test-value',
          name: 'test-value',
          target: 'service',
          variantId: 'test-value',
          addOnId: 'test-value',
          promotionalPrice: 0,
          daysOfWeek: [0],
          startDate: 'test-value',
          endDate: 'test-value',
          isActive: true,
        },
      ],
      durationMinutes: 43200,
      price: 0,
    } as never;
    const wire = receptionConfirmServiceUpdateRequestRequest.jsonOrThrow(value);
    const roundTripped = receptionConfirmServiceUpdateRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit isActive', () => {
    const value = {
      pricingMode: 'fixed',
      intakeQuestions: [
        {
          id: 'test-value',
          label: 'test-value',
          kind: 'text',
          options: ['test-value'],
          required: true,
          isActive: true,
        },
      ],
      groups: [{ label: 'test-value', rank: 0 }],
      ungroupedRank: 1,
      name: 'test-value',
      description: 'test-value',
      variants: [{ id: 'test-value', durationMinutes: 43200, price: 0, isActive: true }],
      kind: 'classic',
      bufferMinutes: 1,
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
      anyStaffMember: true,
      staffIds: ['test-value'],
      assetIds: ['test-value'],
      advanceBookingMinutes: 1,
      locationIds: ['test-value'],
      displayOnBookingPage: true,
      travelMinutes: 1,
      travelBefore: true,
      travelAfter: true,
      promotions: [
        {
          id: 'test-value',
          name: 'test-value',
          target: 'service',
          variantId: 'test-value',
          addOnId: 'test-value',
          promotionalPrice: 0,
          daysOfWeek: [0],
          startDate: 'test-value',
          endDate: 'test-value',
          isActive: true,
        },
      ],
      durationMinutes: 43200,
      price: 0,
    } as never;
    const wire = receptionConfirmServiceUpdateRequestRequest.jsonOrThrow(value);
    const roundTripped = receptionConfirmServiceUpdateRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit anyStaffMember', () => {
    const value = {
      pricingMode: 'fixed',
      intakeQuestions: [
        {
          id: 'test-value',
          label: 'test-value',
          kind: 'text',
          options: ['test-value'],
          required: true,
          isActive: true,
        },
      ],
      groups: [{ label: 'test-value', rank: 0 }],
      ungroupedRank: 1,
      name: 'test-value',
      description: 'test-value',
      variants: [{ id: 'test-value', durationMinutes: 43200, price: 0, isActive: true }],
      kind: 'classic',
      bufferMinutes: 1,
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
      staffIds: ['test-value'],
      assetIds: ['test-value'],
      advanceBookingMinutes: 1,
      locationIds: ['test-value'],
      displayOnBookingPage: true,
      travelMinutes: 1,
      travelBefore: true,
      travelAfter: true,
      promotions: [
        {
          id: 'test-value',
          name: 'test-value',
          target: 'service',
          variantId: 'test-value',
          addOnId: 'test-value',
          promotionalPrice: 0,
          daysOfWeek: [0],
          startDate: 'test-value',
          endDate: 'test-value',
          isActive: true,
        },
      ],
      durationMinutes: 43200,
      price: 0,
    } as never;
    const wire = receptionConfirmServiceUpdateRequestRequest.jsonOrThrow(value);
    const roundTripped = receptionConfirmServiceUpdateRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit staffIds', () => {
    const value = {
      pricingMode: 'fixed',
      intakeQuestions: [
        {
          id: 'test-value',
          label: 'test-value',
          kind: 'text',
          options: ['test-value'],
          required: true,
          isActive: true,
        },
      ],
      groups: [{ label: 'test-value', rank: 0 }],
      ungroupedRank: 1,
      name: 'test-value',
      description: 'test-value',
      variants: [{ id: 'test-value', durationMinutes: 43200, price: 0, isActive: true }],
      kind: 'classic',
      bufferMinutes: 1,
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
      assetIds: ['test-value'],
      advanceBookingMinutes: 1,
      locationIds: ['test-value'],
      displayOnBookingPage: true,
      travelMinutes: 1,
      travelBefore: true,
      travelAfter: true,
      promotions: [
        {
          id: 'test-value',
          name: 'test-value',
          target: 'service',
          variantId: 'test-value',
          addOnId: 'test-value',
          promotionalPrice: 0,
          daysOfWeek: [0],
          startDate: 'test-value',
          endDate: 'test-value',
          isActive: true,
        },
      ],
      durationMinutes: 43200,
      price: 0,
    } as never;
    const wire = receptionConfirmServiceUpdateRequestRequest.jsonOrThrow(value);
    const roundTripped = receptionConfirmServiceUpdateRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit assetIds', () => {
    const value = {
      pricingMode: 'fixed',
      intakeQuestions: [
        {
          id: 'test-value',
          label: 'test-value',
          kind: 'text',
          options: ['test-value'],
          required: true,
          isActive: true,
        },
      ],
      groups: [{ label: 'test-value', rank: 0 }],
      ungroupedRank: 1,
      name: 'test-value',
      description: 'test-value',
      variants: [{ id: 'test-value', durationMinutes: 43200, price: 0, isActive: true }],
      kind: 'classic',
      bufferMinutes: 1,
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
      advanceBookingMinutes: 1,
      locationIds: ['test-value'],
      displayOnBookingPage: true,
      travelMinutes: 1,
      travelBefore: true,
      travelAfter: true,
      promotions: [
        {
          id: 'test-value',
          name: 'test-value',
          target: 'service',
          variantId: 'test-value',
          addOnId: 'test-value',
          promotionalPrice: 0,
          daysOfWeek: [0],
          startDate: 'test-value',
          endDate: 'test-value',
          isActive: true,
        },
      ],
      durationMinutes: 43200,
      price: 0,
    } as never;
    const wire = receptionConfirmServiceUpdateRequestRequest.jsonOrThrow(value);
    const roundTripped = receptionConfirmServiceUpdateRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit advanceBookingMinutes', () => {
    const value = {
      pricingMode: 'fixed',
      intakeQuestions: [
        {
          id: 'test-value',
          label: 'test-value',
          kind: 'text',
          options: ['test-value'],
          required: true,
          isActive: true,
        },
      ],
      groups: [{ label: 'test-value', rank: 0 }],
      ungroupedRank: 1,
      name: 'test-value',
      description: 'test-value',
      variants: [{ id: 'test-value', durationMinutes: 43200, price: 0, isActive: true }],
      kind: 'classic',
      bufferMinutes: 1,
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
      locationIds: ['test-value'],
      displayOnBookingPage: true,
      travelMinutes: 1,
      travelBefore: true,
      travelAfter: true,
      promotions: [
        {
          id: 'test-value',
          name: 'test-value',
          target: 'service',
          variantId: 'test-value',
          addOnId: 'test-value',
          promotionalPrice: 0,
          daysOfWeek: [0],
          startDate: 'test-value',
          endDate: 'test-value',
          isActive: true,
        },
      ],
      durationMinutes: 43200,
      price: 0,
    } as never;
    const wire = receptionConfirmServiceUpdateRequestRequest.jsonOrThrow(value);
    const roundTripped = receptionConfirmServiceUpdateRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit locationIds', () => {
    const value = {
      pricingMode: 'fixed',
      intakeQuestions: [
        {
          id: 'test-value',
          label: 'test-value',
          kind: 'text',
          options: ['test-value'],
          required: true,
          isActive: true,
        },
      ],
      groups: [{ label: 'test-value', rank: 0 }],
      ungroupedRank: 1,
      name: 'test-value',
      description: 'test-value',
      variants: [{ id: 'test-value', durationMinutes: 43200, price: 0, isActive: true }],
      kind: 'classic',
      bufferMinutes: 1,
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
      advanceBookingMinutes: 1,
      displayOnBookingPage: true,
      travelMinutes: 1,
      travelBefore: true,
      travelAfter: true,
      promotions: [
        {
          id: 'test-value',
          name: 'test-value',
          target: 'service',
          variantId: 'test-value',
          addOnId: 'test-value',
          promotionalPrice: 0,
          daysOfWeek: [0],
          startDate: 'test-value',
          endDate: 'test-value',
          isActive: true,
        },
      ],
      durationMinutes: 43200,
      price: 0,
    } as never;
    const wire = receptionConfirmServiceUpdateRequestRequest.jsonOrThrow(value);
    const roundTripped = receptionConfirmServiceUpdateRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit displayOnBookingPage', () => {
    const value = {
      pricingMode: 'fixed',
      intakeQuestions: [
        {
          id: 'test-value',
          label: 'test-value',
          kind: 'text',
          options: ['test-value'],
          required: true,
          isActive: true,
        },
      ],
      groups: [{ label: 'test-value', rank: 0 }],
      ungroupedRank: 1,
      name: 'test-value',
      description: 'test-value',
      variants: [{ id: 'test-value', durationMinutes: 43200, price: 0, isActive: true }],
      kind: 'classic',
      bufferMinutes: 1,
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
      advanceBookingMinutes: 1,
      locationIds: ['test-value'],
      travelMinutes: 1,
      travelBefore: true,
      travelAfter: true,
      promotions: [
        {
          id: 'test-value',
          name: 'test-value',
          target: 'service',
          variantId: 'test-value',
          addOnId: 'test-value',
          promotionalPrice: 0,
          daysOfWeek: [0],
          startDate: 'test-value',
          endDate: 'test-value',
          isActive: true,
        },
      ],
      durationMinutes: 43200,
      price: 0,
    } as never;
    const wire = receptionConfirmServiceUpdateRequestRequest.jsonOrThrow(value);
    const roundTripped = receptionConfirmServiceUpdateRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit travelMinutes', () => {
    const value = {
      pricingMode: 'fixed',
      intakeQuestions: [
        {
          id: 'test-value',
          label: 'test-value',
          kind: 'text',
          options: ['test-value'],
          required: true,
          isActive: true,
        },
      ],
      groups: [{ label: 'test-value', rank: 0 }],
      ungroupedRank: 1,
      name: 'test-value',
      description: 'test-value',
      variants: [{ id: 'test-value', durationMinutes: 43200, price: 0, isActive: true }],
      kind: 'classic',
      bufferMinutes: 1,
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
      advanceBookingMinutes: 1,
      locationIds: ['test-value'],
      displayOnBookingPage: true,
      travelBefore: true,
      travelAfter: true,
      promotions: [
        {
          id: 'test-value',
          name: 'test-value',
          target: 'service',
          variantId: 'test-value',
          addOnId: 'test-value',
          promotionalPrice: 0,
          daysOfWeek: [0],
          startDate: 'test-value',
          endDate: 'test-value',
          isActive: true,
        },
      ],
      durationMinutes: 43200,
      price: 0,
    } as never;
    const wire = receptionConfirmServiceUpdateRequestRequest.jsonOrThrow(value);
    const roundTripped = receptionConfirmServiceUpdateRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit travelBefore', () => {
    const value = {
      pricingMode: 'fixed',
      intakeQuestions: [
        {
          id: 'test-value',
          label: 'test-value',
          kind: 'text',
          options: ['test-value'],
          required: true,
          isActive: true,
        },
      ],
      groups: [{ label: 'test-value', rank: 0 }],
      ungroupedRank: 1,
      name: 'test-value',
      description: 'test-value',
      variants: [{ id: 'test-value', durationMinutes: 43200, price: 0, isActive: true }],
      kind: 'classic',
      bufferMinutes: 1,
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
      advanceBookingMinutes: 1,
      locationIds: ['test-value'],
      displayOnBookingPage: true,
      travelMinutes: 1,
      travelAfter: true,
      promotions: [
        {
          id: 'test-value',
          name: 'test-value',
          target: 'service',
          variantId: 'test-value',
          addOnId: 'test-value',
          promotionalPrice: 0,
          daysOfWeek: [0],
          startDate: 'test-value',
          endDate: 'test-value',
          isActive: true,
        },
      ],
      durationMinutes: 43200,
      price: 0,
    } as never;
    const wire = receptionConfirmServiceUpdateRequestRequest.jsonOrThrow(value);
    const roundTripped = receptionConfirmServiceUpdateRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit travelAfter', () => {
    const value = {
      pricingMode: 'fixed',
      intakeQuestions: [
        {
          id: 'test-value',
          label: 'test-value',
          kind: 'text',
          options: ['test-value'],
          required: true,
          isActive: true,
        },
      ],
      groups: [{ label: 'test-value', rank: 0 }],
      ungroupedRank: 1,
      name: 'test-value',
      description: 'test-value',
      variants: [{ id: 'test-value', durationMinutes: 43200, price: 0, isActive: true }],
      kind: 'classic',
      bufferMinutes: 1,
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
      advanceBookingMinutes: 1,
      locationIds: ['test-value'],
      displayOnBookingPage: true,
      travelMinutes: 1,
      travelBefore: true,
      promotions: [
        {
          id: 'test-value',
          name: 'test-value',
          target: 'service',
          variantId: 'test-value',
          addOnId: 'test-value',
          promotionalPrice: 0,
          daysOfWeek: [0],
          startDate: 'test-value',
          endDate: 'test-value',
          isActive: true,
        },
      ],
      durationMinutes: 43200,
      price: 0,
    } as never;
    const wire = receptionConfirmServiceUpdateRequestRequest.jsonOrThrow(value);
    const roundTripped = receptionConfirmServiceUpdateRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit promotions', () => {
    const value = {
      pricingMode: 'fixed',
      intakeQuestions: [
        {
          id: 'test-value',
          label: 'test-value',
          kind: 'text',
          options: ['test-value'],
          required: true,
          isActive: true,
        },
      ],
      groups: [{ label: 'test-value', rank: 0 }],
      ungroupedRank: 1,
      name: 'test-value',
      description: 'test-value',
      variants: [{ id: 'test-value', durationMinutes: 43200, price: 0, isActive: true }],
      kind: 'classic',
      bufferMinutes: 1,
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
      advanceBookingMinutes: 1,
      locationIds: ['test-value'],
      displayOnBookingPage: true,
      travelMinutes: 1,
      travelBefore: true,
      travelAfter: true,
      durationMinutes: 43200,
      price: 0,
    } as never;
    const wire = receptionConfirmServiceUpdateRequestRequest.jsonOrThrow(value);
    const roundTripped = receptionConfirmServiceUpdateRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
