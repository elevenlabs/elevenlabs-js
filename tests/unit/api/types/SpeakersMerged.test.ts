import { describe, it, expect } from '@jest/globals';
import {
  speakersMerged,
  speakersMergedRequest,
  speakersMergedResponse,
} from '../../../../src/api/types/SpeakersMerged';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('SpeakersMerged', () => {
  it('round-trips fully populated', () => {
    const value = {
      messageType: 'speakers_merged',
      channelIndex: 1,
      fromSpeakerId: 'test-value',
      toSpeakerId: 'test-value',
    } as never;
    const wire = speakersMergedRequest.jsonOrThrow(value);
    const roundTripped = speakersMergedResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit messageType', () => {
    const value = {
      channelIndex: 1,
      fromSpeakerId: 'test-value',
      toSpeakerId: 'test-value',
    } as never;
    const wire = speakersMergedRequest.jsonOrThrow(value);
    const roundTripped = speakersMergedResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit channelIndex', () => {
    const value = {
      messageType: 'speakers_merged',
      fromSpeakerId: 'test-value',
      toSpeakerId: 'test-value',
    } as never;
    const wire = speakersMergedRequest.jsonOrThrow(value);
    const roundTripped = speakersMergedResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string fromSpeakerId', () => {
    const value = {
      messageType: 'speakers_merged',
      channelIndex: 1,
      fromSpeakerId: 42,
      toSpeakerId: 'test-value',
    } as unknown;
    expect(() => speakersMergedRequest.jsonOrThrow(value)).toThrow();
  });
});
