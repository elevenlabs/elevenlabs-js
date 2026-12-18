import { describe, it, expect } from '@jest/globals';
import {
  removeVoiceFromUserVoiceCollectionResponseModel,
  removeVoiceFromUserVoiceCollectionResponseModelRequest,
  removeVoiceFromUserVoiceCollectionResponseModelResponse,
} from '../../../../src/api/types/RemoveVoiceFromUserVoiceCollectionResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('RemoveVoiceFromUserVoiceCollectionResponseModel', () => {
  it('round-trips fully populated', () => {
    const value = { collectionId: 'test-value', voiceId: 'test-value' } as never;
    const wire = removeVoiceFromUserVoiceCollectionResponseModelRequest.jsonOrThrow(value);
    const roundTripped = removeVoiceFromUserVoiceCollectionResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string collectionId', () => {
    const value = { collectionId: 42, voiceId: 'test-value' } as unknown;
    expect(() =>
      removeVoiceFromUserVoiceCollectionResponseModelRequest.jsonOrThrow(value),
    ).toThrow();
  });
});
