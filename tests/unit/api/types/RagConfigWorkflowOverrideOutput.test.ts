import { describe, it, expect } from '@jest/globals';
import {
  ragConfigWorkflowOverrideOutput,
  ragConfigWorkflowOverrideOutputRequest,
  ragConfigWorkflowOverrideOutputResponse,
} from '../../../../src/api/types/RagConfigWorkflowOverrideOutput';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('RagConfigWorkflowOverrideOutput', () => {
  it('round-trips fully populated', () => {
    const value = {
      enabled: true,
      embeddingModel: 'e5_mistral_7b_instruct',
      maxVectorDistance: 1,
      maxDocumentsLength: 1,
      maxRetrievedRagChunksCount: 1,
      numCandidates: 1,
      queryRewritePromptOverride: 'test-value',
      knowledgeBaseToolInfo: { enabledStrategies: ['cat'] },
      includeSourceUrls: true,
    } as never;
    const wire = ragConfigWorkflowOverrideOutputRequest.jsonOrThrow(value);
    const roundTripped = ragConfigWorkflowOverrideOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit enabled', () => {
    const value = {
      embeddingModel: 'e5_mistral_7b_instruct',
      maxVectorDistance: 1,
      maxDocumentsLength: 1,
      maxRetrievedRagChunksCount: 1,
      numCandidates: 1,
      queryRewritePromptOverride: 'test-value',
      knowledgeBaseToolInfo: { enabledStrategies: ['cat'] },
      includeSourceUrls: true,
    } as never;
    const wire = ragConfigWorkflowOverrideOutputRequest.jsonOrThrow(value);
    const roundTripped = ragConfigWorkflowOverrideOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit embeddingModel', () => {
    const value = {
      enabled: true,
      maxVectorDistance: 1,
      maxDocumentsLength: 1,
      maxRetrievedRagChunksCount: 1,
      numCandidates: 1,
      queryRewritePromptOverride: 'test-value',
      knowledgeBaseToolInfo: { enabledStrategies: ['cat'] },
      includeSourceUrls: true,
    } as never;
    const wire = ragConfigWorkflowOverrideOutputRequest.jsonOrThrow(value);
    const roundTripped = ragConfigWorkflowOverrideOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit maxVectorDistance', () => {
    const value = {
      enabled: true,
      embeddingModel: 'e5_mistral_7b_instruct',
      maxDocumentsLength: 1,
      maxRetrievedRagChunksCount: 1,
      numCandidates: 1,
      queryRewritePromptOverride: 'test-value',
      knowledgeBaseToolInfo: { enabledStrategies: ['cat'] },
      includeSourceUrls: true,
    } as never;
    const wire = ragConfigWorkflowOverrideOutputRequest.jsonOrThrow(value);
    const roundTripped = ragConfigWorkflowOverrideOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit maxDocumentsLength', () => {
    const value = {
      enabled: true,
      embeddingModel: 'e5_mistral_7b_instruct',
      maxVectorDistance: 1,
      maxRetrievedRagChunksCount: 1,
      numCandidates: 1,
      queryRewritePromptOverride: 'test-value',
      knowledgeBaseToolInfo: { enabledStrategies: ['cat'] },
      includeSourceUrls: true,
    } as never;
    const wire = ragConfigWorkflowOverrideOutputRequest.jsonOrThrow(value);
    const roundTripped = ragConfigWorkflowOverrideOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit maxRetrievedRagChunksCount', () => {
    const value = {
      enabled: true,
      embeddingModel: 'e5_mistral_7b_instruct',
      maxVectorDistance: 1,
      maxDocumentsLength: 1,
      numCandidates: 1,
      queryRewritePromptOverride: 'test-value',
      knowledgeBaseToolInfo: { enabledStrategies: ['cat'] },
      includeSourceUrls: true,
    } as never;
    const wire = ragConfigWorkflowOverrideOutputRequest.jsonOrThrow(value);
    const roundTripped = ragConfigWorkflowOverrideOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit numCandidates', () => {
    const value = {
      enabled: true,
      embeddingModel: 'e5_mistral_7b_instruct',
      maxVectorDistance: 1,
      maxDocumentsLength: 1,
      maxRetrievedRagChunksCount: 1,
      queryRewritePromptOverride: 'test-value',
      knowledgeBaseToolInfo: { enabledStrategies: ['cat'] },
      includeSourceUrls: true,
    } as never;
    const wire = ragConfigWorkflowOverrideOutputRequest.jsonOrThrow(value);
    const roundTripped = ragConfigWorkflowOverrideOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit queryRewritePromptOverride', () => {
    const value = {
      enabled: true,
      embeddingModel: 'e5_mistral_7b_instruct',
      maxVectorDistance: 1,
      maxDocumentsLength: 1,
      maxRetrievedRagChunksCount: 1,
      numCandidates: 1,
      knowledgeBaseToolInfo: { enabledStrategies: ['cat'] },
      includeSourceUrls: true,
    } as never;
    const wire = ragConfigWorkflowOverrideOutputRequest.jsonOrThrow(value);
    const roundTripped = ragConfigWorkflowOverrideOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit knowledgeBaseToolInfo', () => {
    const value = {
      enabled: true,
      embeddingModel: 'e5_mistral_7b_instruct',
      maxVectorDistance: 1,
      maxDocumentsLength: 1,
      maxRetrievedRagChunksCount: 1,
      numCandidates: 1,
      queryRewritePromptOverride: 'test-value',
      includeSourceUrls: true,
    } as never;
    const wire = ragConfigWorkflowOverrideOutputRequest.jsonOrThrow(value);
    const roundTripped = ragConfigWorkflowOverrideOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit includeSourceUrls', () => {
    const value = {
      enabled: true,
      embeddingModel: 'e5_mistral_7b_instruct',
      maxVectorDistance: 1,
      maxDocumentsLength: 1,
      maxRetrievedRagChunksCount: 1,
      numCandidates: 1,
      queryRewritePromptOverride: 'test-value',
      knowledgeBaseToolInfo: { enabledStrategies: ['cat'] },
    } as never;
    const wire = ragConfigWorkflowOverrideOutputRequest.jsonOrThrow(value);
    const roundTripped = ragConfigWorkflowOverrideOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
