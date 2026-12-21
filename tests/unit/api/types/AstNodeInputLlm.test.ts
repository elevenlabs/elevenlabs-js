import { describe, it, expect } from '@jest/globals';
import {
  astNodeInputLlm,
  astNodeInputLlmRequest,
  astNodeInputLlmResponse,
} from '../../../../src/api/types/AstNodeInputLlm';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('AstNodeInputLlm', () => {
  it('round-trips fully populated', () => {
    const value = {
      valueSchema: { type: 'boolean', description: 'test-value', enum: ['test-value'] },
      prompt: 'test-value',
    } as never;
    const wire = astNodeInputLlmRequest.jsonOrThrow(value);
    const roundTripped = astNodeInputLlmResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit valueSchema', () => {
    const value = { prompt: 'test-value' } as never;
    const wire = astNodeInputLlmRequest.jsonOrThrow(value);
    const roundTripped = astNodeInputLlmResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit prompt', () => {
    const value = {
      valueSchema: { type: 'boolean', description: 'test-value', enum: ['test-value'] },
    } as never;
    const wire = astNodeInputLlmRequest.jsonOrThrow(value);
    const roundTripped = astNodeInputLlmResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
