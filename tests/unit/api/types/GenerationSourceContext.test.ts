import { describe, it, expect } from '@jest/globals';
import {
  generationSourceContext,
  generationSourceContextRequest,
  generationSourceContextResponse,
} from '../../../../src/api/types/GenerationSourceContext';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('GenerationSourceContext', () => {
  it('round-trips fully populated', () => {
    const value = {
      sourceType: 'generation',
      generationId: 'test-value',
      prompt: 'test-value',
      modelId: 'test-value',
      modelProvider: 'test-value',
      generationSessionId: 'test-value',
      sessionIterationId: 'test-value',
      modelParameters: { key: {} },
      extendVideo: {
        generationId: 'test-value',
        contentAssetId: 'test-value',
        templateNodeId: 'test-value',
        studioClip: {
          projectId: 'test-value',
          chapterId: 'test-value',
          clipType: 'video',
          clipId: 'test-value',
          blockId: 'test-value',
          previewUrl: 'test-value',
        },
      },
    } as never;
    const wire = generationSourceContextRequest.jsonOrThrow(value);
    const roundTripped = generationSourceContextResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit sourceType', () => {
    const value = {
      generationId: 'test-value',
      prompt: 'test-value',
      modelId: 'test-value',
      modelProvider: 'test-value',
      generationSessionId: 'test-value',
      sessionIterationId: 'test-value',
      modelParameters: { key: {} },
      extendVideo: {
        generationId: 'test-value',
        contentAssetId: 'test-value',
        templateNodeId: 'test-value',
        studioClip: {
          projectId: 'test-value',
          chapterId: 'test-value',
          clipType: 'video',
          clipId: 'test-value',
          blockId: 'test-value',
          previewUrl: 'test-value',
        },
      },
    } as never;
    const wire = generationSourceContextRequest.jsonOrThrow(value);
    const roundTripped = generationSourceContextResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit prompt', () => {
    const value = {
      sourceType: 'generation',
      generationId: 'test-value',
      modelId: 'test-value',
      modelProvider: 'test-value',
      generationSessionId: 'test-value',
      sessionIterationId: 'test-value',
      modelParameters: { key: {} },
      extendVideo: {
        generationId: 'test-value',
        contentAssetId: 'test-value',
        templateNodeId: 'test-value',
        studioClip: {
          projectId: 'test-value',
          chapterId: 'test-value',
          clipType: 'video',
          clipId: 'test-value',
          blockId: 'test-value',
          previewUrl: 'test-value',
        },
      },
    } as never;
    const wire = generationSourceContextRequest.jsonOrThrow(value);
    const roundTripped = generationSourceContextResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit modelProvider', () => {
    const value = {
      sourceType: 'generation',
      generationId: 'test-value',
      prompt: 'test-value',
      modelId: 'test-value',
      generationSessionId: 'test-value',
      sessionIterationId: 'test-value',
      modelParameters: { key: {} },
      extendVideo: {
        generationId: 'test-value',
        contentAssetId: 'test-value',
        templateNodeId: 'test-value',
        studioClip: {
          projectId: 'test-value',
          chapterId: 'test-value',
          clipType: 'video',
          clipId: 'test-value',
          blockId: 'test-value',
          previewUrl: 'test-value',
        },
      },
    } as never;
    const wire = generationSourceContextRequest.jsonOrThrow(value);
    const roundTripped = generationSourceContextResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit generationSessionId', () => {
    const value = {
      sourceType: 'generation',
      generationId: 'test-value',
      prompt: 'test-value',
      modelId: 'test-value',
      modelProvider: 'test-value',
      sessionIterationId: 'test-value',
      modelParameters: { key: {} },
      extendVideo: {
        generationId: 'test-value',
        contentAssetId: 'test-value',
        templateNodeId: 'test-value',
        studioClip: {
          projectId: 'test-value',
          chapterId: 'test-value',
          clipType: 'video',
          clipId: 'test-value',
          blockId: 'test-value',
          previewUrl: 'test-value',
        },
      },
    } as never;
    const wire = generationSourceContextRequest.jsonOrThrow(value);
    const roundTripped = generationSourceContextResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit sessionIterationId', () => {
    const value = {
      sourceType: 'generation',
      generationId: 'test-value',
      prompt: 'test-value',
      modelId: 'test-value',
      modelProvider: 'test-value',
      generationSessionId: 'test-value',
      modelParameters: { key: {} },
      extendVideo: {
        generationId: 'test-value',
        contentAssetId: 'test-value',
        templateNodeId: 'test-value',
        studioClip: {
          projectId: 'test-value',
          chapterId: 'test-value',
          clipType: 'video',
          clipId: 'test-value',
          blockId: 'test-value',
          previewUrl: 'test-value',
        },
      },
    } as never;
    const wire = generationSourceContextRequest.jsonOrThrow(value);
    const roundTripped = generationSourceContextResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit modelParameters', () => {
    const value = {
      sourceType: 'generation',
      generationId: 'test-value',
      prompt: 'test-value',
      modelId: 'test-value',
      modelProvider: 'test-value',
      generationSessionId: 'test-value',
      sessionIterationId: 'test-value',
      extendVideo: {
        generationId: 'test-value',
        contentAssetId: 'test-value',
        templateNodeId: 'test-value',
        studioClip: {
          projectId: 'test-value',
          chapterId: 'test-value',
          clipType: 'video',
          clipId: 'test-value',
          blockId: 'test-value',
          previewUrl: 'test-value',
        },
      },
    } as never;
    const wire = generationSourceContextRequest.jsonOrThrow(value);
    const roundTripped = generationSourceContextResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit extendVideo', () => {
    const value = {
      sourceType: 'generation',
      generationId: 'test-value',
      prompt: 'test-value',
      modelId: 'test-value',
      modelProvider: 'test-value',
      generationSessionId: 'test-value',
      sessionIterationId: 'test-value',
      modelParameters: { key: {} },
    } as never;
    const wire = generationSourceContextRequest.jsonOrThrow(value);
    const roundTripped = generationSourceContextResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string generationId', () => {
    const value = {
      sourceType: 'generation',
      generationId: 42,
      prompt: 'test-value',
      modelId: 'test-value',
      modelProvider: 'test-value',
      generationSessionId: 'test-value',
      sessionIterationId: 'test-value',
      modelParameters: { key: {} },
      extendVideo: {
        generationId: 'test-value',
        contentAssetId: 'test-value',
        templateNodeId: 'test-value',
        studioClip: {
          projectId: 'test-value',
          chapterId: 'test-value',
          clipType: 'video',
          clipId: 'test-value',
          blockId: 'test-value',
          previewUrl: 'test-value',
        },
      },
    } as unknown;
    expect(() => generationSourceContextRequest.jsonOrThrow(value)).toThrow();
  });
});
