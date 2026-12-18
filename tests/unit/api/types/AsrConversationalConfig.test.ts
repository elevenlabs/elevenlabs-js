import { describe, it, expect } from '@jest/globals';
import {
  asrConversationalConfig,
  asrConversationalConfigRequest,
  asrConversationalConfigResponse,
} from '../../../../src/api/types/AsrConversationalConfig';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('AsrConversationalConfig', () => {
  it('round-trips fully populated', () => {
    const value = {
      quality: 'high',
      provider: 'elevenlabs',
      userInputAudioFormat: 'pcm_8000',
      keywords: ['test-value'],
    } as never;
    const wire = asrConversationalConfigRequest.jsonOrThrow(value);
    const roundTripped = asrConversationalConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit quality', () => {
    const value = {
      provider: 'elevenlabs',
      userInputAudioFormat: 'pcm_8000',
      keywords: ['test-value'],
    } as never;
    const wire = asrConversationalConfigRequest.jsonOrThrow(value);
    const roundTripped = asrConversationalConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit provider', () => {
    const value = {
      quality: 'high',
      userInputAudioFormat: 'pcm_8000',
      keywords: ['test-value'],
    } as never;
    const wire = asrConversationalConfigRequest.jsonOrThrow(value);
    const roundTripped = asrConversationalConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit userInputAudioFormat', () => {
    const value = { quality: 'high', provider: 'elevenlabs', keywords: ['test-value'] } as never;
    const wire = asrConversationalConfigRequest.jsonOrThrow(value);
    const roundTripped = asrConversationalConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit keywords', () => {
    const value = {
      quality: 'high',
      provider: 'elevenlabs',
      userInputAudioFormat: 'pcm_8000',
    } as never;
    const wire = asrConversationalConfigRequest.jsonOrThrow(value);
    const roundTripped = asrConversationalConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
