import { describe, it, expect } from '@jest/globals';
import {
  receptionAddOn,
  receptionAddOnRequest,
  receptionAddOnResponse,
} from '../../../../src/api/types/ReceptionAddOn';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ReceptionAddOn', () => {
  it('round-trips fully populated', () => {
    const value = {
      id: 'test-value',
      name: 'test-value',
      description: 'test-value',
      addDurationMinutes: 0,
      addPrice: 0,
    } as never;
    const wire = receptionAddOnRequest.jsonOrThrow(value);
    const roundTripped = receptionAddOnResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit id', () => {
    const value = {
      name: 'test-value',
      description: 'test-value',
      addDurationMinutes: 0,
      addPrice: 0,
    } as never;
    const wire = receptionAddOnRequest.jsonOrThrow(value);
    const roundTripped = receptionAddOnResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit description', () => {
    const value = {
      id: 'test-value',
      name: 'test-value',
      addDurationMinutes: 0,
      addPrice: 0,
    } as never;
    const wire = receptionAddOnRequest.jsonOrThrow(value);
    const roundTripped = receptionAddOnResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit addDurationMinutes', () => {
    const value = {
      id: 'test-value',
      name: 'test-value',
      description: 'test-value',
      addPrice: 0,
    } as never;
    const wire = receptionAddOnRequest.jsonOrThrow(value);
    const roundTripped = receptionAddOnResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit addPrice', () => {
    const value = {
      id: 'test-value',
      name: 'test-value',
      description: 'test-value',
      addDurationMinutes: 0,
    } as never;
    const wire = receptionAddOnRequest.jsonOrThrow(value);
    const roundTripped = receptionAddOnResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string name', () => {
    const value = {
      id: 'test-value',
      name: 42,
      description: 'test-value',
      addDurationMinutes: 0,
      addPrice: 0,
    } as unknown;
    expect(() => receptionAddOnRequest.jsonOrThrow(value)).toThrow();
  });
});
