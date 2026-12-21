import { describe, it, expect } from '@jest/globals';
import {
  bytedanceSeedance2MiniRequest,
  bytedanceSeedance2MiniRequestRequest,
  bytedanceSeedance2MiniRequestResponse,
} from '../../../../src/api/types/BytedanceSeedance2MiniRequest';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('BytedanceSeedance2MiniRequest', () => {
  it('round-trips fully populated', () => {
    const value = {
      webhook: { type: 'all' },
      prompt: 'test-value',
      aspectRatio: 'auto',
      durationSecs: 4,
      seed: 1,
      generateAudio: true,
      startFrame: { type: 'generation', generationId: 'test-value' },
      endFrame: { type: 'generation', generationId: 'test-value' },
      images: [{ type: 'generation', generationId: 'test-value' }],
      videos: [{ type: 'generation', generationId: 'test-value' }],
      audios: [{ type: 'generation', generationId: 'test-value' }],
      resolution: '480p',
    } as never;
    const wire = bytedanceSeedance2MiniRequestRequest.jsonOrThrow(value);
    const roundTripped = bytedanceSeedance2MiniRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit webhook', () => {
    const value = {
      prompt: 'test-value',
      aspectRatio: 'auto',
      durationSecs: 4,
      seed: 1,
      generateAudio: true,
      startFrame: { type: 'generation', generationId: 'test-value' },
      endFrame: { type: 'generation', generationId: 'test-value' },
      images: [{ type: 'generation', generationId: 'test-value' }],
      videos: [{ type: 'generation', generationId: 'test-value' }],
      audios: [{ type: 'generation', generationId: 'test-value' }],
      resolution: '480p',
    } as never;
    const wire = bytedanceSeedance2MiniRequestRequest.jsonOrThrow(value);
    const roundTripped = bytedanceSeedance2MiniRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit aspectRatio', () => {
    const value = {
      webhook: { type: 'all' },
      prompt: 'test-value',
      durationSecs: 4,
      seed: 1,
      generateAudio: true,
      startFrame: { type: 'generation', generationId: 'test-value' },
      endFrame: { type: 'generation', generationId: 'test-value' },
      images: [{ type: 'generation', generationId: 'test-value' }],
      videos: [{ type: 'generation', generationId: 'test-value' }],
      audios: [{ type: 'generation', generationId: 'test-value' }],
      resolution: '480p',
    } as never;
    const wire = bytedanceSeedance2MiniRequestRequest.jsonOrThrow(value);
    const roundTripped = bytedanceSeedance2MiniRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit durationSecs', () => {
    const value = {
      webhook: { type: 'all' },
      prompt: 'test-value',
      aspectRatio: 'auto',
      seed: 1,
      generateAudio: true,
      startFrame: { type: 'generation', generationId: 'test-value' },
      endFrame: { type: 'generation', generationId: 'test-value' },
      images: [{ type: 'generation', generationId: 'test-value' }],
      videos: [{ type: 'generation', generationId: 'test-value' }],
      audios: [{ type: 'generation', generationId: 'test-value' }],
      resolution: '480p',
    } as never;
    const wire = bytedanceSeedance2MiniRequestRequest.jsonOrThrow(value);
    const roundTripped = bytedanceSeedance2MiniRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit seed', () => {
    const value = {
      webhook: { type: 'all' },
      prompt: 'test-value',
      aspectRatio: 'auto',
      durationSecs: 4,
      generateAudio: true,
      startFrame: { type: 'generation', generationId: 'test-value' },
      endFrame: { type: 'generation', generationId: 'test-value' },
      images: [{ type: 'generation', generationId: 'test-value' }],
      videos: [{ type: 'generation', generationId: 'test-value' }],
      audios: [{ type: 'generation', generationId: 'test-value' }],
      resolution: '480p',
    } as never;
    const wire = bytedanceSeedance2MiniRequestRequest.jsonOrThrow(value);
    const roundTripped = bytedanceSeedance2MiniRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit generateAudio', () => {
    const value = {
      webhook: { type: 'all' },
      prompt: 'test-value',
      aspectRatio: 'auto',
      durationSecs: 4,
      seed: 1,
      startFrame: { type: 'generation', generationId: 'test-value' },
      endFrame: { type: 'generation', generationId: 'test-value' },
      images: [{ type: 'generation', generationId: 'test-value' }],
      videos: [{ type: 'generation', generationId: 'test-value' }],
      audios: [{ type: 'generation', generationId: 'test-value' }],
      resolution: '480p',
    } as never;
    const wire = bytedanceSeedance2MiniRequestRequest.jsonOrThrow(value);
    const roundTripped = bytedanceSeedance2MiniRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit startFrame', () => {
    const value = {
      webhook: { type: 'all' },
      prompt: 'test-value',
      aspectRatio: 'auto',
      durationSecs: 4,
      seed: 1,
      generateAudio: true,
      endFrame: { type: 'generation', generationId: 'test-value' },
      images: [{ type: 'generation', generationId: 'test-value' }],
      videos: [{ type: 'generation', generationId: 'test-value' }],
      audios: [{ type: 'generation', generationId: 'test-value' }],
      resolution: '480p',
    } as never;
    const wire = bytedanceSeedance2MiniRequestRequest.jsonOrThrow(value);
    const roundTripped = bytedanceSeedance2MiniRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit endFrame', () => {
    const value = {
      webhook: { type: 'all' },
      prompt: 'test-value',
      aspectRatio: 'auto',
      durationSecs: 4,
      seed: 1,
      generateAudio: true,
      startFrame: { type: 'generation', generationId: 'test-value' },
      images: [{ type: 'generation', generationId: 'test-value' }],
      videos: [{ type: 'generation', generationId: 'test-value' }],
      audios: [{ type: 'generation', generationId: 'test-value' }],
      resolution: '480p',
    } as never;
    const wire = bytedanceSeedance2MiniRequestRequest.jsonOrThrow(value);
    const roundTripped = bytedanceSeedance2MiniRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit images', () => {
    const value = {
      webhook: { type: 'all' },
      prompt: 'test-value',
      aspectRatio: 'auto',
      durationSecs: 4,
      seed: 1,
      generateAudio: true,
      startFrame: { type: 'generation', generationId: 'test-value' },
      endFrame: { type: 'generation', generationId: 'test-value' },
      videos: [{ type: 'generation', generationId: 'test-value' }],
      audios: [{ type: 'generation', generationId: 'test-value' }],
      resolution: '480p',
    } as never;
    const wire = bytedanceSeedance2MiniRequestRequest.jsonOrThrow(value);
    const roundTripped = bytedanceSeedance2MiniRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit videos', () => {
    const value = {
      webhook: { type: 'all' },
      prompt: 'test-value',
      aspectRatio: 'auto',
      durationSecs: 4,
      seed: 1,
      generateAudio: true,
      startFrame: { type: 'generation', generationId: 'test-value' },
      endFrame: { type: 'generation', generationId: 'test-value' },
      images: [{ type: 'generation', generationId: 'test-value' }],
      audios: [{ type: 'generation', generationId: 'test-value' }],
      resolution: '480p',
    } as never;
    const wire = bytedanceSeedance2MiniRequestRequest.jsonOrThrow(value);
    const roundTripped = bytedanceSeedance2MiniRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit audios', () => {
    const value = {
      webhook: { type: 'all' },
      prompt: 'test-value',
      aspectRatio: 'auto',
      durationSecs: 4,
      seed: 1,
      generateAudio: true,
      startFrame: { type: 'generation', generationId: 'test-value' },
      endFrame: { type: 'generation', generationId: 'test-value' },
      images: [{ type: 'generation', generationId: 'test-value' }],
      videos: [{ type: 'generation', generationId: 'test-value' }],
      resolution: '480p',
    } as never;
    const wire = bytedanceSeedance2MiniRequestRequest.jsonOrThrow(value);
    const roundTripped = bytedanceSeedance2MiniRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit resolution', () => {
    const value = {
      webhook: { type: 'all' },
      prompt: 'test-value',
      aspectRatio: 'auto',
      durationSecs: 4,
      seed: 1,
      generateAudio: true,
      startFrame: { type: 'generation', generationId: 'test-value' },
      endFrame: { type: 'generation', generationId: 'test-value' },
      images: [{ type: 'generation', generationId: 'test-value' }],
      videos: [{ type: 'generation', generationId: 'test-value' }],
      audios: [{ type: 'generation', generationId: 'test-value' }],
    } as never;
    const wire = bytedanceSeedance2MiniRequestRequest.jsonOrThrow(value);
    const roundTripped = bytedanceSeedance2MiniRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string prompt', () => {
    const value = {
      webhook: { type: 'all' },
      prompt: 42,
      aspectRatio: 'auto',
      durationSecs: 4,
      seed: 1,
      generateAudio: true,
      startFrame: { type: 'generation', generationId: 'test-value' },
      endFrame: { type: 'generation', generationId: 'test-value' },
      images: [{ type: 'generation', generationId: 'test-value' }],
      videos: [{ type: 'generation', generationId: 'test-value' }],
      audios: [{ type: 'generation', generationId: 'test-value' }],
      resolution: '480p',
    } as unknown;
    expect(() => bytedanceSeedance2MiniRequestRequest.jsonOrThrow(value)).toThrow();
  });
});
