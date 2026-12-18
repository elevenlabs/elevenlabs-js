import { describe, it, expect } from '@jest/globals';
import {
  updateStateToolConfigInput,
  updateStateToolConfigInputRequest,
  updateStateToolConfigInputResponse,
} from '../../../../src/api/types/UpdateStateToolConfigInput';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('UpdateStateToolConfigInput', () => {
  it('round-trips fully populated', () => {
    const value = {
      updates: [
        {
          type: 'dynamic_variable',
          variableName: 'test-value',
          expression: { value: 'test-value', type: 'string_literal' },
          required: true,
        },
      ],
    } as never;
    const wire = updateStateToolConfigInputRequest.jsonOrThrow(value);
    const roundTripped = updateStateToolConfigInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
