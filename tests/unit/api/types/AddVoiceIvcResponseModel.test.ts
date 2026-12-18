import { describe, it, expect } from '@jest/globals';
import {
  addVoiceIvcResponseModel,
  addVoiceIvcResponseModelRequest,
  addVoiceIvcResponseModelResponse,
} from '../../../../src/api/types/AddVoiceIvcResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('AddVoiceIvcResponseModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      voiceId: 'test-value',
      requiresVerification: true,
      libraryVoiceMatch: { libraryVoiceId: 'test-value', publicOwnerId: 'test-value' },
    } as never;
    const wire = addVoiceIvcResponseModelRequest.jsonOrThrow(value);
    const roundTripped = addVoiceIvcResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit libraryVoiceMatch', () => {
    const value = { voiceId: 'test-value', requiresVerification: true } as never;
    const wire = addVoiceIvcResponseModelRequest.jsonOrThrow(value);
    const roundTripped = addVoiceIvcResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string voiceId', () => {
    const value = {
      voiceId: 42,
      requiresVerification: true,
      libraryVoiceMatch: { libraryVoiceId: 'test-value', publicOwnerId: 'test-value' },
    } as unknown;
    expect(() => addVoiceIvcResponseModelRequest.jsonOrThrow(value)).toThrow();
  });
});
