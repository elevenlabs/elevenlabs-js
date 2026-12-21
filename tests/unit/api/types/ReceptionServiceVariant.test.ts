import { describe, it, expect } from '@jest/globals';
import {
  receptionServiceVariant,
  receptionServiceVariantRequest,
  receptionServiceVariantResponse,
} from '../../../../src/api/types/ReceptionServiceVariant';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ReceptionServiceVariant', () => {
  it('round-trips fully populated', () => {
    const value = { id: 'test-value', durationMinutes: 43200, price: 0, isActive: true } as never;
    const wire = receptionServiceVariantRequest.jsonOrThrow(value);
    const roundTripped = receptionServiceVariantResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit id', () => {
    const value = { durationMinutes: 43200, price: 0, isActive: true } as never;
    const wire = receptionServiceVariantRequest.jsonOrThrow(value);
    const roundTripped = receptionServiceVariantResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit price', () => {
    const value = { id: 'test-value', durationMinutes: 43200, isActive: true } as never;
    const wire = receptionServiceVariantRequest.jsonOrThrow(value);
    const roundTripped = receptionServiceVariantResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit isActive', () => {
    const value = { id: 'test-value', durationMinutes: 43200, price: 0 } as never;
    const wire = receptionServiceVariantRequest.jsonOrThrow(value);
    const roundTripped = receptionServiceVariantResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-numeric durationMinutes', () => {
    const value = {
      id: 'test-value',
      durationMinutes: 'not-a-number',
      price: 0,
      isActive: true,
    } as unknown;
    expect(() => receptionServiceVariantRequest.jsonOrThrow(value)).toThrow();
  });
});
