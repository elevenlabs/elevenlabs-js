import { describe, it, expect } from '@jest/globals';
import {
  ttsConversationalConfigWorkflowOverrideOutput,
  ttsConversationalConfigWorkflowOverrideOutputRequest,
  ttsConversationalConfigWorkflowOverrideOutputResponse,
} from '../../../../src/api/types/TtsConversationalConfigWorkflowOverrideOutput';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('TtsConversationalConfigWorkflowOverrideOutput', () => {
  it('round-trips fully populated', () => {
    const value = {
      modelId: 'eleven_turbo_v2',
      voiceId: 'test-value',
      supportedVoices: [
        {
          label: 'test-value',
          voiceId: 'test-value',
          description: 'test-value',
          language: 'test-value',
          modelFamily: 'turbo',
          optimizeStreamingLatency: 0,
          stability: 0,
          speed: 0.7,
          similarityBoost: 0,
          cloneStrength: 0,
          gainDb: -12,
        },
      ],
      expressiveMode: true,
      suggestedAudioTags: [{ tag: 'test-value', description: 'test-value' }],
      agentOutputAudioFormat: 'pcm_8000',
      optimizeStreamingLatency: 0,
      stability: 1,
      speed: 1,
      similarityBoost: 1,
      cloneStrength: 1,
      gainDb: 1,
      textNormalisationType: 'system_prompt',
      pronunciationDictionaryLocators: [
        { pronunciationDictionaryId: 'test-value', versionId: 'test-value' },
      ],
      enablePhonemeTags: true,
      audioEffects: {
        filterPresetId: 'test-value',
        distance: 0,
        environmentId: 'test-value',
        backgroundNoiseId: 'test-value',
        sendLevel: 0,
        pan: -1,
      },
    } as never;
    const wire = ttsConversationalConfigWorkflowOverrideOutputRequest.jsonOrThrow(value);
    const roundTripped = ttsConversationalConfigWorkflowOverrideOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit modelId', () => {
    const value = {
      voiceId: 'test-value',
      supportedVoices: [
        {
          label: 'test-value',
          voiceId: 'test-value',
          description: 'test-value',
          language: 'test-value',
          modelFamily: 'turbo',
          optimizeStreamingLatency: 0,
          stability: 0,
          speed: 0.7,
          similarityBoost: 0,
          cloneStrength: 0,
          gainDb: -12,
        },
      ],
      expressiveMode: true,
      suggestedAudioTags: [{ tag: 'test-value', description: 'test-value' }],
      agentOutputAudioFormat: 'pcm_8000',
      optimizeStreamingLatency: 0,
      stability: 1,
      speed: 1,
      similarityBoost: 1,
      cloneStrength: 1,
      gainDb: 1,
      textNormalisationType: 'system_prompt',
      pronunciationDictionaryLocators: [
        { pronunciationDictionaryId: 'test-value', versionId: 'test-value' },
      ],
      enablePhonemeTags: true,
      audioEffects: {
        filterPresetId: 'test-value',
        distance: 0,
        environmentId: 'test-value',
        backgroundNoiseId: 'test-value',
        sendLevel: 0,
        pan: -1,
      },
    } as never;
    const wire = ttsConversationalConfigWorkflowOverrideOutputRequest.jsonOrThrow(value);
    const roundTripped = ttsConversationalConfigWorkflowOverrideOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit voiceId', () => {
    const value = {
      modelId: 'eleven_turbo_v2',
      supportedVoices: [
        {
          label: 'test-value',
          voiceId: 'test-value',
          description: 'test-value',
          language: 'test-value',
          modelFamily: 'turbo',
          optimizeStreamingLatency: 0,
          stability: 0,
          speed: 0.7,
          similarityBoost: 0,
          cloneStrength: 0,
          gainDb: -12,
        },
      ],
      expressiveMode: true,
      suggestedAudioTags: [{ tag: 'test-value', description: 'test-value' }],
      agentOutputAudioFormat: 'pcm_8000',
      optimizeStreamingLatency: 0,
      stability: 1,
      speed: 1,
      similarityBoost: 1,
      cloneStrength: 1,
      gainDb: 1,
      textNormalisationType: 'system_prompt',
      pronunciationDictionaryLocators: [
        { pronunciationDictionaryId: 'test-value', versionId: 'test-value' },
      ],
      enablePhonemeTags: true,
      audioEffects: {
        filterPresetId: 'test-value',
        distance: 0,
        environmentId: 'test-value',
        backgroundNoiseId: 'test-value',
        sendLevel: 0,
        pan: -1,
      },
    } as never;
    const wire = ttsConversationalConfigWorkflowOverrideOutputRequest.jsonOrThrow(value);
    const roundTripped = ttsConversationalConfigWorkflowOverrideOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit supportedVoices', () => {
    const value = {
      modelId: 'eleven_turbo_v2',
      voiceId: 'test-value',
      expressiveMode: true,
      suggestedAudioTags: [{ tag: 'test-value', description: 'test-value' }],
      agentOutputAudioFormat: 'pcm_8000',
      optimizeStreamingLatency: 0,
      stability: 1,
      speed: 1,
      similarityBoost: 1,
      cloneStrength: 1,
      gainDb: 1,
      textNormalisationType: 'system_prompt',
      pronunciationDictionaryLocators: [
        { pronunciationDictionaryId: 'test-value', versionId: 'test-value' },
      ],
      enablePhonemeTags: true,
      audioEffects: {
        filterPresetId: 'test-value',
        distance: 0,
        environmentId: 'test-value',
        backgroundNoiseId: 'test-value',
        sendLevel: 0,
        pan: -1,
      },
    } as never;
    const wire = ttsConversationalConfigWorkflowOverrideOutputRequest.jsonOrThrow(value);
    const roundTripped = ttsConversationalConfigWorkflowOverrideOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit expressiveMode', () => {
    const value = {
      modelId: 'eleven_turbo_v2',
      voiceId: 'test-value',
      supportedVoices: [
        {
          label: 'test-value',
          voiceId: 'test-value',
          description: 'test-value',
          language: 'test-value',
          modelFamily: 'turbo',
          optimizeStreamingLatency: 0,
          stability: 0,
          speed: 0.7,
          similarityBoost: 0,
          cloneStrength: 0,
          gainDb: -12,
        },
      ],
      suggestedAudioTags: [{ tag: 'test-value', description: 'test-value' }],
      agentOutputAudioFormat: 'pcm_8000',
      optimizeStreamingLatency: 0,
      stability: 1,
      speed: 1,
      similarityBoost: 1,
      cloneStrength: 1,
      gainDb: 1,
      textNormalisationType: 'system_prompt',
      pronunciationDictionaryLocators: [
        { pronunciationDictionaryId: 'test-value', versionId: 'test-value' },
      ],
      enablePhonemeTags: true,
      audioEffects: {
        filterPresetId: 'test-value',
        distance: 0,
        environmentId: 'test-value',
        backgroundNoiseId: 'test-value',
        sendLevel: 0,
        pan: -1,
      },
    } as never;
    const wire = ttsConversationalConfigWorkflowOverrideOutputRequest.jsonOrThrow(value);
    const roundTripped = ttsConversationalConfigWorkflowOverrideOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit suggestedAudioTags', () => {
    const value = {
      modelId: 'eleven_turbo_v2',
      voiceId: 'test-value',
      supportedVoices: [
        {
          label: 'test-value',
          voiceId: 'test-value',
          description: 'test-value',
          language: 'test-value',
          modelFamily: 'turbo',
          optimizeStreamingLatency: 0,
          stability: 0,
          speed: 0.7,
          similarityBoost: 0,
          cloneStrength: 0,
          gainDb: -12,
        },
      ],
      expressiveMode: true,
      agentOutputAudioFormat: 'pcm_8000',
      optimizeStreamingLatency: 0,
      stability: 1,
      speed: 1,
      similarityBoost: 1,
      cloneStrength: 1,
      gainDb: 1,
      textNormalisationType: 'system_prompt',
      pronunciationDictionaryLocators: [
        { pronunciationDictionaryId: 'test-value', versionId: 'test-value' },
      ],
      enablePhonemeTags: true,
      audioEffects: {
        filterPresetId: 'test-value',
        distance: 0,
        environmentId: 'test-value',
        backgroundNoiseId: 'test-value',
        sendLevel: 0,
        pan: -1,
      },
    } as never;
    const wire = ttsConversationalConfigWorkflowOverrideOutputRequest.jsonOrThrow(value);
    const roundTripped = ttsConversationalConfigWorkflowOverrideOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit agentOutputAudioFormat', () => {
    const value = {
      modelId: 'eleven_turbo_v2',
      voiceId: 'test-value',
      supportedVoices: [
        {
          label: 'test-value',
          voiceId: 'test-value',
          description: 'test-value',
          language: 'test-value',
          modelFamily: 'turbo',
          optimizeStreamingLatency: 0,
          stability: 0,
          speed: 0.7,
          similarityBoost: 0,
          cloneStrength: 0,
          gainDb: -12,
        },
      ],
      expressiveMode: true,
      suggestedAudioTags: [{ tag: 'test-value', description: 'test-value' }],
      optimizeStreamingLatency: 0,
      stability: 1,
      speed: 1,
      similarityBoost: 1,
      cloneStrength: 1,
      gainDb: 1,
      textNormalisationType: 'system_prompt',
      pronunciationDictionaryLocators: [
        { pronunciationDictionaryId: 'test-value', versionId: 'test-value' },
      ],
      enablePhonemeTags: true,
      audioEffects: {
        filterPresetId: 'test-value',
        distance: 0,
        environmentId: 'test-value',
        backgroundNoiseId: 'test-value',
        sendLevel: 0,
        pan: -1,
      },
    } as never;
    const wire = ttsConversationalConfigWorkflowOverrideOutputRequest.jsonOrThrow(value);
    const roundTripped = ttsConversationalConfigWorkflowOverrideOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit optimizeStreamingLatency', () => {
    const value = {
      modelId: 'eleven_turbo_v2',
      voiceId: 'test-value',
      supportedVoices: [
        {
          label: 'test-value',
          voiceId: 'test-value',
          description: 'test-value',
          language: 'test-value',
          modelFamily: 'turbo',
          optimizeStreamingLatency: 0,
          stability: 0,
          speed: 0.7,
          similarityBoost: 0,
          cloneStrength: 0,
          gainDb: -12,
        },
      ],
      expressiveMode: true,
      suggestedAudioTags: [{ tag: 'test-value', description: 'test-value' }],
      agentOutputAudioFormat: 'pcm_8000',
      stability: 1,
      speed: 1,
      similarityBoost: 1,
      cloneStrength: 1,
      gainDb: 1,
      textNormalisationType: 'system_prompt',
      pronunciationDictionaryLocators: [
        { pronunciationDictionaryId: 'test-value', versionId: 'test-value' },
      ],
      enablePhonemeTags: true,
      audioEffects: {
        filterPresetId: 'test-value',
        distance: 0,
        environmentId: 'test-value',
        backgroundNoiseId: 'test-value',
        sendLevel: 0,
        pan: -1,
      },
    } as never;
    const wire = ttsConversationalConfigWorkflowOverrideOutputRequest.jsonOrThrow(value);
    const roundTripped = ttsConversationalConfigWorkflowOverrideOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit stability', () => {
    const value = {
      modelId: 'eleven_turbo_v2',
      voiceId: 'test-value',
      supportedVoices: [
        {
          label: 'test-value',
          voiceId: 'test-value',
          description: 'test-value',
          language: 'test-value',
          modelFamily: 'turbo',
          optimizeStreamingLatency: 0,
          stability: 0,
          speed: 0.7,
          similarityBoost: 0,
          cloneStrength: 0,
          gainDb: -12,
        },
      ],
      expressiveMode: true,
      suggestedAudioTags: [{ tag: 'test-value', description: 'test-value' }],
      agentOutputAudioFormat: 'pcm_8000',
      optimizeStreamingLatency: 0,
      speed: 1,
      similarityBoost: 1,
      cloneStrength: 1,
      gainDb: 1,
      textNormalisationType: 'system_prompt',
      pronunciationDictionaryLocators: [
        { pronunciationDictionaryId: 'test-value', versionId: 'test-value' },
      ],
      enablePhonemeTags: true,
      audioEffects: {
        filterPresetId: 'test-value',
        distance: 0,
        environmentId: 'test-value',
        backgroundNoiseId: 'test-value',
        sendLevel: 0,
        pan: -1,
      },
    } as never;
    const wire = ttsConversationalConfigWorkflowOverrideOutputRequest.jsonOrThrow(value);
    const roundTripped = ttsConversationalConfigWorkflowOverrideOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit speed', () => {
    const value = {
      modelId: 'eleven_turbo_v2',
      voiceId: 'test-value',
      supportedVoices: [
        {
          label: 'test-value',
          voiceId: 'test-value',
          description: 'test-value',
          language: 'test-value',
          modelFamily: 'turbo',
          optimizeStreamingLatency: 0,
          stability: 0,
          speed: 0.7,
          similarityBoost: 0,
          cloneStrength: 0,
          gainDb: -12,
        },
      ],
      expressiveMode: true,
      suggestedAudioTags: [{ tag: 'test-value', description: 'test-value' }],
      agentOutputAudioFormat: 'pcm_8000',
      optimizeStreamingLatency: 0,
      stability: 1,
      similarityBoost: 1,
      cloneStrength: 1,
      gainDb: 1,
      textNormalisationType: 'system_prompt',
      pronunciationDictionaryLocators: [
        { pronunciationDictionaryId: 'test-value', versionId: 'test-value' },
      ],
      enablePhonemeTags: true,
      audioEffects: {
        filterPresetId: 'test-value',
        distance: 0,
        environmentId: 'test-value',
        backgroundNoiseId: 'test-value',
        sendLevel: 0,
        pan: -1,
      },
    } as never;
    const wire = ttsConversationalConfigWorkflowOverrideOutputRequest.jsonOrThrow(value);
    const roundTripped = ttsConversationalConfigWorkflowOverrideOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit similarityBoost', () => {
    const value = {
      modelId: 'eleven_turbo_v2',
      voiceId: 'test-value',
      supportedVoices: [
        {
          label: 'test-value',
          voiceId: 'test-value',
          description: 'test-value',
          language: 'test-value',
          modelFamily: 'turbo',
          optimizeStreamingLatency: 0,
          stability: 0,
          speed: 0.7,
          similarityBoost: 0,
          cloneStrength: 0,
          gainDb: -12,
        },
      ],
      expressiveMode: true,
      suggestedAudioTags: [{ tag: 'test-value', description: 'test-value' }],
      agentOutputAudioFormat: 'pcm_8000',
      optimizeStreamingLatency: 0,
      stability: 1,
      speed: 1,
      cloneStrength: 1,
      gainDb: 1,
      textNormalisationType: 'system_prompt',
      pronunciationDictionaryLocators: [
        { pronunciationDictionaryId: 'test-value', versionId: 'test-value' },
      ],
      enablePhonemeTags: true,
      audioEffects: {
        filterPresetId: 'test-value',
        distance: 0,
        environmentId: 'test-value',
        backgroundNoiseId: 'test-value',
        sendLevel: 0,
        pan: -1,
      },
    } as never;
    const wire = ttsConversationalConfigWorkflowOverrideOutputRequest.jsonOrThrow(value);
    const roundTripped = ttsConversationalConfigWorkflowOverrideOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit cloneStrength', () => {
    const value = {
      modelId: 'eleven_turbo_v2',
      voiceId: 'test-value',
      supportedVoices: [
        {
          label: 'test-value',
          voiceId: 'test-value',
          description: 'test-value',
          language: 'test-value',
          modelFamily: 'turbo',
          optimizeStreamingLatency: 0,
          stability: 0,
          speed: 0.7,
          similarityBoost: 0,
          cloneStrength: 0,
          gainDb: -12,
        },
      ],
      expressiveMode: true,
      suggestedAudioTags: [{ tag: 'test-value', description: 'test-value' }],
      agentOutputAudioFormat: 'pcm_8000',
      optimizeStreamingLatency: 0,
      stability: 1,
      speed: 1,
      similarityBoost: 1,
      gainDb: 1,
      textNormalisationType: 'system_prompt',
      pronunciationDictionaryLocators: [
        { pronunciationDictionaryId: 'test-value', versionId: 'test-value' },
      ],
      enablePhonemeTags: true,
      audioEffects: {
        filterPresetId: 'test-value',
        distance: 0,
        environmentId: 'test-value',
        backgroundNoiseId: 'test-value',
        sendLevel: 0,
        pan: -1,
      },
    } as never;
    const wire = ttsConversationalConfigWorkflowOverrideOutputRequest.jsonOrThrow(value);
    const roundTripped = ttsConversationalConfigWorkflowOverrideOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit gainDb', () => {
    const value = {
      modelId: 'eleven_turbo_v2',
      voiceId: 'test-value',
      supportedVoices: [
        {
          label: 'test-value',
          voiceId: 'test-value',
          description: 'test-value',
          language: 'test-value',
          modelFamily: 'turbo',
          optimizeStreamingLatency: 0,
          stability: 0,
          speed: 0.7,
          similarityBoost: 0,
          cloneStrength: 0,
          gainDb: -12,
        },
      ],
      expressiveMode: true,
      suggestedAudioTags: [{ tag: 'test-value', description: 'test-value' }],
      agentOutputAudioFormat: 'pcm_8000',
      optimizeStreamingLatency: 0,
      stability: 1,
      speed: 1,
      similarityBoost: 1,
      cloneStrength: 1,
      textNormalisationType: 'system_prompt',
      pronunciationDictionaryLocators: [
        { pronunciationDictionaryId: 'test-value', versionId: 'test-value' },
      ],
      enablePhonemeTags: true,
      audioEffects: {
        filterPresetId: 'test-value',
        distance: 0,
        environmentId: 'test-value',
        backgroundNoiseId: 'test-value',
        sendLevel: 0,
        pan: -1,
      },
    } as never;
    const wire = ttsConversationalConfigWorkflowOverrideOutputRequest.jsonOrThrow(value);
    const roundTripped = ttsConversationalConfigWorkflowOverrideOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit textNormalisationType', () => {
    const value = {
      modelId: 'eleven_turbo_v2',
      voiceId: 'test-value',
      supportedVoices: [
        {
          label: 'test-value',
          voiceId: 'test-value',
          description: 'test-value',
          language: 'test-value',
          modelFamily: 'turbo',
          optimizeStreamingLatency: 0,
          stability: 0,
          speed: 0.7,
          similarityBoost: 0,
          cloneStrength: 0,
          gainDb: -12,
        },
      ],
      expressiveMode: true,
      suggestedAudioTags: [{ tag: 'test-value', description: 'test-value' }],
      agentOutputAudioFormat: 'pcm_8000',
      optimizeStreamingLatency: 0,
      stability: 1,
      speed: 1,
      similarityBoost: 1,
      cloneStrength: 1,
      gainDb: 1,
      pronunciationDictionaryLocators: [
        { pronunciationDictionaryId: 'test-value', versionId: 'test-value' },
      ],
      enablePhonemeTags: true,
      audioEffects: {
        filterPresetId: 'test-value',
        distance: 0,
        environmentId: 'test-value',
        backgroundNoiseId: 'test-value',
        sendLevel: 0,
        pan: -1,
      },
    } as never;
    const wire = ttsConversationalConfigWorkflowOverrideOutputRequest.jsonOrThrow(value);
    const roundTripped = ttsConversationalConfigWorkflowOverrideOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit pronunciationDictionaryLocators', () => {
    const value = {
      modelId: 'eleven_turbo_v2',
      voiceId: 'test-value',
      supportedVoices: [
        {
          label: 'test-value',
          voiceId: 'test-value',
          description: 'test-value',
          language: 'test-value',
          modelFamily: 'turbo',
          optimizeStreamingLatency: 0,
          stability: 0,
          speed: 0.7,
          similarityBoost: 0,
          cloneStrength: 0,
          gainDb: -12,
        },
      ],
      expressiveMode: true,
      suggestedAudioTags: [{ tag: 'test-value', description: 'test-value' }],
      agentOutputAudioFormat: 'pcm_8000',
      optimizeStreamingLatency: 0,
      stability: 1,
      speed: 1,
      similarityBoost: 1,
      cloneStrength: 1,
      gainDb: 1,
      textNormalisationType: 'system_prompt',
      enablePhonemeTags: true,
      audioEffects: {
        filterPresetId: 'test-value',
        distance: 0,
        environmentId: 'test-value',
        backgroundNoiseId: 'test-value',
        sendLevel: 0,
        pan: -1,
      },
    } as never;
    const wire = ttsConversationalConfigWorkflowOverrideOutputRequest.jsonOrThrow(value);
    const roundTripped = ttsConversationalConfigWorkflowOverrideOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit enablePhonemeTags', () => {
    const value = {
      modelId: 'eleven_turbo_v2',
      voiceId: 'test-value',
      supportedVoices: [
        {
          label: 'test-value',
          voiceId: 'test-value',
          description: 'test-value',
          language: 'test-value',
          modelFamily: 'turbo',
          optimizeStreamingLatency: 0,
          stability: 0,
          speed: 0.7,
          similarityBoost: 0,
          cloneStrength: 0,
          gainDb: -12,
        },
      ],
      expressiveMode: true,
      suggestedAudioTags: [{ tag: 'test-value', description: 'test-value' }],
      agentOutputAudioFormat: 'pcm_8000',
      optimizeStreamingLatency: 0,
      stability: 1,
      speed: 1,
      similarityBoost: 1,
      cloneStrength: 1,
      gainDb: 1,
      textNormalisationType: 'system_prompt',
      pronunciationDictionaryLocators: [
        { pronunciationDictionaryId: 'test-value', versionId: 'test-value' },
      ],
      audioEffects: {
        filterPresetId: 'test-value',
        distance: 0,
        environmentId: 'test-value',
        backgroundNoiseId: 'test-value',
        sendLevel: 0,
        pan: -1,
      },
    } as never;
    const wire = ttsConversationalConfigWorkflowOverrideOutputRequest.jsonOrThrow(value);
    const roundTripped = ttsConversationalConfigWorkflowOverrideOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit audioEffects', () => {
    const value = {
      modelId: 'eleven_turbo_v2',
      voiceId: 'test-value',
      supportedVoices: [
        {
          label: 'test-value',
          voiceId: 'test-value',
          description: 'test-value',
          language: 'test-value',
          modelFamily: 'turbo',
          optimizeStreamingLatency: 0,
          stability: 0,
          speed: 0.7,
          similarityBoost: 0,
          cloneStrength: 0,
          gainDb: -12,
        },
      ],
      expressiveMode: true,
      suggestedAudioTags: [{ tag: 'test-value', description: 'test-value' }],
      agentOutputAudioFormat: 'pcm_8000',
      optimizeStreamingLatency: 0,
      stability: 1,
      speed: 1,
      similarityBoost: 1,
      cloneStrength: 1,
      gainDb: 1,
      textNormalisationType: 'system_prompt',
      pronunciationDictionaryLocators: [
        { pronunciationDictionaryId: 'test-value', versionId: 'test-value' },
      ],
      enablePhonemeTags: true,
    } as never;
    const wire = ttsConversationalConfigWorkflowOverrideOutputRequest.jsonOrThrow(value);
    const roundTripped = ttsConversationalConfigWorkflowOverrideOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
