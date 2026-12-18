import { describe, it, expect } from '@jest/globals';
import {
  createSoundEffectRequest,
  createSoundEffectRequestRequest,
  createSoundEffectRequestResponse,
} from '../../../../../../src/api/resources/textToSoundEffects/types/CreateSoundEffectRequest';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('CreateSoundEffectRequest', () => {
  it('round-trips fully populated', () => {
    const value = {
      text: 'test-value',
      loop: true,
      durationSeconds: 1,
      promptInfluence: 1,
      modelId: 'eleven_text_to_sound_v2',
    } as never;
    const wire = createSoundEffectRequestRequest.jsonOrThrow(value);
    const roundTripped = createSoundEffectRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit loop', () => {
    const value = {
      text: 'test-value',
      durationSeconds: 1,
      promptInfluence: 1,
      modelId: 'eleven_text_to_sound_v2',
    } as never;
    const wire = createSoundEffectRequestRequest.jsonOrThrow(value);
    const roundTripped = createSoundEffectRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit durationSeconds', () => {
    const value = {
      text: 'test-value',
      loop: true,
      promptInfluence: 1,
      modelId: 'eleven_text_to_sound_v2',
    } as never;
    const wire = createSoundEffectRequestRequest.jsonOrThrow(value);
    const roundTripped = createSoundEffectRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit promptInfluence', () => {
    const value = {
      text: 'test-value',
      loop: true,
      durationSeconds: 1,
      modelId: 'eleven_text_to_sound_v2',
    } as never;
    const wire = createSoundEffectRequestRequest.jsonOrThrow(value);
    const roundTripped = createSoundEffectRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit modelId', () => {
    const value = {
      text: 'test-value',
      loop: true,
      durationSeconds: 1,
      promptInfluence: 1,
    } as never;
    const wire = createSoundEffectRequestRequest.jsonOrThrow(value);
    const roundTripped = createSoundEffectRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string text', () => {
    const value = {
      text: 42,
      loop: true,
      durationSeconds: 1,
      promptInfluence: 1,
      modelId: 'eleven_text_to_sound_v2',
    } as unknown;
    expect(() => createSoundEffectRequestRequest.jsonOrThrow(value)).toThrow();
  });
});
