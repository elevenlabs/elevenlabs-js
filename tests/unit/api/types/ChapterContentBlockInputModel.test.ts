import { describe, it, expect } from '@jest/globals';
import {
  chapterContentBlockInputModel,
  chapterContentBlockInputModelRequest,
  chapterContentBlockInputModelResponse,
} from '../../../../src/api/types/ChapterContentBlockInputModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ChapterContentBlockInputModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      subType: 'p',
      nodes: [{ type: 'tts_node', text: 'test-value', voiceId: 'test-value' }],
      blockId: 'test-value',
    } as never;
    const wire = chapterContentBlockInputModelRequest.jsonOrThrow(value);
    const roundTripped = chapterContentBlockInputModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit subType', () => {
    const value = {
      nodes: [{ type: 'tts_node', text: 'test-value', voiceId: 'test-value' }],
      blockId: 'test-value',
    } as never;
    const wire = chapterContentBlockInputModelRequest.jsonOrThrow(value);
    const roundTripped = chapterContentBlockInputModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit blockId', () => {
    const value = {
      subType: 'p',
      nodes: [{ type: 'tts_node', text: 'test-value', voiceId: 'test-value' }],
    } as never;
    const wire = chapterContentBlockInputModelRequest.jsonOrThrow(value);
    const roundTripped = chapterContentBlockInputModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
