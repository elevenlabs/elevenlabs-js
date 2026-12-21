import { describe, it, expect } from '@jest/globals';
import {
  imageGenerationRequest,
  imageGenerationRequestRequest,
  imageGenerationRequestResponse,
} from '../../../../src/api/types/ImageGenerationRequest';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ImageGenerationRequest', () => {
  it('accepts branch: GptImage1Request', () => {
    const value = {
      webhook: { type: 'all' },
      prompt: 'test-value',
      images: [{ type: 'generation', generationId: 'test-value' }],
      mask: { type: 'generation', generationId: 'test-value' },
      quality: 'low',
      background: 'transparent',
      aspectRatio: '1:1',
      modelId: 'gpt-image-1',
    } as never;
    expect(() =>
      imageGenerationRequestResponse.parseOrThrow(imageGenerationRequestRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: GptImage15Request', () => {
    const value = {
      webhook: { type: 'all' },
      prompt: 'test-value',
      images: [{ type: 'generation', generationId: 'test-value' }],
      mask: { type: 'generation', generationId: 'test-value' },
      quality: 'low',
      background: 'transparent',
      aspectRatio: '1:1',
      modelId: 'gpt-image-1.5',
    } as never;
    expect(() =>
      imageGenerationRequestResponse.parseOrThrow(imageGenerationRequestRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: GptImage2Request', () => {
    const value = {
      webhook: { type: 'all' },
      prompt: 'test-value',
      images: [{ type: 'generation', generationId: 'test-value' }],
      mask: { type: 'generation', generationId: 'test-value' },
      quality: 'low',
      modelId: 'gpt-image-2',
      aspectRatio: 'auto',
      resolution: '1K',
    } as never;
    expect(() =>
      imageGenerationRequestResponse.parseOrThrow(imageGenerationRequestRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: GptImage25SunburstRequest', () => {
    const value = {
      webhook: { type: 'all' },
      prompt: 'test-value',
      images: [{ type: 'generation', generationId: 'test-value' }],
      mask: { type: 'generation', generationId: 'test-value' },
      quality: 'low',
      aspectRatio: 'auto',
      resolution: '1K',
      background: 'transparent',
      modelId: 'gpt-image-2.5-sunburst',
    } as never;
    expect(() =>
      imageGenerationRequestResponse.parseOrThrow(imageGenerationRequestRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: GptImage25FlareRequest', () => {
    const value = {
      webhook: { type: 'all' },
      prompt: 'test-value',
      images: [{ type: 'generation', generationId: 'test-value' }],
      mask: { type: 'generation', generationId: 'test-value' },
      quality: 'low',
      aspectRatio: 'auto',
      resolution: '1K',
      background: 'transparent',
      modelId: 'gpt-image-2.5-flare',
    } as never;
    expect(() =>
      imageGenerationRequestResponse.parseOrThrow(imageGenerationRequestRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: GptImage26SunburstRequest', () => {
    const value = {
      webhook: { type: 'all' },
      prompt: 'test-value',
      images: [{ type: 'generation', generationId: 'test-value' }],
      mask: { type: 'generation', generationId: 'test-value' },
      quality: 'low',
      aspectRatio: 'auto',
      resolution: '1K',
      background: 'transparent',
      modelId: 'gpt-image-2.6-sunburst',
    } as never;
    expect(() =>
      imageGenerationRequestResponse.parseOrThrow(imageGenerationRequestRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: GptImage26FlareRequest', () => {
    const value = {
      webhook: { type: 'all' },
      prompt: 'test-value',
      images: [{ type: 'generation', generationId: 'test-value' }],
      mask: { type: 'generation', generationId: 'test-value' },
      quality: 'low',
      aspectRatio: 'auto',
      resolution: '1K',
      background: 'transparent',
      modelId: 'gpt-image-2.6-flare',
    } as never;
    expect(() =>
      imageGenerationRequestResponse.parseOrThrow(imageGenerationRequestRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: Gemini25FlashImageRequest', () => {
    const value = {
      webhook: { type: 'all' },
      prompt: 'test-value',
      modelId: 'gemini-2.5-flash-image',
      images: [{ type: 'generation', generationId: 'test-value' }],
      aspectRatio: 'auto',
    } as never;
    expect(() =>
      imageGenerationRequestResponse.parseOrThrow(imageGenerationRequestRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: Gemini3ProImageRequest', () => {
    const value = {
      webhook: { type: 'all' },
      prompt: 'test-value',
      modelId: 'gemini-3-pro-image',
      images: [{ type: 'generation', generationId: 'test-value' }],
      aspectRatio: 'auto',
      resolution: '1K',
    } as never;
    expect(() =>
      imageGenerationRequestResponse.parseOrThrow(imageGenerationRequestRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: Gemini31FlashImageRequest', () => {
    const value = {
      webhook: { type: 'all' },
      prompt: 'test-value',
      modelId: 'gemini-3.1-flash-image',
      images: [{ type: 'generation', generationId: 'test-value' }],
      aspectRatio: 'auto',
      resolution: '512',
    } as never;
    expect(() =>
      imageGenerationRequestResponse.parseOrThrow(imageGenerationRequestRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: Gemini31FlashLiteImageRequest', () => {
    const value = {
      webhook: { type: 'all' },
      prompt: 'test-value',
      modelId: 'gemini-3.1-flash-lite-image',
      images: [{ type: 'generation', generationId: 'test-value' }],
      aspectRatio: 'auto',
      resolution: '1K',
    } as never;
    expect(() =>
      imageGenerationRequestResponse.parseOrThrow(imageGenerationRequestRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: BytedanceSeedream5LiteRequest', () => {
    const value = {
      webhook: { type: 'all' },
      prompt: 'test-value',
      images: [{ type: 'generation', generationId: 'test-value' }],
      aspectRatio: 'auto',
      seed: 1,
      modelId: 'bytedance-seedream-5-lite',
      resolution: '2K',
    } as never;
    expect(() =>
      imageGenerationRequestResponse.parseOrThrow(imageGenerationRequestRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: BytedanceSeedream5ProRequest', () => {
    const value = {
      webhook: { type: 'all' },
      prompt: 'test-value',
      images: [{ type: 'generation', generationId: 'test-value' }],
      aspectRatio: 'auto',
      seed: 1,
      modelId: 'bytedance-seedream-5-pro',
      resolution: '1K',
    } as never;
    expect(() =>
      imageGenerationRequestResponse.parseOrThrow(imageGenerationRequestRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
});
