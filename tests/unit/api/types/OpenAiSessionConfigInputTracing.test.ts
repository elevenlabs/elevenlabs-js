import { describe, it, expect } from '@jest/globals';
import {
  openAiSessionConfigInputTracing,
  openAiSessionConfigInputTracingRequest,
  openAiSessionConfigInputTracingResponse,
} from '../../../../src/api/types/OpenAiSessionConfigInputTracing';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('OpenAiSessionConfigInputTracing', () => {
  it('accepts branch: OpenAiSessionConfigInputTracing1', () => {
    const value = 'auto' as never;
    expect(() =>
      openAiSessionConfigInputTracingResponse.parseOrThrow(
        openAiSessionConfigInputTracingRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: OpenAiTracingConfiguration', () => {
    const value = {
      groupId: 'test-value',
      workflowName: 'test-value',
      metadata: { key: {} },
    } as never;
    expect(() =>
      openAiSessionConfigInputTracingResponse.parseOrThrow(
        openAiSessionConfigInputTracingRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
});
