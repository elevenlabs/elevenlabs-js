import { describe, it, expect } from '@jest/globals';
import {
  agentKnowledgeBaseRagQueryRequestModel,
  agentKnowledgeBaseRagQueryRequestModelRequest,
  agentKnowledgeBaseRagQueryRequestModelResponse,
} from '../../../../src/api/types/AgentKnowledgeBaseRagQueryRequestModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('AgentKnowledgeBaseRagQueryRequestModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      strategy: 'cat',
      query: 'test-value',
      documents: ['test-value'],
      useAgentDefaults: true,
      maxDocumentsLength: 50000,
      maxRetrievedRagChunksCount: 20,
    } as never;
    const wire = agentKnowledgeBaseRagQueryRequestModelRequest.jsonOrThrow(value);
    const roundTripped = agentKnowledgeBaseRagQueryRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit strategy', () => {
    const value = {
      query: 'test-value',
      documents: ['test-value'],
      useAgentDefaults: true,
      maxDocumentsLength: 50000,
      maxRetrievedRagChunksCount: 20,
    } as never;
    const wire = agentKnowledgeBaseRagQueryRequestModelRequest.jsonOrThrow(value);
    const roundTripped = agentKnowledgeBaseRagQueryRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit query', () => {
    const value = {
      strategy: 'cat',
      documents: ['test-value'],
      useAgentDefaults: true,
      maxDocumentsLength: 50000,
      maxRetrievedRagChunksCount: 20,
    } as never;
    const wire = agentKnowledgeBaseRagQueryRequestModelRequest.jsonOrThrow(value);
    const roundTripped = agentKnowledgeBaseRagQueryRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit documents', () => {
    const value = {
      strategy: 'cat',
      query: 'test-value',
      useAgentDefaults: true,
      maxDocumentsLength: 50000,
      maxRetrievedRagChunksCount: 20,
    } as never;
    const wire = agentKnowledgeBaseRagQueryRequestModelRequest.jsonOrThrow(value);
    const roundTripped = agentKnowledgeBaseRagQueryRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit useAgentDefaults', () => {
    const value = {
      strategy: 'cat',
      query: 'test-value',
      documents: ['test-value'],
      maxDocumentsLength: 50000,
      maxRetrievedRagChunksCount: 20,
    } as never;
    const wire = agentKnowledgeBaseRagQueryRequestModelRequest.jsonOrThrow(value);
    const roundTripped = agentKnowledgeBaseRagQueryRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit maxDocumentsLength', () => {
    const value = {
      strategy: 'cat',
      query: 'test-value',
      documents: ['test-value'],
      useAgentDefaults: true,
      maxRetrievedRagChunksCount: 20,
    } as never;
    const wire = agentKnowledgeBaseRagQueryRequestModelRequest.jsonOrThrow(value);
    const roundTripped = agentKnowledgeBaseRagQueryRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit maxRetrievedRagChunksCount', () => {
    const value = {
      strategy: 'cat',
      query: 'test-value',
      documents: ['test-value'],
      useAgentDefaults: true,
      maxDocumentsLength: 50000,
    } as never;
    const wire = agentKnowledgeBaseRagQueryRequestModelRequest.jsonOrThrow(value);
    const roundTripped = agentKnowledgeBaseRagQueryRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
