import { describe, it, expect } from '@jest/globals';
import {
  knowledgeBaseRagToolResultModel,
  knowledgeBaseRagToolResultModelRequest,
  knowledgeBaseRagToolResultModelResponse,
} from '../../../../src/api/types/KnowledgeBaseRagToolResultModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('KnowledgeBaseRagToolResultModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      status: 'success',
      chunkCount: 1,
      message: 'test-value',
      chunks: [{ chunkId: 'test-value', documentId: 'test-value', content: 'test-value' }],
    } as never;
    const wire = knowledgeBaseRagToolResultModelRequest.jsonOrThrow(value);
    const roundTripped = knowledgeBaseRagToolResultModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit status', () => {
    const value = {
      chunkCount: 1,
      message: 'test-value',
      chunks: [{ chunkId: 'test-value', documentId: 'test-value', content: 'test-value' }],
    } as never;
    const wire = knowledgeBaseRagToolResultModelRequest.jsonOrThrow(value);
    const roundTripped = knowledgeBaseRagToolResultModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit chunkCount', () => {
    const value = {
      status: 'success',
      message: 'test-value',
      chunks: [{ chunkId: 'test-value', documentId: 'test-value', content: 'test-value' }],
    } as never;
    const wire = knowledgeBaseRagToolResultModelRequest.jsonOrThrow(value);
    const roundTripped = knowledgeBaseRagToolResultModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit message', () => {
    const value = {
      status: 'success',
      chunkCount: 1,
      chunks: [{ chunkId: 'test-value', documentId: 'test-value', content: 'test-value' }],
    } as never;
    const wire = knowledgeBaseRagToolResultModelRequest.jsonOrThrow(value);
    const roundTripped = knowledgeBaseRagToolResultModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit chunks', () => {
    const value = { status: 'success', chunkCount: 1, message: 'test-value' } as never;
    const wire = knowledgeBaseRagToolResultModelRequest.jsonOrThrow(value);
    const roundTripped = knowledgeBaseRagToolResultModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
