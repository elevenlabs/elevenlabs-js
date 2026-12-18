import { describe, it, expect } from '@jest/globals';
import {
  workflowSayNodeModelInputMessage,
  workflowSayNodeModelInputMessageRequest,
  workflowSayNodeModelInputMessageResponse,
} from '../../../../src/api/types/WorkflowSayNodeModelInputMessage';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('WorkflowSayNodeModelInputMessage', () => {
  it('accepts branch: SayNodeLiteralMessageInput', () => {
    const value = {
      text: 'test-value',
      textTranslations: { key: { value: 'test-value' } },
      type: 'literal',
    } as never;
    expect(() =>
      workflowSayNodeModelInputMessageResponse.parseOrThrow(
        workflowSayNodeModelInputMessageRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: SayNodePromptMessageInput', () => {
    const value = { prompt: 'test-value', type: 'prompt' } as never;
    expect(() =>
      workflowSayNodeModelInputMessageResponse.parseOrThrow(
        workflowSayNodeModelInputMessageRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
});
