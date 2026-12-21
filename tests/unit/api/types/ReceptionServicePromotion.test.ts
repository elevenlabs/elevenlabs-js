import { describe, it, expect } from '@jest/globals';
import {
  receptionServicePromotion,
  receptionServicePromotionRequest,
  receptionServicePromotionResponse,
} from '../../../../src/api/types/ReceptionServicePromotion';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ReceptionServicePromotion', () => {
  it('round-trips fully populated', () => {
    const value = {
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
    } as never;
    const wire = receptionServicePromotionRequest.jsonOrThrow(value);
    const roundTripped = receptionServicePromotionResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit id', () => {
    const value = {
      name: 'test-value',
      target: 'service',
      variantId: 'test-value',
      addOnId: 'test-value',
      promotionalPrice: 0,
      daysOfWeek: [0],
      startDate: 'test-value',
      endDate: 'test-value',
      isActive: true,
    } as never;
    const wire = receptionServicePromotionRequest.jsonOrThrow(value);
    const roundTripped = receptionServicePromotionResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit target', () => {
    const value = {
      id: 'test-value',
      name: 'test-value',
      variantId: 'test-value',
      addOnId: 'test-value',
      promotionalPrice: 0,
      daysOfWeek: [0],
      startDate: 'test-value',
      endDate: 'test-value',
      isActive: true,
    } as never;
    const wire = receptionServicePromotionRequest.jsonOrThrow(value);
    const roundTripped = receptionServicePromotionResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit variantId', () => {
    const value = {
      id: 'test-value',
      name: 'test-value',
      target: 'service',
      addOnId: 'test-value',
      promotionalPrice: 0,
      daysOfWeek: [0],
      startDate: 'test-value',
      endDate: 'test-value',
      isActive: true,
    } as never;
    const wire = receptionServicePromotionRequest.jsonOrThrow(value);
    const roundTripped = receptionServicePromotionResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit addOnId', () => {
    const value = {
      id: 'test-value',
      name: 'test-value',
      target: 'service',
      variantId: 'test-value',
      promotionalPrice: 0,
      daysOfWeek: [0],
      startDate: 'test-value',
      endDate: 'test-value',
      isActive: true,
    } as never;
    const wire = receptionServicePromotionRequest.jsonOrThrow(value);
    const roundTripped = receptionServicePromotionResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit daysOfWeek', () => {
    const value = {
      id: 'test-value',
      name: 'test-value',
      target: 'service',
      variantId: 'test-value',
      addOnId: 'test-value',
      promotionalPrice: 0,
      startDate: 'test-value',
      endDate: 'test-value',
      isActive: true,
    } as never;
    const wire = receptionServicePromotionRequest.jsonOrThrow(value);
    const roundTripped = receptionServicePromotionResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit isActive', () => {
    const value = {
      id: 'test-value',
      name: 'test-value',
      target: 'service',
      variantId: 'test-value',
      addOnId: 'test-value',
      promotionalPrice: 0,
      daysOfWeek: [0],
      startDate: 'test-value',
      endDate: 'test-value',
    } as never;
    const wire = receptionServicePromotionRequest.jsonOrThrow(value);
    const roundTripped = receptionServicePromotionResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string name', () => {
    const value = {
      id: 'test-value',
      name: 42,
      target: 'service',
      variantId: 'test-value',
      addOnId: 'test-value',
      promotionalPrice: 0,
      daysOfWeek: [0],
      startDate: 'test-value',
      endDate: 'test-value',
      isActive: true,
    } as unknown;
    expect(() => receptionServicePromotionRequest.jsonOrThrow(value)).toThrow();
  });
});
