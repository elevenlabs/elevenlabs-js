import { describe, it, expect } from '@jest/globals';
import {
  editedTranscriptResponse,
  editedTranscriptResponseRequest,
  editedTranscriptResponseResponse,
} from '../../../../src/api/types/EditedTranscriptResponse';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('EditedTranscriptResponse', () => {
  it('round-trips fully populated', () => {
    const value = { text: 'test-value', editedText: 'test-value' } as never;
    const wire = editedTranscriptResponseRequest.jsonOrThrow(value);
    const roundTripped = editedTranscriptResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit editedText', () => {
    const value = { text: 'test-value' } as never;
    const wire = editedTranscriptResponseRequest.jsonOrThrow(value);
    const roundTripped = editedTranscriptResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string text', () => {
    const value = { text: 42, editedText: 'test-value' } as unknown;
    expect(() => editedTranscriptResponseRequest.jsonOrThrow(value)).toThrow();
  });
});
