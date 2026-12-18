import { describe, it, expect } from '@jest/globals';
import {
  editedTranscript,
  editedTranscriptRequest,
  editedTranscriptResponse,
} from '../../../../src/api/types/EditedTranscript';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('EditedTranscript', () => {
  it('round-trips fully populated', () => {
    const value = {
      messageType: 'test-value',
      channelIndex: 1,
      text: 'test-value',
      editedText: 'test-value',
    } as never;
    const wire = editedTranscriptRequest.jsonOrThrow(value);
    const roundTripped = editedTranscriptResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit messageType', () => {
    const value = { channelIndex: 1, text: 'test-value', editedText: 'test-value' } as never;
    const wire = editedTranscriptRequest.jsonOrThrow(value);
    const roundTripped = editedTranscriptResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit channelIndex', () => {
    const value = {
      messageType: 'test-value',
      text: 'test-value',
      editedText: 'test-value',
    } as never;
    const wire = editedTranscriptRequest.jsonOrThrow(value);
    const roundTripped = editedTranscriptResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string text', () => {
    const value = {
      messageType: 'test-value',
      channelIndex: 1,
      text: 42,
      editedText: 'test-value',
    } as unknown;
    expect(() => editedTranscriptRequest.jsonOrThrow(value)).toThrow();
  });
});
