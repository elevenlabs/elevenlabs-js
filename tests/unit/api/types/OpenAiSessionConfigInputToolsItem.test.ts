import { describe, it, expect } from '@jest/globals';
import {
  openAiSessionConfigInputToolsItem,
  openAiSessionConfigInputToolsItemRequest,
  openAiSessionConfigInputToolsItemResponse,
} from '../../../../src/api/types/OpenAiSessionConfigInputToolsItem';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('OpenAiSessionConfigInputToolsItem', () => {
  it('accepts branch: OpenAiFunctionTool', () => {
    const value = {
      name: 'test-value',
      description: 'test-value',
      parameters: { key: {} },
      responseTimeoutSecs: 1,
      type: 'function',
    } as never;
    expect(() =>
      openAiSessionConfigInputToolsItemResponse.parseOrThrow(
        openAiSessionConfigInputToolsItemRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: OpenAimcpTool', () => {
    const value = {
      serverLabel: 'test-value',
      serverUrl: 'test-value',
      authorization: 'test-value',
      allowedTools: ['test-value'],
      requireApproval: 'never',
      type: 'mcp',
    } as never;
    expect(() =>
      openAiSessionConfigInputToolsItemResponse.parseOrThrow(
        openAiSessionConfigInputToolsItemRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
});
