import { describe, it, expect } from '@jest/globals';
import {
  speakerNames,
  speakerNamesRequest,
  speakerNamesResponse,
} from '../../../../src/api/types/SpeakerNames';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('SpeakerNames', () => {
  it('round-trips fully populated', () => {
    const value = {
      messageType: 'speaker_names',
      channelIndex: 1,
      speakerNames: { key: 'test-value' },
    } as never;
    const wire = speakerNamesRequest.jsonOrThrow(value);
    const roundTripped = speakerNamesResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit messageType', () => {
    const value = { channelIndex: 1, speakerNames: { key: 'test-value' } } as never;
    const wire = speakerNamesRequest.jsonOrThrow(value);
    const roundTripped = speakerNamesResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit channelIndex', () => {
    const value = { messageType: 'speaker_names', speakerNames: { key: 'test-value' } } as never;
    const wire = speakerNamesRequest.jsonOrThrow(value);
    const roundTripped = speakerNamesResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
