import { describe, it, expect } from '@jest/globals';
import {
  astConditionalOperatorNodeOutput,
  astConditionalOperatorNodeOutputRequest,
  astConditionalOperatorNodeOutputResponse,
} from '../../../../src/api/types/AstConditionalOperatorNodeOutput';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('AstConditionalOperatorNodeOutput', () => {
  it('round-trips fully populated', () => {
    const value = {
      condition: { type: 'string_literal', value: 'test-value' },
      trueExpression: { type: 'string_literal', value: 'test-value' },
      falseExpression: { type: 'string_literal', value: 'test-value' },
    } as never;
    const wire = astConditionalOperatorNodeOutputRequest.jsonOrThrow(value);
    const roundTripped = astConditionalOperatorNodeOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
