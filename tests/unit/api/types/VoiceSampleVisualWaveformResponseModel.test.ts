import { describe, it, expect } from '@jest/globals';
import {
  voiceSampleVisualWaveformResponseModel,
  voiceSampleVisualWaveformResponseModelRequest,
  voiceSampleVisualWaveformResponseModelResponse,
} from '../../../../src/api/types/VoiceSampleVisualWaveformResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('VoiceSampleVisualWaveformResponseModel', () => {
  it('round-trips fully populated', () => {
    const value = { sampleId: 'test-value', visualWaveform: [1] } as never;
    const wire = voiceSampleVisualWaveformResponseModelRequest.jsonOrThrow(value);
    const roundTripped = voiceSampleVisualWaveformResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string sampleId', () => {
    const value = { sampleId: 42, visualWaveform: [1] } as unknown;
    expect(() => voiceSampleVisualWaveformResponseModelRequest.jsonOrThrow(value)).toThrow();
  });
});
