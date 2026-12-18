import { describe, it, expect } from '@jest/globals';
import {
  knowledgeBaseToolResultModel,
  knowledgeBaseToolResultModelRequest,
  knowledgeBaseToolResultModelResponse,
} from '../../../../src/api/types/KnowledgeBaseToolResultModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('KnowledgeBaseToolResultModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      status: 'success',
      chunkCount: 1,
      message: 'test-value',
      entries: [
        { type: 'document', documentId: 'test-value', content: 'test-value', truncated: true },
      ],
    } as never;
    const wire = knowledgeBaseToolResultModelRequest.jsonOrThrow(value);
    const roundTripped = knowledgeBaseToolResultModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit status', () => {
    const value = {
      chunkCount: 1,
      message: 'test-value',
      entries: [
        { type: 'document', documentId: 'test-value', content: 'test-value', truncated: true },
      ],
    } as never;
    const wire = knowledgeBaseToolResultModelRequest.jsonOrThrow(value);
    const roundTripped = knowledgeBaseToolResultModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit chunkCount', () => {
    const value = {
      status: 'success',
      message: 'test-value',
      entries: [
        { type: 'document', documentId: 'test-value', content: 'test-value', truncated: true },
      ],
    } as never;
    const wire = knowledgeBaseToolResultModelRequest.jsonOrThrow(value);
    const roundTripped = knowledgeBaseToolResultModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit message', () => {
    const value = {
      status: 'success',
      chunkCount: 1,
      entries: [
        { type: 'document', documentId: 'test-value', content: 'test-value', truncated: true },
      ],
    } as never;
    const wire = knowledgeBaseToolResultModelRequest.jsonOrThrow(value);
    const roundTripped = knowledgeBaseToolResultModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit entries', () => {
    const value = { status: 'success', chunkCount: 1, message: 'test-value' } as never;
    const wire = knowledgeBaseToolResultModelRequest.jsonOrThrow(value);
    const roundTripped = knowledgeBaseToolResultModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
