import { describe, it, expect } from '@jest/globals';
import {
  agentKnowledgeBaseRagChunkResponseModel,
  agentKnowledgeBaseRagChunkResponseModelRequest,
  agentKnowledgeBaseRagChunkResponseModelResponse,
} from '../../../../src/api/types/AgentKnowledgeBaseRagChunkResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('AgentKnowledgeBaseRagChunkResponseModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      documentId: 'test-value',
      documentName: 'test-value',
      sourceUrl: 'test-value',
      chunkId: 'test-value',
      text: 'test-value',
      vectorDistance: 1,
      contentFormat: 'html',
      documentType: 'file',
    } as never;
    const wire = agentKnowledgeBaseRagChunkResponseModelRequest.jsonOrThrow(value);
    const roundTripped = agentKnowledgeBaseRagChunkResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string documentId', () => {
    const value = {
      documentId: 42,
      documentName: 'test-value',
      sourceUrl: 'test-value',
      chunkId: 'test-value',
      text: 'test-value',
      vectorDistance: 1,
      contentFormat: 'html',
      documentType: 'file',
    } as unknown;
    expect(() => agentKnowledgeBaseRagChunkResponseModelRequest.jsonOrThrow(value)).toThrow();
  });
});
