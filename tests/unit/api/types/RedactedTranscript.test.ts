import { describe, it, expect } from '@jest/globals';
import {
  redactedTranscript,
  redactedTranscriptRequest,
  redactedTranscriptResponse,
} from '../../../../src/api/types/RedactedTranscript';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('RedactedTranscript', () => {
  it('round-trips fully populated', () => {
    const value = {
      messageType: 'redacted_transcript',
      channelIndex: 1,
      text: 'test-value',
      redactedText: 'test-value',
    } as never;
    const wire = redactedTranscriptRequest.jsonOrThrow(value);
    const roundTripped = redactedTranscriptResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit messageType', () => {
    const value = { channelIndex: 1, text: 'test-value', redactedText: 'test-value' } as never;
    const wire = redactedTranscriptRequest.jsonOrThrow(value);
    const roundTripped = redactedTranscriptResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit channelIndex', () => {
    const value = {
      messageType: 'redacted_transcript',
      text: 'test-value',
      redactedText: 'test-value',
    } as never;
    const wire = redactedTranscriptRequest.jsonOrThrow(value);
    const roundTripped = redactedTranscriptResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string text', () => {
    const value = {
      messageType: 'redacted_transcript',
      channelIndex: 1,
      text: 42,
      redactedText: 'test-value',
    } as unknown;
    expect(() => redactedTranscriptRequest.jsonOrThrow(value)).toThrow();
  });
});
