import { describe, it, expect } from '@jest/globals';
import {
  committedTranscript,
  committedTranscriptRequest,
  committedTranscriptResponse,
} from '../../../../src/api/types/CommittedTranscript';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('CommittedTranscript', () => {
  it('round-trips fully populated', () => {
    const value = {
      messageType: 'committed_transcript',
      channelIndex: 1,
      text: 'test-value',
      segmentIndex: 1,
    } as never;
    const wire = committedTranscriptRequest.jsonOrThrow(value);
    const roundTripped = committedTranscriptResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit messageType', () => {
    const value = { channelIndex: 1, text: 'test-value', segmentIndex: 1 } as never;
    const wire = committedTranscriptRequest.jsonOrThrow(value);
    const roundTripped = committedTranscriptResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit channelIndex', () => {
    const value = {
      messageType: 'committed_transcript',
      text: 'test-value',
      segmentIndex: 1,
    } as never;
    const wire = committedTranscriptRequest.jsonOrThrow(value);
    const roundTripped = committedTranscriptResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit segmentIndex', () => {
    const value = {
      messageType: 'committed_transcript',
      channelIndex: 1,
      text: 'test-value',
    } as never;
    const wire = committedTranscriptRequest.jsonOrThrow(value);
    const roundTripped = committedTranscriptResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string text', () => {
    const value = {
      messageType: 'committed_transcript',
      channelIndex: 1,
      text: 42,
      segmentIndex: 1,
    } as unknown;
    expect(() => committedTranscriptRequest.jsonOrThrow(value)).toThrow();
  });
});
