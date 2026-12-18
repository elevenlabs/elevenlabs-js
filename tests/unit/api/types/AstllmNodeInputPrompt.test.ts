import { describe, it, expect } from '@jest/globals';
import {
  astllmNodeInputPrompt,
  astllmNodeInputPromptRequest,
  astllmNodeInputPromptResponse,
} from '../../../../src/api/types/AstllmNodeInputPrompt';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('AstllmNodeInputPrompt', () => {
  it('round-trips fully populated', () => {
    const value = { type: 'llm', prompt: 'test-value' } as never;
    const wire = astllmNodeInputPromptRequest.jsonOrThrow(value);
    const roundTripped = astllmNodeInputPromptResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit type', () => {
    const value = { prompt: 'test-value' } as never;
    const wire = astllmNodeInputPromptRequest.jsonOrThrow(value);
    const roundTripped = astllmNodeInputPromptResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string prompt', () => {
    const value = { type: 'llm', prompt: 42 } as unknown;
    expect(() => astllmNodeInputPromptRequest.jsonOrThrow(value)).toThrow();
  });
});
