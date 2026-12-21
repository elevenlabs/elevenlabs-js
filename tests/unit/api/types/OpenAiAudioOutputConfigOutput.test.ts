import { describe, it, expect } from '@jest/globals';
import {
  openAiAudioOutputConfigOutput,
  openAiAudioOutputConfigOutputRequest,
  openAiAudioOutputConfigOutputResponse,
} from '../../../../src/api/types/OpenAiAudioOutputConfigOutput';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('OpenAiAudioOutputConfigOutput', () => {
  it('round-trips fully populated', () => {
    const value = { format: { type: 'audio/pcm' }, voice: 'test-value' } as never;
    const wire = openAiAudioOutputConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = openAiAudioOutputConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit format', () => {
    const value = { voice: 'test-value' } as never;
    const wire = openAiAudioOutputConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = openAiAudioOutputConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit voice', () => {
    const value = { format: { type: 'audio/pcm' } } as never;
    const wire = openAiAudioOutputConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = openAiAudioOutputConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
