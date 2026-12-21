import { describe, it, expect } from '@jest/globals';
import {
  detectedEntity,
  detectedEntityRequest,
  detectedEntityResponse,
} from '../../../../src/api/types/DetectedEntity';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('DetectedEntity', () => {
  it('round-trips fully populated', () => {
    const value = {
      text: 'test-value',
      entityType: 'test-value',
      startChar: 1,
      endChar: 1,
    } as never;
    const wire = detectedEntityRequest.jsonOrThrow(value);
    const roundTripped = detectedEntityResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string text', () => {
    const value = { text: 42, entityType: 'test-value', startChar: 1, endChar: 1 } as unknown;
    expect(() => detectedEntityRequest.jsonOrThrow(value)).toThrow();
  });
});
