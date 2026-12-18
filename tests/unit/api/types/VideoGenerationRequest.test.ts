import { describe, it, expect } from '@jest/globals';
import {
  videoGenerationRequest,
  videoGenerationRequestRequest,
  videoGenerationRequestResponse,
} from '../../../../src/api/types/VideoGenerationRequest';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('VideoGenerationRequest', () => {
  it('accepts branch: CreatifyAuroraRequest', () => {
    const value = {
      webhook: { type: 'all' },
      modelId: 'creatify-aurora',
      image: { type: 'generation', generationId: 'test-value' },
      audio: { type: 'generation', generationId: 'test-value' },
      resolution: '480p',
      guidanceScale: 0,
      audioGuidanceScale: 0,
    } as never;
    expect(() =>
      videoGenerationRequestResponse.parseOrThrow(videoGenerationRequestRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: CreatifyAurora2Request', () => {
    const value = {
      webhook: { type: 'all' },
      modelId: 'creatify-aurora-2',
      image: { type: 'generation', generationId: 'test-value' },
      audio: { type: 'generation', generationId: 'test-value' },
      resolution: '480p',
    } as never;
    expect(() =>
      videoGenerationRequestResponse.parseOrThrow(videoGenerationRequestRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: Veo31Request', () => {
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
      modelId: 'veo-3.1-generate-001',
    } as never;
    expect(() =>
      videoGenerationRequestResponse.parseOrThrow(videoGenerationRequestRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: Veo31FastRequest', () => {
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
      modelId: 'veo-3.1-fast-generate-001',
    } as never;
    expect(() =>
      videoGenerationRequestResponse.parseOrThrow(videoGenerationRequestRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: BytedanceSeedance2Request', () => {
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
      modelId: 'bytedance-seedance-v2',
      resolution: '480p',
    } as never;
    expect(() =>
      videoGenerationRequestResponse.parseOrThrow(videoGenerationRequestRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: BytedanceSeedance2FastRequest', () => {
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
      modelId: 'bytedance-seedance-v2-fast',
      resolution: '480p',
    } as never;
    expect(() =>
      videoGenerationRequestResponse.parseOrThrow(videoGenerationRequestRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: BytedanceSeedance2MiniRequest', () => {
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
      modelId: 'bytedance-seedance-v2-mini',
      resolution: '480p',
    } as never;
    expect(() =>
      videoGenerationRequestResponse.parseOrThrow(videoGenerationRequestRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: BytedanceSeedance25Request', () => {
    const value = {
      webhook: { type: 'all' },
      modelId: 'bytedance-seedance-v2.5',
      prompt: 'test-value',
      aspectRatio: 'auto',
      resolution: '480p',
      durationSecs: 4,
      generateAudio: true,
      startFrame: { type: 'generation', generationId: 'test-value' },
      endFrame: { type: 'generation', generationId: 'test-value' },
      images: [{ type: 'generation', generationId: 'test-value' }],
      videos: [{ type: 'generation', generationId: 'test-value' }],
      audios: [{ type: 'generation', generationId: 'test-value' }],
    } as never;
    expect(() =>
      videoGenerationRequestResponse.parseOrThrow(videoGenerationRequestRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
});
