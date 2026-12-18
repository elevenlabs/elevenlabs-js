import { describe, it, expect } from '@jest/globals';
import {
  bodyCreateANewBranchV1ConvaiAgentsAgentIdBranchesPost,
  bodyCreateANewBranchV1ConvaiAgentsAgentIdBranchesPostRequest,
  bodyCreateANewBranchV1ConvaiAgentsAgentIdBranchesPostResponse,
} from '../../../../../../../../src/api/resources/agents/resources/branches/types/BodyCreateANewBranchV1ConvaiAgentsAgentIdBranchesPost';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('BodyCreateANewBranchV1ConvaiAgentsAgentIdBranchesPost', () => {
  it('round-trips fully populated', () => {
    const value = {
      parentVersionId: 'test-value',
      name: 'test-value',
      description: 'test-value',
      conversationConfig: { key: {} },
      platformSettings: { key: {} },
      workflow: {
        edges: { key: { source: 'test-value', target: 'test-value' } },
        nodes: { key: { label: 'test-value', edgeOrder: ['test-value'], type: 'start' } },
        preventSubagentLoops: true,
      },
      includeDraft: true,
    } as never;
    const wire = bodyCreateANewBranchV1ConvaiAgentsAgentIdBranchesPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyCreateANewBranchV1ConvaiAgentsAgentIdBranchesPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit conversationConfig', () => {
    const value = {
      parentVersionId: 'test-value',
      name: 'test-value',
      description: 'test-value',
      platformSettings: { key: {} },
      workflow: {
        edges: { key: { source: 'test-value', target: 'test-value' } },
        nodes: { key: { label: 'test-value', edgeOrder: ['test-value'], type: 'start' } },
        preventSubagentLoops: true,
      },
      includeDraft: true,
    } as never;
    const wire = bodyCreateANewBranchV1ConvaiAgentsAgentIdBranchesPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyCreateANewBranchV1ConvaiAgentsAgentIdBranchesPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit platformSettings', () => {
    const value = {
      parentVersionId: 'test-value',
      name: 'test-value',
      description: 'test-value',
      conversationConfig: { key: {} },
      workflow: {
        edges: { key: { source: 'test-value', target: 'test-value' } },
        nodes: { key: { label: 'test-value', edgeOrder: ['test-value'], type: 'start' } },
        preventSubagentLoops: true,
      },
      includeDraft: true,
    } as never;
    const wire = bodyCreateANewBranchV1ConvaiAgentsAgentIdBranchesPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyCreateANewBranchV1ConvaiAgentsAgentIdBranchesPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit workflow', () => {
    const value = {
      parentVersionId: 'test-value',
      name: 'test-value',
      description: 'test-value',
      conversationConfig: { key: {} },
      platformSettings: { key: {} },
      includeDraft: true,
    } as never;
    const wire = bodyCreateANewBranchV1ConvaiAgentsAgentIdBranchesPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyCreateANewBranchV1ConvaiAgentsAgentIdBranchesPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit includeDraft', () => {
    const value = {
      parentVersionId: 'test-value',
      name: 'test-value',
      description: 'test-value',
      conversationConfig: { key: {} },
      platformSettings: { key: {} },
      workflow: {
        edges: { key: { source: 'test-value', target: 'test-value' } },
        nodes: { key: { label: 'test-value', edgeOrder: ['test-value'], type: 'start' } },
        preventSubagentLoops: true,
      },
    } as never;
    const wire = bodyCreateANewBranchV1ConvaiAgentsAgentIdBranchesPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyCreateANewBranchV1ConvaiAgentsAgentIdBranchesPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string parentVersionId', () => {
    const value = {
      parentVersionId: 42,
      name: 'test-value',
      description: 'test-value',
      conversationConfig: { key: {} },
      platformSettings: { key: {} },
      workflow: {
        edges: { key: { source: 'test-value', target: 'test-value' } },
        nodes: { key: { label: 'test-value', edgeOrder: ['test-value'], type: 'start' } },
        preventSubagentLoops: true,
      },
      includeDraft: true,
    } as unknown;
    expect(() =>
      bodyCreateANewBranchV1ConvaiAgentsAgentIdBranchesPostRequest.jsonOrThrow(value),
    ).toThrow();
  });
});
