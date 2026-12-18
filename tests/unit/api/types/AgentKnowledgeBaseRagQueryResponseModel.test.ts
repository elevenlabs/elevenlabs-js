import { describe, it, expect } from '@jest/globals';
import {
  agentKnowledgeBaseRagQueryResponseModel,
  agentKnowledgeBaseRagQueryResponseModelRequest,
  agentKnowledgeBaseRagQueryResponseModelResponse,
} from '../../../../src/api/types/AgentKnowledgeBaseRagQueryResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('AgentKnowledgeBaseRagQueryResponseModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      strategy: 'cat',
      retrievalQuery: 'test-value',
      chunks: [
        {
          documentId: 'test-value',
          documentName: 'test-value',
          sourceUrl: 'test-value',
          chunkId: 'test-value',
          text: 'test-value',
          vectorDistance: 1,
          contentFormat: 'html',
          documentType: 'file',
        },
      ],
      document: {
        documentId: 'test-value',
        documentName: 'test-value',
        sourceUrl: 'test-value',
        content: 'test-value',
        truncated: true,
        contentFormat: 'html',
        documentType: 'file',
      },
      listing: {
        entries: [{ id: 'test-value', name: 'test-value', isFolder: true }],
        totalCount: 1,
      },
    } as never;
    const wire = agentKnowledgeBaseRagQueryResponseModelRequest.jsonOrThrow(value);
    const roundTripped = agentKnowledgeBaseRagQueryResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit document', () => {
    const value = {
      strategy: 'cat',
      retrievalQuery: 'test-value',
      chunks: [
        {
          documentId: 'test-value',
          documentName: 'test-value',
          sourceUrl: 'test-value',
          chunkId: 'test-value',
          text: 'test-value',
          vectorDistance: 1,
          contentFormat: 'html',
          documentType: 'file',
        },
      ],
      listing: {
        entries: [{ id: 'test-value', name: 'test-value', isFolder: true }],
        totalCount: 1,
      },
    } as never;
    const wire = agentKnowledgeBaseRagQueryResponseModelRequest.jsonOrThrow(value);
    const roundTripped = agentKnowledgeBaseRagQueryResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit listing', () => {
    const value = {
      strategy: 'cat',
      retrievalQuery: 'test-value',
      chunks: [
        {
          documentId: 'test-value',
          documentName: 'test-value',
          sourceUrl: 'test-value',
          chunkId: 'test-value',
          text: 'test-value',
          vectorDistance: 1,
          contentFormat: 'html',
          documentType: 'file',
        },
      ],
      document: {
        documentId: 'test-value',
        documentName: 'test-value',
        sourceUrl: 'test-value',
        content: 'test-value',
        truncated: true,
        contentFormat: 'html',
        documentType: 'file',
      },
    } as never;
    const wire = agentKnowledgeBaseRagQueryResponseModelRequest.jsonOrThrow(value);
    const roundTripped = agentKnowledgeBaseRagQueryResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
