import { describe, it, expect } from '@jest/globals';
import {
  dubbingLanguageOutputs,
  dubbingLanguageOutputsRequest,
  dubbingLanguageOutputsResponse,
} from '../../../../src/api/types/DubbingLanguageOutputs';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('DubbingLanguageOutputs', () => {
  it('round-trips fully populated', () => {
    const value = { losslessAudio: 'test-value', subtitles: 'test-value' } as never;
    const wire = dubbingLanguageOutputsRequest.jsonOrThrow(value);
    const roundTripped = dubbingLanguageOutputsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit losslessAudio', () => {
    const value = { subtitles: 'test-value' } as never;
    const wire = dubbingLanguageOutputsRequest.jsonOrThrow(value);
    const roundTripped = dubbingLanguageOutputsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit subtitles', () => {
    const value = { losslessAudio: 'test-value' } as never;
    const wire = dubbingLanguageOutputsRequest.jsonOrThrow(value);
    const roundTripped = dubbingLanguageOutputsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
