import { describe, it, expect } from '@jest/globals';
import {
  veo31FastRequest,
  veo31FastRequestRequest,
  veo31FastRequestResponse,
} from '../../../../src/api/types/Veo31FastRequest';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('Veo31FastRequest', () => {
  it('round-trips fully populated', () => {
    const value = {
      webhook: { type: 'all' },
      prompt: 'test-value',
      negativePrompt: 'test-value',
      seed: 1,
      enhancePrompt: true,
      durationSecs: 4,
      aspectRatio: '16:9',
      resolution: '720p',
      generateAudio: true,
      startFrame: { type: 'generation', generationId: 'test-value' },
      endFrame: { type: 'generation', generationId: 'test-value' },
      images: [{ image: { type: 'generation', generationId: 'test-value' }, role: 'subject' }],
    } as never;
    const wire = veo31FastRequestRequest.jsonOrThrow(value);
    const roundTripped = veo31FastRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit webhook', () => {
    const value = {
      prompt: 'test-value',
      negativePrompt: 'test-value',
      seed: 1,
      enhancePrompt: true,
      durationSecs: 4,
      aspectRatio: '16:9',
      resolution: '720p',
      generateAudio: true,
      startFrame: { type: 'generation', generationId: 'test-value' },
      endFrame: { type: 'generation', generationId: 'test-value' },
      images: [{ image: { type: 'generation', generationId: 'test-value' }, role: 'subject' }],
    } as never;
    const wire = veo31FastRequestRequest.jsonOrThrow(value);
    const roundTripped = veo31FastRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit negativePrompt', () => {
    const value = {
      webhook: { type: 'all' },
      prompt: 'test-value',
      seed: 1,
      enhancePrompt: true,
      durationSecs: 4,
      aspectRatio: '16:9',
      resolution: '720p',
      generateAudio: true,
      startFrame: { type: 'generation', generationId: 'test-value' },
      endFrame: { type: 'generation', generationId: 'test-value' },
      images: [{ image: { type: 'generation', generationId: 'test-value' }, role: 'subject' }],
    } as never;
    const wire = veo31FastRequestRequest.jsonOrThrow(value);
    const roundTripped = veo31FastRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit seed', () => {
    const value = {
      webhook: { type: 'all' },
      prompt: 'test-value',
      negativePrompt: 'test-value',
      enhancePrompt: true,
      durationSecs: 4,
      aspectRatio: '16:9',
      resolution: '720p',
      generateAudio: true,
      startFrame: { type: 'generation', generationId: 'test-value' },
      endFrame: { type: 'generation', generationId: 'test-value' },
      images: [{ image: { type: 'generation', generationId: 'test-value' }, role: 'subject' }],
    } as never;
    const wire = veo31FastRequestRequest.jsonOrThrow(value);
    const roundTripped = veo31FastRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit enhancePrompt', () => {
    const value = {
      webhook: { type: 'all' },
      prompt: 'test-value',
      negativePrompt: 'test-value',
      seed: 1,
      durationSecs: 4,
      aspectRatio: '16:9',
      resolution: '720p',
      generateAudio: true,
      startFrame: { type: 'generation', generationId: 'test-value' },
      endFrame: { type: 'generation', generationId: 'test-value' },
      images: [{ image: { type: 'generation', generationId: 'test-value' }, role: 'subject' }],
    } as never;
    const wire = veo31FastRequestRequest.jsonOrThrow(value);
    const roundTripped = veo31FastRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit durationSecs', () => {
    const value = {
      webhook: { type: 'all' },
      prompt: 'test-value',
      negativePrompt: 'test-value',
      seed: 1,
      enhancePrompt: true,
      aspectRatio: '16:9',
      resolution: '720p',
      generateAudio: true,
      startFrame: { type: 'generation', generationId: 'test-value' },
      endFrame: { type: 'generation', generationId: 'test-value' },
      images: [{ image: { type: 'generation', generationId: 'test-value' }, role: 'subject' }],
    } as never;
    const wire = veo31FastRequestRequest.jsonOrThrow(value);
    const roundTripped = veo31FastRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit aspectRatio', () => {
    const value = {
      webhook: { type: 'all' },
      prompt: 'test-value',
      negativePrompt: 'test-value',
      seed: 1,
      enhancePrompt: true,
      durationSecs: 4,
      resolution: '720p',
      generateAudio: true,
      startFrame: { type: 'generation', generationId: 'test-value' },
      endFrame: { type: 'generation', generationId: 'test-value' },
      images: [{ image: { type: 'generation', generationId: 'test-value' }, role: 'subject' }],
    } as never;
    const wire = veo31FastRequestRequest.jsonOrThrow(value);
    const roundTripped = veo31FastRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit resolution', () => {
    const value = {
      webhook: { type: 'all' },
      prompt: 'test-value',
      negativePrompt: 'test-value',
      seed: 1,
      enhancePrompt: true,
      durationSecs: 4,
      aspectRatio: '16:9',
      generateAudio: true,
      startFrame: { type: 'generation', generationId: 'test-value' },
      endFrame: { type: 'generation', generationId: 'test-value' },
      images: [{ image: { type: 'generation', generationId: 'test-value' }, role: 'subject' }],
    } as never;
    const wire = veo31FastRequestRequest.jsonOrThrow(value);
    const roundTripped = veo31FastRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit generateAudio', () => {
    const value = {
      webhook: { type: 'all' },
      prompt: 'test-value',
      negativePrompt: 'test-value',
      seed: 1,
      enhancePrompt: true,
      durationSecs: 4,
      aspectRatio: '16:9',
      resolution: '720p',
      startFrame: { type: 'generation', generationId: 'test-value' },
      endFrame: { type: 'generation', generationId: 'test-value' },
      images: [{ image: { type: 'generation', generationId: 'test-value' }, role: 'subject' }],
    } as never;
    const wire = veo31FastRequestRequest.jsonOrThrow(value);
    const roundTripped = veo31FastRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit startFrame', () => {
    const value = {
      webhook: { type: 'all' },
      prompt: 'test-value',
      negativePrompt: 'test-value',
      seed: 1,
      enhancePrompt: true,
      durationSecs: 4,
      aspectRatio: '16:9',
      resolution: '720p',
      generateAudio: true,
      endFrame: { type: 'generation', generationId: 'test-value' },
      images: [{ image: { type: 'generation', generationId: 'test-value' }, role: 'subject' }],
    } as never;
    const wire = veo31FastRequestRequest.jsonOrThrow(value);
    const roundTripped = veo31FastRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit endFrame', () => {
    const value = {
      webhook: { type: 'all' },
      prompt: 'test-value',
      negativePrompt: 'test-value',
      seed: 1,
      enhancePrompt: true,
      durationSecs: 4,
      aspectRatio: '16:9',
      resolution: '720p',
      generateAudio: true,
      startFrame: { type: 'generation', generationId: 'test-value' },
      images: [{ image: { type: 'generation', generationId: 'test-value' }, role: 'subject' }],
    } as never;
    const wire = veo31FastRequestRequest.jsonOrThrow(value);
    const roundTripped = veo31FastRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit images', () => {
    const value = {
      webhook: { type: 'all' },
      prompt: 'test-value',
      negativePrompt: 'test-value',
      seed: 1,
      enhancePrompt: true,
      durationSecs: 4,
      aspectRatio: '16:9',
      resolution: '720p',
      generateAudio: true,
      startFrame: { type: 'generation', generationId: 'test-value' },
      endFrame: { type: 'generation', generationId: 'test-value' },
    } as never;
    const wire = veo31FastRequestRequest.jsonOrThrow(value);
    const roundTripped = veo31FastRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string prompt', () => {
    const value = {
      webhook: { type: 'all' },
      prompt: 42,
      negativePrompt: 'test-value',
      seed: 1,
      enhancePrompt: true,
      durationSecs: 4,
      aspectRatio: '16:9',
      resolution: '720p',
      generateAudio: true,
      startFrame: { type: 'generation', generationId: 'test-value' },
      endFrame: { type: 'generation', generationId: 'test-value' },
      images: [{ image: { type: 'generation', generationId: 'test-value' }, role: 'subject' }],
    } as unknown;
    expect(() => veo31FastRequestRequest.jsonOrThrow(value)).toThrow();
  });
});
