import { describe, it, expect } from '@jest/globals';
import {
  astConditionalOperatorNodeInput,
  astConditionalOperatorNodeInputRequest,
  astConditionalOperatorNodeInputResponse,
} from '../../../../src/api/types/AstConditionalOperatorNodeInput';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('AstConditionalOperatorNodeInput', () => {
  it('round-trips fully populated', () => {
    const value = {
      condition: { value: 'test-value', type: 'string_literal' },
      trueExpression: { value: 'test-value', type: 'string_literal' },
      falseExpression: { value: 'test-value', type: 'string_literal' },
    } as never;
    const wire = astConditionalOperatorNodeInputRequest.jsonOrThrow(value);
    const roundTripped = astConditionalOperatorNodeInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
