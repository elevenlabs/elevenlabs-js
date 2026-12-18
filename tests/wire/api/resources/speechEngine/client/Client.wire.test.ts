import { describe, it, expect, jest, afterEach } from '@jest/globals';
const originalFetch = global.fetch;
const vi = {
  fn: jest.fn as (...args: any[]) => any,
  stubGlobal: (_key: string, value: any) => {
    (global as any).fetch = value;
  },
  unstubAllGlobals: () => {
    global.fetch = originalFetch;
  },
};
import { SpeechEngineClient } from '../../../../../../src/api/resources/speechEngine/client/Client';
import type { BaseClientOptions } from '../../../../../../src/http/types';
import { UnprocessableEntityError } from '../../../../../../src/api/errors/UnprocessableEntityError';

const baseUrl = 'https://wire-test.example.com';

describe('SpeechEngineClient (wire)', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('list sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            speech_engines: [
              {
                speech_engine_id: 'test-value',
                name: 'test-value',
                voice_id: 'test-value',
                created_at_unix_secs: 1,
                updated_at_unix_secs: 1,
                tags: ['test-value'],
                access_info: {
                  is_creator: true,
                  creator_name: 'test-value',
                  creator_email: 'test-value',
                  role: 'admin',
                },
              },
            ],
            next_cursor: 'test-value',
            has_more: true,
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new SpeechEngineClient({ baseUrl } as BaseClientOptions);
    const result = await service.list({
      pageSize: 100,
      search: 'test-value',
      sortDirection: 'asc',
      sortBy: 'name',
      cursor: 'test-value',
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.searchParams.get('page_size')).toBe('100');
    expect(parsedUrl.searchParams.get('search')).toBe('test-value');
    expect(parsedUrl.searchParams.get('sort_direction')).toBe('asc');
    expect(parsedUrl.searchParams.get('sort_by')).toBe('name');
    expect(parsedUrl.searchParams.get('cursor')).toBe('test-value');
    expect(result).toEqual({
      speechEngines: [
        {
          speechEngineId: 'test-value',
          name: 'test-value',
          voiceId: 'test-value',
          createdAtUnixSecs: 1,
          updatedAtUnixSecs: 1,
          tags: ['test-value'],
          accessInfo: {
            isCreator: true,
            creatorName: 'test-value',
            creatorEmail: 'test-value',
            role: 'admin',
          },
        },
      ],
      nextCursor: 'test-value',
      hasMore: true,
    });
  });

  it('list decodes a 422 response as UnprocessableEntityError', async () => {
    const errorWireBody = {
      detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }],
    };
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => {
        return new Response(JSON.stringify(errorWireBody), {
          status: 422,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new SpeechEngineClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.list({
        pageSize: 100,
        search: 'test-value',
        sortDirection: 'asc',
        sortBy: 'name',
        cursor: 'test-value',
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.list({
        pageSize: 100,
        search: 'test-value',
        sortDirection: 'asc',
        sortBy: 'name',
        cursor: 'test-value',
      }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('create sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            speech_engine_id: 'test-value',
            name: 'test-value',
            speech_engine: { ws_url: 'test-value', request_headers: { key: 'test-value' } },
            asr: {
              quality: 'high',
              provider: 'elevenlabs',
              user_input_audio_format: 'pcm_8000',
              keywords: ['test-value'],
            },
            tts: {
              model_id: 'eleven_turbo_v2',
              voice_id: 'test-value',
              supported_voices: [
                {
                  label: 'test-value',
                  voice_id: 'test-value',
                  description: 'test-value',
                  language: 'test-value',
                  stability: 0,
                  speed: 0.7,
                  similarity_boost: 0,
                  clone_strength: 0,
                  gain_db: -12,
                },
              ],
              expressive_mode: true,
              suggested_audio_tags: [{ tag: 'test-value', description: 'test-value' }],
              agent_output_audio_format: 'pcm_8000',
              optimize_streaming_latency: 0,
              stability: 0,
              speed: 0.7,
              similarity_boost: 0,
              clone_strength: 0,
              gain_db: -12,
              text_normalisation_type: 'system_prompt',
              pronunciation_dictionary_locators: [
                { pronunciation_dictionary_id: 'test-value', version_id: 'test-value' },
              ],
              enable_phoneme_tags: true,
              audio_effects: {
                filter_preset_id: 'test-value',
                distance: 0,
                environment_id: 'test-value',
                background_noise_id: 'test-value',
                send_level: 0,
                pan: -1,
              },
            },
            turn: {
              turn_timeout: 1,
              initial_wait_time: 1,
              silence_end_call_timeout: 1,
              turn_eagerness: 'patient',
              spelling_patience: 'auto',
              speculative_turn: true,
              retranscribe_on_turn_timeout: true,
              turn_model: 'turn_v2',
              interruption_ignore_terms: ['test-value'],
              interruption_ignore_term_languages: ['test-value'],
              merge_with_default_ignore_terms: true,
              transcribe_on_disabled_interruptions: true,
            },
            vad: {},
            conversation: {
              text_only: true,
              max_duration_seconds: 1,
              max_duration_warning_seconds: 1,
              client_events: ['conversation_initiation_metadata'],
              file_input: { enabled: true, max_files_in_memory: 1, max_files_per_conversation: 1 },
              monitoring_enabled: true,
              monitoring_events: ['conversation_initiation_metadata'],
              dtmf_input_settings: {
                dtmf_input_timeout: 0.5,
                hash_terminator: true,
                redact_input: true,
              },
              background_sound: { volume: 0.01, crossfade_loop: true },
              source_attribution: true,
            },
            privacy: {
              record_voice: true,
              retention_days: 1,
              delete_transcript_and_pii: true,
              delete_audio: true,
              apply_to_existing_conversations: true,
              zero_retention_mode: true,
              conversation_history_redaction: {
                enabled: true,
                excluded_data_collection_ids: ['test-value'],
              },
              user_memory: { enabled: true },
            },
            call_limits: { agent_concurrency_limit: 1, daily_limit: 1, bursting_enabled: true },
            auth: { enable_auth: true },
            upstream_auth: {
              issuer: 'test-value',
              keys: [{ kid: 'test-value', pub: 'test-value' }],
            },
            language: 'test-value',
            cascade_timeout_seconds: 1,
            tags: ['test-value'],
            overrides: { first_message: true },
            metadata: {
              created_at_unix_secs: 1,
              updated_at_unix_secs: 1,
              created_from: 'cli',
              last_updated_from: 'cli',
            },
            access_info: {
              is_creator: true,
              creator_name: 'test-value',
              creator_email: 'test-value',
              role: 'admin',
              anonymous_access_level_override: 'admin',
              access_source: 'creator',
            },
          }),
          {
            status: 201,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new SpeechEngineClient({ baseUrl } as BaseClientOptions);
    const result = await service.create({
      name: 'test-value',
      speechEngine: { wsUrl: 'test-value', requestHeaders: { key: 'test-value' } },
      asr: {
        quality: 'high',
        provider: 'elevenlabs',
        userInputAudioFormat: 'pcm_8000',
        keywords: ['test-value'],
      },
      tts: {
        modelId: 'eleven_turbo_v2',
        voiceId: 'test-value',
        supportedVoices: [
          {
            label: 'test-value',
            voiceId: 'test-value',
            description: 'test-value',
            language: 'test-value',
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
        stability: 0,
        speed: 0.7,
        similarityBoost: 0,
        cloneStrength: 0,
        gainDb: -12,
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
      },
      turn: {
        turnTimeout: 1,
        initialWaitTime: 1,
        silenceEndCallTimeout: 1,
        turnEagerness: 'patient',
        spellingPatience: 'auto',
        speculativeTurn: true,
        retranscribeOnTurnTimeout: true,
        turnModel: 'turn_v2',
        interruptionIgnoreTerms: ['test-value'],
        interruptionIgnoreTermLanguages: ['test-value'],
        mergeWithDefaultIgnoreTerms: true,
        transcribeOnDisabledInterruptions: true,
      },
      vad: {},
      conversation: {
        textOnly: true,
        maxDurationSeconds: 1,
        maxDurationWarningSeconds: 1,
        clientEvents: ['conversation_initiation_metadata'],
        fileInput: { enabled: true, maxFilesInMemory: 1, maxFilesPerConversation: 1 },
        monitoringEnabled: true,
        monitoringEvents: ['conversation_initiation_metadata'],
        dtmfInputSettings: { dtmfInputTimeout: 0.5, hashTerminator: true, redactInput: true },
        backgroundSound: { volume: 0.01, crossfadeLoop: true },
        sourceAttribution: true,
      },
      privacy: {
        recordVoice: true,
        retentionDays: 1,
        deleteTranscriptAndPii: true,
        deleteAudio: true,
        applyToExistingConversations: true,
        zeroRetentionMode: true,
        conversationHistoryRedaction: { enabled: true, excludedDataCollectionIds: ['test-value'] },
        userMemory: { enabled: true },
      },
      callLimits: { agentConcurrencyLimit: 1, dailyLimit: 1, burstingEnabled: true },
      auth: { enableAuth: true },
      language: 'test-value',
      cascadeTimeoutSeconds: 2,
      tags: ['test-value'],
      overrides: { firstMessage: true },
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(JSON.parse(init.body as string)).toEqual({
      name: 'test-value',
      speech_engine: { ws_url: 'test-value', request_headers: { key: 'test-value' } },
      asr: {
        quality: 'high',
        provider: 'elevenlabs',
        user_input_audio_format: 'pcm_8000',
        keywords: ['test-value'],
      },
      tts: {
        model_id: 'eleven_turbo_v2',
        voice_id: 'test-value',
        supported_voices: [
          {
            label: 'test-value',
            voice_id: 'test-value',
            description: 'test-value',
            language: 'test-value',
            stability: 0,
            speed: 0.7,
            similarity_boost: 0,
            clone_strength: 0,
            gain_db: -12,
          },
        ],
        expressive_mode: true,
        suggested_audio_tags: [{ tag: 'test-value', description: 'test-value' }],
        agent_output_audio_format: 'pcm_8000',
        optimize_streaming_latency: 0,
        stability: 0,
        speed: 0.7,
        similarity_boost: 0,
        clone_strength: 0,
        gain_db: -12,
        text_normalisation_type: 'system_prompt',
        pronunciation_dictionary_locators: [
          { pronunciation_dictionary_id: 'test-value', version_id: 'test-value' },
        ],
        enable_phoneme_tags: true,
        audio_effects: {
          filter_preset_id: 'test-value',
          distance: 0,
          environment_id: 'test-value',
          background_noise_id: 'test-value',
          send_level: 0,
          pan: -1,
        },
      },
      turn: {
        turn_timeout: 1,
        initial_wait_time: 1,
        silence_end_call_timeout: 1,
        turn_eagerness: 'patient',
        spelling_patience: 'auto',
        speculative_turn: true,
        retranscribe_on_turn_timeout: true,
        turn_model: 'turn_v2',
        interruption_ignore_terms: ['test-value'],
        interruption_ignore_term_languages: ['test-value'],
        merge_with_default_ignore_terms: true,
        transcribe_on_disabled_interruptions: true,
      },
      vad: {},
      conversation: {
        text_only: true,
        max_duration_seconds: 1,
        max_duration_warning_seconds: 1,
        client_events: ['conversation_initiation_metadata'],
        file_input: { enabled: true, max_files_in_memory: 1, max_files_per_conversation: 1 },
        monitoring_enabled: true,
        monitoring_events: ['conversation_initiation_metadata'],
        dtmf_input_settings: { dtmf_input_timeout: 0.5, hash_terminator: true, redact_input: true },
        background_sound: { volume: 0.01, crossfade_loop: true },
        source_attribution: true,
      },
      privacy: {
        record_voice: true,
        retention_days: 1,
        delete_transcript_and_pii: true,
        delete_audio: true,
        apply_to_existing_conversations: true,
        zero_retention_mode: true,
        conversation_history_redaction: {
          enabled: true,
          excluded_data_collection_ids: ['test-value'],
        },
        user_memory: { enabled: true },
      },
      call_limits: { agent_concurrency_limit: 1, daily_limit: 1, bursting_enabled: true },
      auth: { enable_auth: true },
      language: 'test-value',
      cascade_timeout_seconds: 2,
      tags: ['test-value'],
      overrides: { first_message: true },
    });
    expect(result).toEqual({
      speechEngineId: 'test-value',
      name: 'test-value',
      speechEngine: { wsUrl: 'test-value', requestHeaders: { key: 'test-value' } },
      asr: {
        quality: 'high',
        provider: 'elevenlabs',
        userInputAudioFormat: 'pcm_8000',
        keywords: ['test-value'],
      },
      tts: {
        modelId: 'eleven_turbo_v2',
        voiceId: 'test-value',
        supportedVoices: [
          {
            label: 'test-value',
            voiceId: 'test-value',
            description: 'test-value',
            language: 'test-value',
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
        stability: 0,
        speed: 0.7,
        similarityBoost: 0,
        cloneStrength: 0,
        gainDb: -12,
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
      },
      turn: {
        turnTimeout: 1,
        initialWaitTime: 1,
        silenceEndCallTimeout: 1,
        turnEagerness: 'patient',
        spellingPatience: 'auto',
        speculativeTurn: true,
        retranscribeOnTurnTimeout: true,
        turnModel: 'turn_v2',
        interruptionIgnoreTerms: ['test-value'],
        interruptionIgnoreTermLanguages: ['test-value'],
        mergeWithDefaultIgnoreTerms: true,
        transcribeOnDisabledInterruptions: true,
      },
      vad: {},
      conversation: {
        textOnly: true,
        maxDurationSeconds: 1,
        maxDurationWarningSeconds: 1,
        clientEvents: ['conversation_initiation_metadata'],
        fileInput: { enabled: true, maxFilesInMemory: 1, maxFilesPerConversation: 1 },
        monitoringEnabled: true,
        monitoringEvents: ['conversation_initiation_metadata'],
        dtmfInputSettings: { dtmfInputTimeout: 0.5, hashTerminator: true, redactInput: true },
        backgroundSound: { volume: 0.01, crossfadeLoop: true },
        sourceAttribution: true,
      },
      privacy: {
        recordVoice: true,
        retentionDays: 1,
        deleteTranscriptAndPii: true,
        deleteAudio: true,
        applyToExistingConversations: true,
        zeroRetentionMode: true,
        conversationHistoryRedaction: { enabled: true, excludedDataCollectionIds: ['test-value'] },
        userMemory: { enabled: true },
      },
      callLimits: { agentConcurrencyLimit: 1, dailyLimit: 1, burstingEnabled: true },
      auth: { enableAuth: true },
      upstreamAuth: { issuer: 'test-value', keys: [{ kid: 'test-value', pub: 'test-value' }] },
      language: 'test-value',
      cascadeTimeoutSeconds: 1,
      tags: ['test-value'],
      overrides: { firstMessage: true },
      metadata: {
        createdAtUnixSecs: 1,
        updatedAtUnixSecs: 1,
        createdFrom: 'cli',
        lastUpdatedFrom: 'cli',
      },
      accessInfo: {
        isCreator: true,
        creatorName: 'test-value',
        creatorEmail: 'test-value',
        role: 'admin',
        anonymousAccessLevelOverride: 'admin',
        accessSource: 'creator',
      },
    });
  });

  it('create decodes a 422 response as UnprocessableEntityError', async () => {
    const errorWireBody = {
      detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }],
    };
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => {
        return new Response(JSON.stringify(errorWireBody), {
          status: 422,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new SpeechEngineClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.create({
        name: 'test-value',
        speechEngine: { wsUrl: 'test-value', requestHeaders: { key: 'test-value' } },
        asr: {
          quality: 'high',
          provider: 'elevenlabs',
          userInputAudioFormat: 'pcm_8000',
          keywords: ['test-value'],
        },
        tts: {
          modelId: 'eleven_turbo_v2',
          voiceId: 'test-value',
          supportedVoices: [
            {
              label: 'test-value',
              voiceId: 'test-value',
              description: 'test-value',
              language: 'test-value',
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
          stability: 0,
          speed: 0.7,
          similarityBoost: 0,
          cloneStrength: 0,
          gainDb: -12,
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
        },
        turn: {
          turnTimeout: 1,
          initialWaitTime: 1,
          silenceEndCallTimeout: 1,
          turnEagerness: 'patient',
          spellingPatience: 'auto',
          speculativeTurn: true,
          retranscribeOnTurnTimeout: true,
          turnModel: 'turn_v2',
          interruptionIgnoreTerms: ['test-value'],
          interruptionIgnoreTermLanguages: ['test-value'],
          mergeWithDefaultIgnoreTerms: true,
          transcribeOnDisabledInterruptions: true,
        },
        vad: {},
        conversation: {
          textOnly: true,
          maxDurationSeconds: 1,
          maxDurationWarningSeconds: 1,
          clientEvents: ['conversation_initiation_metadata'],
          fileInput: { enabled: true, maxFilesInMemory: 1, maxFilesPerConversation: 1 },
          monitoringEnabled: true,
          monitoringEvents: ['conversation_initiation_metadata'],
          dtmfInputSettings: { dtmfInputTimeout: 0.5, hashTerminator: true, redactInput: true },
          backgroundSound: { volume: 0.01, crossfadeLoop: true },
          sourceAttribution: true,
        },
        privacy: {
          recordVoice: true,
          retentionDays: 1,
          deleteTranscriptAndPii: true,
          deleteAudio: true,
          applyToExistingConversations: true,
          zeroRetentionMode: true,
          conversationHistoryRedaction: {
            enabled: true,
            excludedDataCollectionIds: ['test-value'],
          },
          userMemory: { enabled: true },
        },
        callLimits: { agentConcurrencyLimit: 1, dailyLimit: 1, burstingEnabled: true },
        auth: { enableAuth: true },
        language: 'test-value',
        cascadeTimeoutSeconds: 2,
        tags: ['test-value'],
        overrides: { firstMessage: true },
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.create({
        name: 'test-value',
        speechEngine: { wsUrl: 'test-value', requestHeaders: { key: 'test-value' } },
        asr: {
          quality: 'high',
          provider: 'elevenlabs',
          userInputAudioFormat: 'pcm_8000',
          keywords: ['test-value'],
        },
        tts: {
          modelId: 'eleven_turbo_v2',
          voiceId: 'test-value',
          supportedVoices: [
            {
              label: 'test-value',
              voiceId: 'test-value',
              description: 'test-value',
              language: 'test-value',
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
          stability: 0,
          speed: 0.7,
          similarityBoost: 0,
          cloneStrength: 0,
          gainDb: -12,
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
        },
        turn: {
          turnTimeout: 1,
          initialWaitTime: 1,
          silenceEndCallTimeout: 1,
          turnEagerness: 'patient',
          spellingPatience: 'auto',
          speculativeTurn: true,
          retranscribeOnTurnTimeout: true,
          turnModel: 'turn_v2',
          interruptionIgnoreTerms: ['test-value'],
          interruptionIgnoreTermLanguages: ['test-value'],
          mergeWithDefaultIgnoreTerms: true,
          transcribeOnDisabledInterruptions: true,
        },
        vad: {},
        conversation: {
          textOnly: true,
          maxDurationSeconds: 1,
          maxDurationWarningSeconds: 1,
          clientEvents: ['conversation_initiation_metadata'],
          fileInput: { enabled: true, maxFilesInMemory: 1, maxFilesPerConversation: 1 },
          monitoringEnabled: true,
          monitoringEvents: ['conversation_initiation_metadata'],
          dtmfInputSettings: { dtmfInputTimeout: 0.5, hashTerminator: true, redactInput: true },
          backgroundSound: { volume: 0.01, crossfadeLoop: true },
          sourceAttribution: true,
        },
        privacy: {
          recordVoice: true,
          retentionDays: 1,
          deleteTranscriptAndPii: true,
          deleteAudio: true,
          applyToExistingConversations: true,
          zeroRetentionMode: true,
          conversationHistoryRedaction: {
            enabled: true,
            excludedDataCollectionIds: ['test-value'],
          },
          userMemory: { enabled: true },
        },
        callLimits: { agentConcurrencyLimit: 1, dailyLimit: 1, burstingEnabled: true },
        auth: { enableAuth: true },
        language: 'test-value',
        cascadeTimeoutSeconds: 2,
        tags: ['test-value'],
        overrides: { firstMessage: true },
      }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('get sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            speech_engine_id: 'test-value',
            name: 'test-value',
            speech_engine: { ws_url: 'test-value', request_headers: { key: 'test-value' } },
            asr: {
              quality: 'high',
              provider: 'elevenlabs',
              user_input_audio_format: 'pcm_8000',
              keywords: ['test-value'],
            },
            tts: {
              model_id: 'eleven_turbo_v2',
              voice_id: 'test-value',
              supported_voices: [
                {
                  label: 'test-value',
                  voice_id: 'test-value',
                  description: 'test-value',
                  language: 'test-value',
                  stability: 0,
                  speed: 0.7,
                  similarity_boost: 0,
                  clone_strength: 0,
                  gain_db: -12,
                },
              ],
              expressive_mode: true,
              suggested_audio_tags: [{ tag: 'test-value', description: 'test-value' }],
              agent_output_audio_format: 'pcm_8000',
              optimize_streaming_latency: 0,
              stability: 0,
              speed: 0.7,
              similarity_boost: 0,
              clone_strength: 0,
              gain_db: -12,
              text_normalisation_type: 'system_prompt',
              pronunciation_dictionary_locators: [
                { pronunciation_dictionary_id: 'test-value', version_id: 'test-value' },
              ],
              enable_phoneme_tags: true,
              audio_effects: {
                filter_preset_id: 'test-value',
                distance: 0,
                environment_id: 'test-value',
                background_noise_id: 'test-value',
                send_level: 0,
                pan: -1,
              },
            },
            turn: {
              turn_timeout: 1,
              initial_wait_time: 1,
              silence_end_call_timeout: 1,
              turn_eagerness: 'patient',
              spelling_patience: 'auto',
              speculative_turn: true,
              retranscribe_on_turn_timeout: true,
              turn_model: 'turn_v2',
              interruption_ignore_terms: ['test-value'],
              interruption_ignore_term_languages: ['test-value'],
              merge_with_default_ignore_terms: true,
              transcribe_on_disabled_interruptions: true,
            },
            vad: {},
            conversation: {
              text_only: true,
              max_duration_seconds: 1,
              max_duration_warning_seconds: 1,
              client_events: ['conversation_initiation_metadata'],
              file_input: { enabled: true, max_files_in_memory: 1, max_files_per_conversation: 1 },
              monitoring_enabled: true,
              monitoring_events: ['conversation_initiation_metadata'],
              dtmf_input_settings: {
                dtmf_input_timeout: 0.5,
                hash_terminator: true,
                redact_input: true,
              },
              background_sound: { volume: 0.01, crossfade_loop: true },
              source_attribution: true,
            },
            privacy: {
              record_voice: true,
              retention_days: 1,
              delete_transcript_and_pii: true,
              delete_audio: true,
              apply_to_existing_conversations: true,
              zero_retention_mode: true,
              conversation_history_redaction: {
                enabled: true,
                excluded_data_collection_ids: ['test-value'],
              },
              user_memory: { enabled: true },
            },
            call_limits: { agent_concurrency_limit: 1, daily_limit: 1, bursting_enabled: true },
            auth: { enable_auth: true },
            upstream_auth: {
              issuer: 'test-value',
              keys: [{ kid: 'test-value', pub: 'test-value' }],
            },
            language: 'test-value',
            cascade_timeout_seconds: 1,
            tags: ['test-value'],
            overrides: { first_message: true },
            metadata: {
              created_at_unix_secs: 1,
              updated_at_unix_secs: 1,
              created_from: 'cli',
              last_updated_from: 'cli',
            },
            access_info: {
              is_creator: true,
              creator_name: 'test-value',
              creator_email: 'test-value',
              role: 'admin',
              anonymous_access_level_override: 'admin',
              access_source: 'creator',
            },
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new SpeechEngineClient({ baseUrl } as BaseClientOptions);
    const result = await service.get('test-value');

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(result).toEqual({
      speechEngineId: 'test-value',
      name: 'test-value',
      speechEngine: { wsUrl: 'test-value', requestHeaders: { key: 'test-value' } },
      asr: {
        quality: 'high',
        provider: 'elevenlabs',
        userInputAudioFormat: 'pcm_8000',
        keywords: ['test-value'],
      },
      tts: {
        modelId: 'eleven_turbo_v2',
        voiceId: 'test-value',
        supportedVoices: [
          {
            label: 'test-value',
            voiceId: 'test-value',
            description: 'test-value',
            language: 'test-value',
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
        stability: 0,
        speed: 0.7,
        similarityBoost: 0,
        cloneStrength: 0,
        gainDb: -12,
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
      },
      turn: {
        turnTimeout: 1,
        initialWaitTime: 1,
        silenceEndCallTimeout: 1,
        turnEagerness: 'patient',
        spellingPatience: 'auto',
        speculativeTurn: true,
        retranscribeOnTurnTimeout: true,
        turnModel: 'turn_v2',
        interruptionIgnoreTerms: ['test-value'],
        interruptionIgnoreTermLanguages: ['test-value'],
        mergeWithDefaultIgnoreTerms: true,
        transcribeOnDisabledInterruptions: true,
      },
      vad: {},
      conversation: {
        textOnly: true,
        maxDurationSeconds: 1,
        maxDurationWarningSeconds: 1,
        clientEvents: ['conversation_initiation_metadata'],
        fileInput: { enabled: true, maxFilesInMemory: 1, maxFilesPerConversation: 1 },
        monitoringEnabled: true,
        monitoringEvents: ['conversation_initiation_metadata'],
        dtmfInputSettings: { dtmfInputTimeout: 0.5, hashTerminator: true, redactInput: true },
        backgroundSound: { volume: 0.01, crossfadeLoop: true },
        sourceAttribution: true,
      },
      privacy: {
        recordVoice: true,
        retentionDays: 1,
        deleteTranscriptAndPii: true,
        deleteAudio: true,
        applyToExistingConversations: true,
        zeroRetentionMode: true,
        conversationHistoryRedaction: { enabled: true, excludedDataCollectionIds: ['test-value'] },
        userMemory: { enabled: true },
      },
      callLimits: { agentConcurrencyLimit: 1, dailyLimit: 1, burstingEnabled: true },
      auth: { enableAuth: true },
      upstreamAuth: { issuer: 'test-value', keys: [{ kid: 'test-value', pub: 'test-value' }] },
      language: 'test-value',
      cascadeTimeoutSeconds: 1,
      tags: ['test-value'],
      overrides: { firstMessage: true },
      metadata: {
        createdAtUnixSecs: 1,
        updatedAtUnixSecs: 1,
        createdFrom: 'cli',
        lastUpdatedFrom: 'cli',
      },
      accessInfo: {
        isCreator: true,
        creatorName: 'test-value',
        creatorEmail: 'test-value',
        role: 'admin',
        anonymousAccessLevelOverride: 'admin',
        accessSource: 'creator',
      },
    });
  });

  it('get decodes a 422 response as UnprocessableEntityError', async () => {
    const errorWireBody = {
      detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }],
    };
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => {
        return new Response(JSON.stringify(errorWireBody), {
          status: 422,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new SpeechEngineClient({ baseUrl } as BaseClientOptions);

    await expect(service.get('test-value')).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(service.get('test-value')).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('update sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            speech_engine_id: 'test-value',
            name: 'test-value',
            speech_engine: { ws_url: 'test-value', request_headers: { key: 'test-value' } },
            asr: {
              quality: 'high',
              provider: 'elevenlabs',
              user_input_audio_format: 'pcm_8000',
              keywords: ['test-value'],
            },
            tts: {
              model_id: 'eleven_turbo_v2',
              voice_id: 'test-value',
              supported_voices: [
                {
                  label: 'test-value',
                  voice_id: 'test-value',
                  description: 'test-value',
                  language: 'test-value',
                  stability: 0,
                  speed: 0.7,
                  similarity_boost: 0,
                  clone_strength: 0,
                  gain_db: -12,
                },
              ],
              expressive_mode: true,
              suggested_audio_tags: [{ tag: 'test-value', description: 'test-value' }],
              agent_output_audio_format: 'pcm_8000',
              optimize_streaming_latency: 0,
              stability: 0,
              speed: 0.7,
              similarity_boost: 0,
              clone_strength: 0,
              gain_db: -12,
              text_normalisation_type: 'system_prompt',
              pronunciation_dictionary_locators: [
                { pronunciation_dictionary_id: 'test-value', version_id: 'test-value' },
              ],
              enable_phoneme_tags: true,
              audio_effects: {
                filter_preset_id: 'test-value',
                distance: 0,
                environment_id: 'test-value',
                background_noise_id: 'test-value',
                send_level: 0,
                pan: -1,
              },
            },
            turn: {
              turn_timeout: 1,
              initial_wait_time: 1,
              silence_end_call_timeout: 1,
              turn_eagerness: 'patient',
              spelling_patience: 'auto',
              speculative_turn: true,
              retranscribe_on_turn_timeout: true,
              turn_model: 'turn_v2',
              interruption_ignore_terms: ['test-value'],
              interruption_ignore_term_languages: ['test-value'],
              merge_with_default_ignore_terms: true,
              transcribe_on_disabled_interruptions: true,
            },
            vad: {},
            conversation: {
              text_only: true,
              max_duration_seconds: 1,
              max_duration_warning_seconds: 1,
              client_events: ['conversation_initiation_metadata'],
              file_input: { enabled: true, max_files_in_memory: 1, max_files_per_conversation: 1 },
              monitoring_enabled: true,
              monitoring_events: ['conversation_initiation_metadata'],
              dtmf_input_settings: {
                dtmf_input_timeout: 0.5,
                hash_terminator: true,
                redact_input: true,
              },
              background_sound: { volume: 0.01, crossfade_loop: true },
              source_attribution: true,
            },
            privacy: {
              record_voice: true,
              retention_days: 1,
              delete_transcript_and_pii: true,
              delete_audio: true,
              apply_to_existing_conversations: true,
              zero_retention_mode: true,
              conversation_history_redaction: {
                enabled: true,
                excluded_data_collection_ids: ['test-value'],
              },
              user_memory: { enabled: true },
            },
            call_limits: { agent_concurrency_limit: 1, daily_limit: 1, bursting_enabled: true },
            auth: { enable_auth: true },
            upstream_auth: {
              issuer: 'test-value',
              keys: [{ kid: 'test-value', pub: 'test-value' }],
            },
            language: 'test-value',
            cascade_timeout_seconds: 1,
            tags: ['test-value'],
            overrides: { first_message: true },
            metadata: {
              created_at_unix_secs: 1,
              updated_at_unix_secs: 1,
              created_from: 'cli',
              last_updated_from: 'cli',
            },
            access_info: {
              is_creator: true,
              creator_name: 'test-value',
              creator_email: 'test-value',
              role: 'admin',
              anonymous_access_level_override: 'admin',
              access_source: 'creator',
            },
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new SpeechEngineClient({ baseUrl } as BaseClientOptions);
    const result = await service.update('test-value', {
      name: 'test-value',
      speechEngine: { wsUrl: 'test-value', requestHeaders: { key: 'test-value' } },
      asr: {
        quality: 'high',
        provider: 'elevenlabs',
        userInputAudioFormat: 'pcm_8000',
        keywords: ['test-value'],
      },
      tts: {
        modelId: 'eleven_turbo_v2',
        voiceId: 'test-value',
        supportedVoices: [
          {
            label: 'test-value',
            voiceId: 'test-value',
            description: 'test-value',
            language: 'test-value',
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
        stability: 0,
        speed: 0.7,
        similarityBoost: 0,
        cloneStrength: 0,
        gainDb: -12,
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
      },
      turn: {
        turnTimeout: 1,
        initialWaitTime: 1,
        silenceEndCallTimeout: 1,
        turnEagerness: 'patient',
        spellingPatience: 'auto',
        speculativeTurn: true,
        retranscribeOnTurnTimeout: true,
        turnModel: 'turn_v2',
        interruptionIgnoreTerms: ['test-value'],
        interruptionIgnoreTermLanguages: ['test-value'],
        mergeWithDefaultIgnoreTerms: true,
        transcribeOnDisabledInterruptions: true,
      },
      vad: {},
      conversation: {
        textOnly: true,
        maxDurationSeconds: 1,
        maxDurationWarningSeconds: 1,
        clientEvents: ['conversation_initiation_metadata'],
        fileInput: { enabled: true, maxFilesInMemory: 1, maxFilesPerConversation: 1 },
        monitoringEnabled: true,
        monitoringEvents: ['conversation_initiation_metadata'],
        dtmfInputSettings: { dtmfInputTimeout: 0.5, hashTerminator: true, redactInput: true },
        backgroundSound: { volume: 0.01, crossfadeLoop: true },
        sourceAttribution: true,
      },
      privacy: {
        recordVoice: true,
        retentionDays: 1,
        deleteTranscriptAndPii: true,
        deleteAudio: true,
        applyToExistingConversations: true,
        zeroRetentionMode: true,
        conversationHistoryRedaction: { enabled: true, excludedDataCollectionIds: ['test-value'] },
        userMemory: { enabled: true },
      },
      callLimits: { agentConcurrencyLimit: 1, dailyLimit: 1, burstingEnabled: true },
      auth: { enableAuth: true },
      language: 'test-value',
      cascadeTimeoutSeconds: 2,
      tags: ['test-value'],
      overrides: { firstMessage: true },
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('PATCH');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(JSON.parse(init.body as string)).toEqual({
      name: 'test-value',
      speech_engine: { ws_url: 'test-value', request_headers: { key: 'test-value' } },
      asr: {
        quality: 'high',
        provider: 'elevenlabs',
        user_input_audio_format: 'pcm_8000',
        keywords: ['test-value'],
      },
      tts: {
        model_id: 'eleven_turbo_v2',
        voice_id: 'test-value',
        supported_voices: [
          {
            label: 'test-value',
            voice_id: 'test-value',
            description: 'test-value',
            language: 'test-value',
            stability: 0,
            speed: 0.7,
            similarity_boost: 0,
            clone_strength: 0,
            gain_db: -12,
          },
        ],
        expressive_mode: true,
        suggested_audio_tags: [{ tag: 'test-value', description: 'test-value' }],
        agent_output_audio_format: 'pcm_8000',
        optimize_streaming_latency: 0,
        stability: 0,
        speed: 0.7,
        similarity_boost: 0,
        clone_strength: 0,
        gain_db: -12,
        text_normalisation_type: 'system_prompt',
        pronunciation_dictionary_locators: [
          { pronunciation_dictionary_id: 'test-value', version_id: 'test-value' },
        ],
        enable_phoneme_tags: true,
        audio_effects: {
          filter_preset_id: 'test-value',
          distance: 0,
          environment_id: 'test-value',
          background_noise_id: 'test-value',
          send_level: 0,
          pan: -1,
        },
      },
      turn: {
        turn_timeout: 1,
        initial_wait_time: 1,
        silence_end_call_timeout: 1,
        turn_eagerness: 'patient',
        spelling_patience: 'auto',
        speculative_turn: true,
        retranscribe_on_turn_timeout: true,
        turn_model: 'turn_v2',
        interruption_ignore_terms: ['test-value'],
        interruption_ignore_term_languages: ['test-value'],
        merge_with_default_ignore_terms: true,
        transcribe_on_disabled_interruptions: true,
      },
      vad: {},
      conversation: {
        text_only: true,
        max_duration_seconds: 1,
        max_duration_warning_seconds: 1,
        client_events: ['conversation_initiation_metadata'],
        file_input: { enabled: true, max_files_in_memory: 1, max_files_per_conversation: 1 },
        monitoring_enabled: true,
        monitoring_events: ['conversation_initiation_metadata'],
        dtmf_input_settings: { dtmf_input_timeout: 0.5, hash_terminator: true, redact_input: true },
        background_sound: { volume: 0.01, crossfade_loop: true },
        source_attribution: true,
      },
      privacy: {
        record_voice: true,
        retention_days: 1,
        delete_transcript_and_pii: true,
        delete_audio: true,
        apply_to_existing_conversations: true,
        zero_retention_mode: true,
        conversation_history_redaction: {
          enabled: true,
          excluded_data_collection_ids: ['test-value'],
        },
        user_memory: { enabled: true },
      },
      call_limits: { agent_concurrency_limit: 1, daily_limit: 1, bursting_enabled: true },
      auth: { enable_auth: true },
      language: 'test-value',
      cascade_timeout_seconds: 2,
      tags: ['test-value'],
      overrides: { first_message: true },
    });
    expect(result).toEqual({
      speechEngineId: 'test-value',
      name: 'test-value',
      speechEngine: { wsUrl: 'test-value', requestHeaders: { key: 'test-value' } },
      asr: {
        quality: 'high',
        provider: 'elevenlabs',
        userInputAudioFormat: 'pcm_8000',
        keywords: ['test-value'],
      },
      tts: {
        modelId: 'eleven_turbo_v2',
        voiceId: 'test-value',
        supportedVoices: [
          {
            label: 'test-value',
            voiceId: 'test-value',
            description: 'test-value',
            language: 'test-value',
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
        stability: 0,
        speed: 0.7,
        similarityBoost: 0,
        cloneStrength: 0,
        gainDb: -12,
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
      },
      turn: {
        turnTimeout: 1,
        initialWaitTime: 1,
        silenceEndCallTimeout: 1,
        turnEagerness: 'patient',
        spellingPatience: 'auto',
        speculativeTurn: true,
        retranscribeOnTurnTimeout: true,
        turnModel: 'turn_v2',
        interruptionIgnoreTerms: ['test-value'],
        interruptionIgnoreTermLanguages: ['test-value'],
        mergeWithDefaultIgnoreTerms: true,
        transcribeOnDisabledInterruptions: true,
      },
      vad: {},
      conversation: {
        textOnly: true,
        maxDurationSeconds: 1,
        maxDurationWarningSeconds: 1,
        clientEvents: ['conversation_initiation_metadata'],
        fileInput: { enabled: true, maxFilesInMemory: 1, maxFilesPerConversation: 1 },
        monitoringEnabled: true,
        monitoringEvents: ['conversation_initiation_metadata'],
        dtmfInputSettings: { dtmfInputTimeout: 0.5, hashTerminator: true, redactInput: true },
        backgroundSound: { volume: 0.01, crossfadeLoop: true },
        sourceAttribution: true,
      },
      privacy: {
        recordVoice: true,
        retentionDays: 1,
        deleteTranscriptAndPii: true,
        deleteAudio: true,
        applyToExistingConversations: true,
        zeroRetentionMode: true,
        conversationHistoryRedaction: { enabled: true, excludedDataCollectionIds: ['test-value'] },
        userMemory: { enabled: true },
      },
      callLimits: { agentConcurrencyLimit: 1, dailyLimit: 1, burstingEnabled: true },
      auth: { enableAuth: true },
      upstreamAuth: { issuer: 'test-value', keys: [{ kid: 'test-value', pub: 'test-value' }] },
      language: 'test-value',
      cascadeTimeoutSeconds: 1,
      tags: ['test-value'],
      overrides: { firstMessage: true },
      metadata: {
        createdAtUnixSecs: 1,
        updatedAtUnixSecs: 1,
        createdFrom: 'cli',
        lastUpdatedFrom: 'cli',
      },
      accessInfo: {
        isCreator: true,
        creatorName: 'test-value',
        creatorEmail: 'test-value',
        role: 'admin',
        anonymousAccessLevelOverride: 'admin',
        accessSource: 'creator',
      },
    });
  });

  it('update decodes a 422 response as UnprocessableEntityError', async () => {
    const errorWireBody = {
      detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }],
    };
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => {
        return new Response(JSON.stringify(errorWireBody), {
          status: 422,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new SpeechEngineClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.update('test-value', {
        name: 'test-value',
        speechEngine: { wsUrl: 'test-value', requestHeaders: { key: 'test-value' } },
        asr: {
          quality: 'high',
          provider: 'elevenlabs',
          userInputAudioFormat: 'pcm_8000',
          keywords: ['test-value'],
        },
        tts: {
          modelId: 'eleven_turbo_v2',
          voiceId: 'test-value',
          supportedVoices: [
            {
              label: 'test-value',
              voiceId: 'test-value',
              description: 'test-value',
              language: 'test-value',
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
          stability: 0,
          speed: 0.7,
          similarityBoost: 0,
          cloneStrength: 0,
          gainDb: -12,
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
        },
        turn: {
          turnTimeout: 1,
          initialWaitTime: 1,
          silenceEndCallTimeout: 1,
          turnEagerness: 'patient',
          spellingPatience: 'auto',
          speculativeTurn: true,
          retranscribeOnTurnTimeout: true,
          turnModel: 'turn_v2',
          interruptionIgnoreTerms: ['test-value'],
          interruptionIgnoreTermLanguages: ['test-value'],
          mergeWithDefaultIgnoreTerms: true,
          transcribeOnDisabledInterruptions: true,
        },
        vad: {},
        conversation: {
          textOnly: true,
          maxDurationSeconds: 1,
          maxDurationWarningSeconds: 1,
          clientEvents: ['conversation_initiation_metadata'],
          fileInput: { enabled: true, maxFilesInMemory: 1, maxFilesPerConversation: 1 },
          monitoringEnabled: true,
          monitoringEvents: ['conversation_initiation_metadata'],
          dtmfInputSettings: { dtmfInputTimeout: 0.5, hashTerminator: true, redactInput: true },
          backgroundSound: { volume: 0.01, crossfadeLoop: true },
          sourceAttribution: true,
        },
        privacy: {
          recordVoice: true,
          retentionDays: 1,
          deleteTranscriptAndPii: true,
          deleteAudio: true,
          applyToExistingConversations: true,
          zeroRetentionMode: true,
          conversationHistoryRedaction: {
            enabled: true,
            excludedDataCollectionIds: ['test-value'],
          },
          userMemory: { enabled: true },
        },
        callLimits: { agentConcurrencyLimit: 1, dailyLimit: 1, burstingEnabled: true },
        auth: { enableAuth: true },
        language: 'test-value',
        cascadeTimeoutSeconds: 2,
        tags: ['test-value'],
        overrides: { firstMessage: true },
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.update('test-value', {
        name: 'test-value',
        speechEngine: { wsUrl: 'test-value', requestHeaders: { key: 'test-value' } },
        asr: {
          quality: 'high',
          provider: 'elevenlabs',
          userInputAudioFormat: 'pcm_8000',
          keywords: ['test-value'],
        },
        tts: {
          modelId: 'eleven_turbo_v2',
          voiceId: 'test-value',
          supportedVoices: [
            {
              label: 'test-value',
              voiceId: 'test-value',
              description: 'test-value',
              language: 'test-value',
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
          stability: 0,
          speed: 0.7,
          similarityBoost: 0,
          cloneStrength: 0,
          gainDb: -12,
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
        },
        turn: {
          turnTimeout: 1,
          initialWaitTime: 1,
          silenceEndCallTimeout: 1,
          turnEagerness: 'patient',
          spellingPatience: 'auto',
          speculativeTurn: true,
          retranscribeOnTurnTimeout: true,
          turnModel: 'turn_v2',
          interruptionIgnoreTerms: ['test-value'],
          interruptionIgnoreTermLanguages: ['test-value'],
          mergeWithDefaultIgnoreTerms: true,
          transcribeOnDisabledInterruptions: true,
        },
        vad: {},
        conversation: {
          textOnly: true,
          maxDurationSeconds: 1,
          maxDurationWarningSeconds: 1,
          clientEvents: ['conversation_initiation_metadata'],
          fileInput: { enabled: true, maxFilesInMemory: 1, maxFilesPerConversation: 1 },
          monitoringEnabled: true,
          monitoringEvents: ['conversation_initiation_metadata'],
          dtmfInputSettings: { dtmfInputTimeout: 0.5, hashTerminator: true, redactInput: true },
          backgroundSound: { volume: 0.01, crossfadeLoop: true },
          sourceAttribution: true,
        },
        privacy: {
          recordVoice: true,
          retentionDays: 1,
          deleteTranscriptAndPii: true,
          deleteAudio: true,
          applyToExistingConversations: true,
          zeroRetentionMode: true,
          conversationHistoryRedaction: {
            enabled: true,
            excludedDataCollectionIds: ['test-value'],
          },
          userMemory: { enabled: true },
        },
        callLimits: { agentConcurrencyLimit: 1, dailyLimit: 1, burstingEnabled: true },
        auth: { enableAuth: true },
        language: 'test-value',
        cascadeTimeoutSeconds: 2,
        tags: ['test-value'],
        overrides: { firstMessage: true },
      }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('delete sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(null, { status: 204 });
      }),
    );

    const service = new SpeechEngineClient({ baseUrl } as BaseClientOptions);
    await service.delete('test-value');

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('DELETE');
    expect(parsedUrl.pathname).toContain('test-value');
  });

  it('delete decodes a 422 response as UnprocessableEntityError', async () => {
    const errorWireBody = {
      detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }],
    };
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => {
        return new Response(JSON.stringify(errorWireBody), {
          status: 422,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new SpeechEngineClient({ baseUrl } as BaseClientOptions);

    await expect(service.delete('test-value')).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(service.delete('test-value')).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('duplicate sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            speech_engine_id: 'test-value',
            name: 'test-value',
            speech_engine: { ws_url: 'test-value', request_headers: { key: 'test-value' } },
            asr: {
              quality: 'high',
              provider: 'elevenlabs',
              user_input_audio_format: 'pcm_8000',
              keywords: ['test-value'],
            },
            tts: {
              model_id: 'eleven_turbo_v2',
              voice_id: 'test-value',
              supported_voices: [
                {
                  label: 'test-value',
                  voice_id: 'test-value',
                  description: 'test-value',
                  language: 'test-value',
                  stability: 0,
                  speed: 0.7,
                  similarity_boost: 0,
                  clone_strength: 0,
                  gain_db: -12,
                },
              ],
              expressive_mode: true,
              suggested_audio_tags: [{ tag: 'test-value', description: 'test-value' }],
              agent_output_audio_format: 'pcm_8000',
              optimize_streaming_latency: 0,
              stability: 0,
              speed: 0.7,
              similarity_boost: 0,
              clone_strength: 0,
              gain_db: -12,
              text_normalisation_type: 'system_prompt',
              pronunciation_dictionary_locators: [
                { pronunciation_dictionary_id: 'test-value', version_id: 'test-value' },
              ],
              enable_phoneme_tags: true,
              audio_effects: {
                filter_preset_id: 'test-value',
                distance: 0,
                environment_id: 'test-value',
                background_noise_id: 'test-value',
                send_level: 0,
                pan: -1,
              },
            },
            turn: {
              turn_timeout: 1,
              initial_wait_time: 1,
              silence_end_call_timeout: 1,
              turn_eagerness: 'patient',
              spelling_patience: 'auto',
              speculative_turn: true,
              retranscribe_on_turn_timeout: true,
              turn_model: 'turn_v2',
              interruption_ignore_terms: ['test-value'],
              interruption_ignore_term_languages: ['test-value'],
              merge_with_default_ignore_terms: true,
              transcribe_on_disabled_interruptions: true,
            },
            vad: {},
            conversation: {
              text_only: true,
              max_duration_seconds: 1,
              max_duration_warning_seconds: 1,
              client_events: ['conversation_initiation_metadata'],
              file_input: { enabled: true, max_files_in_memory: 1, max_files_per_conversation: 1 },
              monitoring_enabled: true,
              monitoring_events: ['conversation_initiation_metadata'],
              dtmf_input_settings: {
                dtmf_input_timeout: 0.5,
                hash_terminator: true,
                redact_input: true,
              },
              background_sound: { volume: 0.01, crossfade_loop: true },
              source_attribution: true,
            },
            privacy: {
              record_voice: true,
              retention_days: 1,
              delete_transcript_and_pii: true,
              delete_audio: true,
              apply_to_existing_conversations: true,
              zero_retention_mode: true,
              conversation_history_redaction: {
                enabled: true,
                excluded_data_collection_ids: ['test-value'],
              },
              user_memory: { enabled: true },
            },
            call_limits: { agent_concurrency_limit: 1, daily_limit: 1, bursting_enabled: true },
            auth: { enable_auth: true },
            upstream_auth: {
              issuer: 'test-value',
              keys: [{ kid: 'test-value', pub: 'test-value' }],
            },
            language: 'test-value',
            cascade_timeout_seconds: 1,
            tags: ['test-value'],
            overrides: { first_message: true },
            metadata: {
              created_at_unix_secs: 1,
              updated_at_unix_secs: 1,
              created_from: 'cli',
              last_updated_from: 'cli',
            },
            access_info: {
              is_creator: true,
              creator_name: 'test-value',
              creator_email: 'test-value',
              role: 'admin',
              anonymous_access_level_override: 'admin',
              access_source: 'creator',
            },
          }),
          {
            status: 201,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new SpeechEngineClient({ baseUrl } as BaseClientOptions);
    const result = await service.duplicate('test-value', { name: 'test-value' });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(JSON.parse(init.body as string)).toEqual({ name: 'test-value' });
    expect(result).toEqual({
      speechEngineId: 'test-value',
      name: 'test-value',
      speechEngine: { wsUrl: 'test-value', requestHeaders: { key: 'test-value' } },
      asr: {
        quality: 'high',
        provider: 'elevenlabs',
        userInputAudioFormat: 'pcm_8000',
        keywords: ['test-value'],
      },
      tts: {
        modelId: 'eleven_turbo_v2',
        voiceId: 'test-value',
        supportedVoices: [
          {
            label: 'test-value',
            voiceId: 'test-value',
            description: 'test-value',
            language: 'test-value',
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
        stability: 0,
        speed: 0.7,
        similarityBoost: 0,
        cloneStrength: 0,
        gainDb: -12,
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
      },
      turn: {
        turnTimeout: 1,
        initialWaitTime: 1,
        silenceEndCallTimeout: 1,
        turnEagerness: 'patient',
        spellingPatience: 'auto',
        speculativeTurn: true,
        retranscribeOnTurnTimeout: true,
        turnModel: 'turn_v2',
        interruptionIgnoreTerms: ['test-value'],
        interruptionIgnoreTermLanguages: ['test-value'],
        mergeWithDefaultIgnoreTerms: true,
        transcribeOnDisabledInterruptions: true,
      },
      vad: {},
      conversation: {
        textOnly: true,
        maxDurationSeconds: 1,
        maxDurationWarningSeconds: 1,
        clientEvents: ['conversation_initiation_metadata'],
        fileInput: { enabled: true, maxFilesInMemory: 1, maxFilesPerConversation: 1 },
        monitoringEnabled: true,
        monitoringEvents: ['conversation_initiation_metadata'],
        dtmfInputSettings: { dtmfInputTimeout: 0.5, hashTerminator: true, redactInput: true },
        backgroundSound: { volume: 0.01, crossfadeLoop: true },
        sourceAttribution: true,
      },
      privacy: {
        recordVoice: true,
        retentionDays: 1,
        deleteTranscriptAndPii: true,
        deleteAudio: true,
        applyToExistingConversations: true,
        zeroRetentionMode: true,
        conversationHistoryRedaction: { enabled: true, excludedDataCollectionIds: ['test-value'] },
        userMemory: { enabled: true },
      },
      callLimits: { agentConcurrencyLimit: 1, dailyLimit: 1, burstingEnabled: true },
      auth: { enableAuth: true },
      upstreamAuth: { issuer: 'test-value', keys: [{ kid: 'test-value', pub: 'test-value' }] },
      language: 'test-value',
      cascadeTimeoutSeconds: 1,
      tags: ['test-value'],
      overrides: { firstMessage: true },
      metadata: {
        createdAtUnixSecs: 1,
        updatedAtUnixSecs: 1,
        createdFrom: 'cli',
        lastUpdatedFrom: 'cli',
      },
      accessInfo: {
        isCreator: true,
        creatorName: 'test-value',
        creatorEmail: 'test-value',
        role: 'admin',
        anonymousAccessLevelOverride: 'admin',
        accessSource: 'creator',
      },
    });
  });

  it('duplicate decodes a 422 response as UnprocessableEntityError', async () => {
    const errorWireBody = {
      detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }],
    };
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => {
        return new Response(JSON.stringify(errorWireBody), {
          status: 422,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new SpeechEngineClient({ baseUrl } as BaseClientOptions);

    await expect(service.duplicate('test-value', { name: 'test-value' })).rejects.toBeInstanceOf(
      UnprocessableEntityError,
    );
    await expect(service.duplicate('test-value', { name: 'test-value' })).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });
});
