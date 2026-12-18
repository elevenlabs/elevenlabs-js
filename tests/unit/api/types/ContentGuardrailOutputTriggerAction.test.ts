import { describe, it, expect } from '@jest/globals';
import {
  contentGuardrailOutputTriggerAction,
  contentGuardrailOutputTriggerActionRequest,
  contentGuardrailOutputTriggerActionResponse,
} from '../../../../src/api/types/ContentGuardrailOutputTriggerAction';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ContentGuardrailOutputTriggerAction', () => {
  it('accepts branch: EndCallTriggerAction', () => {
    const value = { type: 'end_call' } as never;
    expect(() =>
      contentGuardrailOutputTriggerActionResponse.parseOrThrow(
        contentGuardrailOutputTriggerActionRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: RetryTriggerAction', () => {
    const value = { feedback: 'test-value', type: 'retry' } as never;
    expect(() =>
      contentGuardrailOutputTriggerActionResponse.parseOrThrow(
        contentGuardrailOutputTriggerActionRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
});
