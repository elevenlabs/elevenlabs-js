import { describe, it, expect } from '@jest/globals';
import {
  watermarkDetails,
  watermarkDetailsRequest,
  watermarkDetailsResponse,
} from '../../../../src/api/types/WatermarkDetails';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('WatermarkDetails', () => {
  it('round-trips fully populated', () => {
    const value = {
      product: 'test-value',
      model: 'test-value',
      generatedAt: 'test-value',
      uniqueId: 'test-value',
    } as never;
    const wire = watermarkDetailsRequest.jsonOrThrow(value);
    const roundTripped = watermarkDetailsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit product', () => {
    const value = {
      model: 'test-value',
      generatedAt: 'test-value',
      uniqueId: 'test-value',
    } as never;
    const wire = watermarkDetailsRequest.jsonOrThrow(value);
    const roundTripped = watermarkDetailsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit model', () => {
    const value = {
      product: 'test-value',
      generatedAt: 'test-value',
      uniqueId: 'test-value',
    } as never;
    const wire = watermarkDetailsRequest.jsonOrThrow(value);
    const roundTripped = watermarkDetailsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit generatedAt', () => {
    const value = { product: 'test-value', model: 'test-value', uniqueId: 'test-value' } as never;
    const wire = watermarkDetailsRequest.jsonOrThrow(value);
    const roundTripped = watermarkDetailsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit uniqueId', () => {
    const value = {
      product: 'test-value',
      model: 'test-value',
      generatedAt: 'test-value',
    } as never;
    const wire = watermarkDetailsRequest.jsonOrThrow(value);
    const roundTripped = watermarkDetailsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
