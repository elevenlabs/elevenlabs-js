import { describe, it, expect } from '@jest/globals';
import {
  committedTranscriptEntities,
  committedTranscriptEntitiesRequest,
  committedTranscriptEntitiesResponse,
} from '../../../../src/api/types/CommittedTranscriptEntities';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('CommittedTranscriptEntities', () => {
  it('round-trips fully populated', () => {
    const value = {
      messageType: 'committed_transcript_entities',
      channelIndex: 1,
      text: 'test-value',
      entities: [{ text: 'test-value', entityType: 'test-value', startChar: 1, endChar: 1 }],
    } as never;
    const wire = committedTranscriptEntitiesRequest.jsonOrThrow(value);
    const roundTripped = committedTranscriptEntitiesResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit messageType', () => {
    const value = {
      channelIndex: 1,
      text: 'test-value',
      entities: [{ text: 'test-value', entityType: 'test-value', startChar: 1, endChar: 1 }],
    } as never;
    const wire = committedTranscriptEntitiesRequest.jsonOrThrow(value);
    const roundTripped = committedTranscriptEntitiesResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit channelIndex', () => {
    const value = {
      messageType: 'committed_transcript_entities',
      text: 'test-value',
      entities: [{ text: 'test-value', entityType: 'test-value', startChar: 1, endChar: 1 }],
    } as never;
    const wire = committedTranscriptEntitiesRequest.jsonOrThrow(value);
    const roundTripped = committedTranscriptEntitiesResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit entities', () => {
    const value = {
      messageType: 'committed_transcript_entities',
      channelIndex: 1,
      text: 'test-value',
    } as never;
    const wire = committedTranscriptEntitiesRequest.jsonOrThrow(value);
    const roundTripped = committedTranscriptEntitiesResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string text', () => {
    const value = {
      messageType: 'committed_transcript_entities',
      channelIndex: 1,
      text: 42,
      entities: [{ text: 'test-value', entityType: 'test-value', startChar: 1, endChar: 1 }],
    } as unknown;
    expect(() => committedTranscriptEntitiesRequest.jsonOrThrow(value)).toThrow();
  });
});
