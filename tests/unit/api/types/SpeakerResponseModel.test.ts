import { describe, it, expect } from '@jest/globals';
import {
  speakerResponseModel,
  speakerResponseModelRequest,
  speakerResponseModelResponse,
} from '../../../../src/api/types/SpeakerResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('SpeakerResponseModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      speakerId: 'test-value',
      durationSecs: 1,
      utterances: [{ start: 1, end: 1 }],
    } as never;
    const wire = speakerResponseModelRequest.jsonOrThrow(value);
    const roundTripped = speakerResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit utterances', () => {
    const value = { speakerId: 'test-value', durationSecs: 1 } as never;
    const wire = speakerResponseModelRequest.jsonOrThrow(value);
    const roundTripped = speakerResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string speakerId', () => {
    const value = { speakerId: 42, durationSecs: 1, utterances: [{ start: 1, end: 1 }] } as unknown;
    expect(() => speakerResponseModelRequest.jsonOrThrow(value)).toThrow();
  });
});
