import { describe, it, expect } from '@jest/globals';
import {
  bodyCreateAgentDraftV1ConvaiAgentsAgentIdDraftsPost,
  bodyCreateAgentDraftV1ConvaiAgentsAgentIdDraftsPostRequest,
  bodyCreateAgentDraftV1ConvaiAgentsAgentIdDraftsPostResponse,
} from '../../../../../../../../src/api/resources/agents/resources/drafts/types/BodyCreateAgentDraftV1ConvaiAgentsAgentIdDraftsPost';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('BodyCreateAgentDraftV1ConvaiAgentsAgentIdDraftsPost', () => {
  it('round-trips fully populated', () => {
    const value = {
      conversationConfig: { key: {} },
      platformSettings: { key: {} },
      workflow: {
        edges: { key: { source: 'test-value', target: 'test-value' } },
        nodes: { key: { label: 'test-value', edgeOrder: ['test-value'], type: 'start' } },
        preventSubagentLoops: true,
      },
      name: 'test-value',
      tags: ['test-value'],
    } as never;
    const wire = bodyCreateAgentDraftV1ConvaiAgentsAgentIdDraftsPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyCreateAgentDraftV1ConvaiAgentsAgentIdDraftsPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit tags', () => {
    const value = {
      conversationConfig: { key: {} },
      platformSettings: { key: {} },
      workflow: {
        edges: { key: { source: 'test-value', target: 'test-value' } },
        nodes: { key: { label: 'test-value', edgeOrder: ['test-value'], type: 'start' } },
        preventSubagentLoops: true,
      },
      name: 'test-value',
    } as never;
    const wire = bodyCreateAgentDraftV1ConvaiAgentsAgentIdDraftsPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyCreateAgentDraftV1ConvaiAgentsAgentIdDraftsPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string name', () => {
    const value = {
      conversationConfig: { key: {} },
      platformSettings: { key: {} },
      workflow: {
        edges: { key: { source: 'test-value', target: 'test-value' } },
        nodes: { key: { label: 'test-value', edgeOrder: ['test-value'], type: 'start' } },
        preventSubagentLoops: true,
      },
      name: 42,
      tags: ['test-value'],
    } as unknown;
    expect(() =>
      bodyCreateAgentDraftV1ConvaiAgentsAgentIdDraftsPostRequest.jsonOrThrow(value),
    ).toThrow();
  });
});
