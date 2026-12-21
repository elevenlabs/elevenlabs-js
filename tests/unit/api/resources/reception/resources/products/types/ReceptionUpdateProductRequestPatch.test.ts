import { describe, it, expect } from '@jest/globals';
import {
  receptionUpdateProductRequestPatch,
  receptionUpdateProductRequestPatchRequest,
  receptionUpdateProductRequestPatchResponse,
} from '../../../../../../../../src/api/resources/reception/resources/products/types/ReceptionUpdateProductRequestPatch';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ReceptionUpdateProductRequestPatch', () => {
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
      price: 0,
      isActive: true,
      orderable: true,
      allowedFulfillmentTypes: ['pickup'],
      locationIds: ['test-value'],
      trackQuantity: true,
    } as never;
    const wire = receptionUpdateProductRequestPatchRequest.jsonOrThrow(value);
    const roundTripped = receptionUpdateProductRequestPatchResponse.parseOrThrow(wire);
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
      price: 0,
      isActive: true,
      orderable: true,
      allowedFulfillmentTypes: ['pickup'],
      locationIds: ['test-value'],
      trackQuantity: true,
    } as never;
    const wire = receptionUpdateProductRequestPatchRequest.jsonOrThrow(value);
    const roundTripped = receptionUpdateProductRequestPatchResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit intakeQuestions', () => {
    const value = {
      pricingMode: 'fixed',
      groups: [{ label: 'test-value', rank: 0 }],
      ungroupedRank: 1,
      name: 'test-value',
      description: 'test-value',
      price: 0,
      isActive: true,
      orderable: true,
      allowedFulfillmentTypes: ['pickup'],
      locationIds: ['test-value'],
      trackQuantity: true,
    } as never;
    const wire = receptionUpdateProductRequestPatchRequest.jsonOrThrow(value);
    const roundTripped = receptionUpdateProductRequestPatchResponse.parseOrThrow(wire);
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
      price: 0,
      isActive: true,
      orderable: true,
      allowedFulfillmentTypes: ['pickup'],
      locationIds: ['test-value'],
      trackQuantity: true,
    } as never;
    const wire = receptionUpdateProductRequestPatchRequest.jsonOrThrow(value);
    const roundTripped = receptionUpdateProductRequestPatchResponse.parseOrThrow(wire);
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
      price: 0,
      isActive: true,
      orderable: true,
      allowedFulfillmentTypes: ['pickup'],
      locationIds: ['test-value'],
      trackQuantity: true,
    } as never;
    const wire = receptionUpdateProductRequestPatchRequest.jsonOrThrow(value);
    const roundTripped = receptionUpdateProductRequestPatchResponse.parseOrThrow(wire);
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
      price: 0,
      isActive: true,
      orderable: true,
      allowedFulfillmentTypes: ['pickup'],
      locationIds: ['test-value'],
      trackQuantity: true,
    } as never;
    const wire = receptionUpdateProductRequestPatchRequest.jsonOrThrow(value);
    const roundTripped = receptionUpdateProductRequestPatchResponse.parseOrThrow(wire);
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
      price: 0,
      isActive: true,
      orderable: true,
      allowedFulfillmentTypes: ['pickup'],
      locationIds: ['test-value'],
      trackQuantity: true,
    } as never;
    const wire = receptionUpdateProductRequestPatchRequest.jsonOrThrow(value);
    const roundTripped = receptionUpdateProductRequestPatchResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit price', () => {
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
      isActive: true,
      orderable: true,
      allowedFulfillmentTypes: ['pickup'],
      locationIds: ['test-value'],
      trackQuantity: true,
    } as never;
    const wire = receptionUpdateProductRequestPatchRequest.jsonOrThrow(value);
    const roundTripped = receptionUpdateProductRequestPatchResponse.parseOrThrow(wire);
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
      price: 0,
      orderable: true,
      allowedFulfillmentTypes: ['pickup'],
      locationIds: ['test-value'],
      trackQuantity: true,
    } as never;
    const wire = receptionUpdateProductRequestPatchRequest.jsonOrThrow(value);
    const roundTripped = receptionUpdateProductRequestPatchResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit orderable', () => {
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
      price: 0,
      isActive: true,
      allowedFulfillmentTypes: ['pickup'],
      locationIds: ['test-value'],
      trackQuantity: true,
    } as never;
    const wire = receptionUpdateProductRequestPatchRequest.jsonOrThrow(value);
    const roundTripped = receptionUpdateProductRequestPatchResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit allowedFulfillmentTypes', () => {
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
      price: 0,
      isActive: true,
      orderable: true,
      locationIds: ['test-value'],
      trackQuantity: true,
    } as never;
    const wire = receptionUpdateProductRequestPatchRequest.jsonOrThrow(value);
    const roundTripped = receptionUpdateProductRequestPatchResponse.parseOrThrow(wire);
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
      price: 0,
      isActive: true,
      orderable: true,
      allowedFulfillmentTypes: ['pickup'],
      trackQuantity: true,
    } as never;
    const wire = receptionUpdateProductRequestPatchRequest.jsonOrThrow(value);
    const roundTripped = receptionUpdateProductRequestPatchResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit trackQuantity', () => {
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
      price: 0,
      isActive: true,
      orderable: true,
      allowedFulfillmentTypes: ['pickup'],
      locationIds: ['test-value'],
    } as never;
    const wire = receptionUpdateProductRequestPatchRequest.jsonOrThrow(value);
    const roundTripped = receptionUpdateProductRequestPatchResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
