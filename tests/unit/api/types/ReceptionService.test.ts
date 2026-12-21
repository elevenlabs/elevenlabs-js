import { describe, it, expect } from '@jest/globals';
import {
  receptionService,
  receptionServiceRequest,
  receptionServiceResponse,
} from '../../../../src/api/types/ReceptionService';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ReceptionService', () => {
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
      id: 'test-value',
      createdAtUnix: 1,
      updatedAtUnix: 1,
      durationMinutes: 1,
      price: 1,
    } as never;
    const wire = receptionServiceRequest.jsonOrThrow(value);
    const roundTripped = receptionServiceResponse.parseOrThrow(wire);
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
      id: 'test-value',
      createdAtUnix: 1,
      updatedAtUnix: 1,
      durationMinutes: 1,
      price: 1,
    } as never;
    const wire = receptionServiceRequest.jsonOrThrow(value);
    const roundTripped = receptionServiceResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit intakeQuestions', () => {
    const value = {
      pricingMode: 'fixed',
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
      id: 'test-value',
      createdAtUnix: 1,
      updatedAtUnix: 1,
      durationMinutes: 1,
      price: 1,
    } as never;
    const wire = receptionServiceRequest.jsonOrThrow(value);
    const roundTripped = receptionServiceResponse.parseOrThrow(wire);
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
      id: 'test-value',
      createdAtUnix: 1,
      updatedAtUnix: 1,
      durationMinutes: 1,
      price: 1,
    } as never;
    const wire = receptionServiceRequest.jsonOrThrow(value);
    const roundTripped = receptionServiceResponse.parseOrThrow(wire);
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
      id: 'test-value',
      createdAtUnix: 1,
      updatedAtUnix: 1,
      durationMinutes: 1,
      price: 1,
    } as never;
    const wire = receptionServiceRequest.jsonOrThrow(value);
    const roundTripped = receptionServiceResponse.parseOrThrow(wire);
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
      ungroupedRank: 0,
      name: 'test-value',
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
      id: 'test-value',
      createdAtUnix: 1,
      updatedAtUnix: 1,
      durationMinutes: 1,
      price: 1,
    } as never;
    const wire = receptionServiceRequest.jsonOrThrow(value);
    const roundTripped = receptionServiceResponse.parseOrThrow(wire);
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
      ungroupedRank: 0,
      name: 'test-value',
      description: 'test-value',
      variants: [{ id: 'test-value', durationMinutes: 43200, price: 0, isActive: true }],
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
      id: 'test-value',
      createdAtUnix: 1,
      updatedAtUnix: 1,
      durationMinutes: 1,
      price: 1,
    } as never;
    const wire = receptionServiceRequest.jsonOrThrow(value);
    const roundTripped = receptionServiceResponse.parseOrThrow(wire);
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
      ungroupedRank: 0,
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
      id: 'test-value',
      createdAtUnix: 1,
      updatedAtUnix: 1,
      durationMinutes: 1,
      price: 1,
    } as never;
    const wire = receptionServiceRequest.jsonOrThrow(value);
    const roundTripped = receptionServiceResponse.parseOrThrow(wire);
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
      ungroupedRank: 0,
      name: 'test-value',
      description: 'test-value',
      variants: [{ id: 'test-value', durationMinutes: 43200, price: 0, isActive: true }],
      kind: 'classic',
      bufferMinutes: 0,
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
      id: 'test-value',
      createdAtUnix: 1,
      updatedAtUnix: 1,
      durationMinutes: 1,
      price: 1,
    } as never;
    const wire = receptionServiceRequest.jsonOrThrow(value);
    const roundTripped = receptionServiceResponse.parseOrThrow(wire);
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
      ungroupedRank: 0,
      name: 'test-value',
      description: 'test-value',
      variants: [{ id: 'test-value', durationMinutes: 43200, price: 0, isActive: true }],
      kind: 'classic',
      bufferMinutes: 0,
      serviceLocation: 'business',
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
      id: 'test-value',
      createdAtUnix: 1,
      updatedAtUnix: 1,
      durationMinutes: 1,
      price: 1,
    } as never;
    const wire = receptionServiceRequest.jsonOrThrow(value);
    const roundTripped = receptionServiceResponse.parseOrThrow(wire);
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
      id: 'test-value',
      createdAtUnix: 1,
      updatedAtUnix: 1,
      durationMinutes: 1,
      price: 1,
    } as never;
    const wire = receptionServiceRequest.jsonOrThrow(value);
    const roundTripped = receptionServiceResponse.parseOrThrow(wire);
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
      id: 'test-value',
      createdAtUnix: 1,
      updatedAtUnix: 1,
      durationMinutes: 1,
      price: 1,
    } as never;
    const wire = receptionServiceRequest.jsonOrThrow(value);
    const roundTripped = receptionServiceResponse.parseOrThrow(wire);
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
      id: 'test-value',
      createdAtUnix: 1,
      updatedAtUnix: 1,
      durationMinutes: 1,
      price: 1,
    } as never;
    const wire = receptionServiceRequest.jsonOrThrow(value);
    const roundTripped = receptionServiceResponse.parseOrThrow(wire);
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
      id: 'test-value',
      createdAtUnix: 1,
      updatedAtUnix: 1,
      durationMinutes: 1,
      price: 1,
    } as never;
    const wire = receptionServiceRequest.jsonOrThrow(value);
    const roundTripped = receptionServiceResponse.parseOrThrow(wire);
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
      id: 'test-value',
      createdAtUnix: 1,
      updatedAtUnix: 1,
      durationMinutes: 1,
      price: 1,
    } as never;
    const wire = receptionServiceRequest.jsonOrThrow(value);
    const roundTripped = receptionServiceResponse.parseOrThrow(wire);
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
      id: 'test-value',
      createdAtUnix: 1,
      updatedAtUnix: 1,
      durationMinutes: 1,
      price: 1,
    } as never;
    const wire = receptionServiceRequest.jsonOrThrow(value);
    const roundTripped = receptionServiceResponse.parseOrThrow(wire);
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
      locationIds: ['test-value'],
      displayOnBookingPage: true,
      travelMinutes: 0,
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
      id: 'test-value',
      createdAtUnix: 1,
      updatedAtUnix: 1,
      durationMinutes: 1,
      price: 1,
    } as never;
    const wire = receptionServiceRequest.jsonOrThrow(value);
    const roundTripped = receptionServiceResponse.parseOrThrow(wire);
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
      displayOnBookingPage: true,
      travelMinutes: 0,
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
      id: 'test-value',
      createdAtUnix: 1,
      updatedAtUnix: 1,
      durationMinutes: 1,
      price: 1,
    } as never;
    const wire = receptionServiceRequest.jsonOrThrow(value);
    const roundTripped = receptionServiceResponse.parseOrThrow(wire);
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
      travelMinutes: 0,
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
      id: 'test-value',
      createdAtUnix: 1,
      updatedAtUnix: 1,
      durationMinutes: 1,
      price: 1,
    } as never;
    const wire = receptionServiceRequest.jsonOrThrow(value);
    const roundTripped = receptionServiceResponse.parseOrThrow(wire);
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
      id: 'test-value',
      createdAtUnix: 1,
      updatedAtUnix: 1,
      durationMinutes: 1,
      price: 1,
    } as never;
    const wire = receptionServiceRequest.jsonOrThrow(value);
    const roundTripped = receptionServiceResponse.parseOrThrow(wire);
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
      id: 'test-value',
      createdAtUnix: 1,
      updatedAtUnix: 1,
      durationMinutes: 1,
      price: 1,
    } as never;
    const wire = receptionServiceRequest.jsonOrThrow(value);
    const roundTripped = receptionServiceResponse.parseOrThrow(wire);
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
      id: 'test-value',
      createdAtUnix: 1,
      updatedAtUnix: 1,
      durationMinutes: 1,
      price: 1,
    } as never;
    const wire = receptionServiceRequest.jsonOrThrow(value);
    const roundTripped = receptionServiceResponse.parseOrThrow(wire);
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
      id: 'test-value',
      createdAtUnix: 1,
      updatedAtUnix: 1,
      durationMinutes: 1,
      price: 1,
    } as never;
    const wire = receptionServiceRequest.jsonOrThrow(value);
    const roundTripped = receptionServiceResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit createdAtUnix', () => {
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
      id: 'test-value',
      updatedAtUnix: 1,
      durationMinutes: 1,
      price: 1,
    } as never;
    const wire = receptionServiceRequest.jsonOrThrow(value);
    const roundTripped = receptionServiceResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit updatedAtUnix', () => {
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
      id: 'test-value',
      createdAtUnix: 1,
      durationMinutes: 1,
      price: 1,
    } as never;
    const wire = receptionServiceRequest.jsonOrThrow(value);
    const roundTripped = receptionServiceResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string name', () => {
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
      ungroupedRank: 0,
      name: 42,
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
      id: 'test-value',
      createdAtUnix: 1,
      updatedAtUnix: 1,
      durationMinutes: 1,
      price: 1,
    } as unknown;
    expect(() => receptionServiceRequest.jsonOrThrow(value)).toThrow();
  });
});
