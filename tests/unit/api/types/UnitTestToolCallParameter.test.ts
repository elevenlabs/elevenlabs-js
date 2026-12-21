import { describe, it, expect } from '@jest/globals';
import {
  unitTestToolCallParameter,
  unitTestToolCallParameterRequest,
  unitTestToolCallParameterResponse,
} from '../../../../src/api/types/UnitTestToolCallParameter';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('UnitTestToolCallParameter', () => {
  it('round-trips fully populated', () => {
    const value = { eval: { type: 'llm', description: 'test-value' }, path: 'test-value' } as never;
    const wire = unitTestToolCallParameterRequest.jsonOrThrow(value);
    const roundTripped = unitTestToolCallParameterResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string path', () => {
    const value = { eval: { type: 'llm', description: 'test-value' }, path: 42 } as unknown;
    expect(() => unitTestToolCallParameterRequest.jsonOrThrow(value)).toThrow();
  });
});
