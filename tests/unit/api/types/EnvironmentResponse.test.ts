import { describe, it, expect } from '@jest/globals';
import {
  environmentResponse,
  environmentResponseRequest,
  environmentResponseResponse,
} from '../../../../src/api/types/EnvironmentResponse';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('EnvironmentResponse', () => {
  it('round-trips fully populated', () => {
    const value = {
      name: 'test-value',
      updatedAtUnixSecs: 1,
      createdByUserId: 'test-value',
    } as never;
    const wire = environmentResponseRequest.jsonOrThrow(value);
    const roundTripped = environmentResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit updatedAtUnixSecs', () => {
    const value = { name: 'test-value', createdByUserId: 'test-value' } as never;
    const wire = environmentResponseRequest.jsonOrThrow(value);
    const roundTripped = environmentResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit createdByUserId', () => {
    const value = { name: 'test-value', updatedAtUnixSecs: 1 } as never;
    const wire = environmentResponseRequest.jsonOrThrow(value);
    const roundTripped = environmentResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string name', () => {
    const value = { name: 42, updatedAtUnixSecs: 1, createdByUserId: 'test-value' } as unknown;
    expect(() => environmentResponseRequest.jsonOrThrow(value)).toThrow();
  });
});
