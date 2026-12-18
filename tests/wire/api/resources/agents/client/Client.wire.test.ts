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
import { AgentsClient } from '../../../../../../src/api/resources/agents/client/Client';
import type { BaseClientOptions } from '../../../../../../src/http/types';
import { UnprocessableEntityError } from '../../../../../../src/api/errors/UnprocessableEntityError';

const baseUrl = 'https://wire-test.example.com';

describe('AgentsClient (wire)', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('create sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(JSON.stringify({ agent_id: 'test-value' }), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new AgentsClient({ baseUrl } as BaseClientOptions);
    const result = await service.create({
      ...{
        conversationConfig: {
          asr: { keywords: ['test-value'] },
          turn: {
            turnTimeout: 1,
            initialWaitTime: 1,
            silenceEndCallTimeout: 1,
            speculativeTurn: true,
            retranscribeOnTurnTimeout: true,
            interruptionIgnoreTerms: ['test-value'],
            interruptionIgnoreTermLanguages: ['test-value'],
            mergeWithDefaultIgnoreTerms: true,
            transcribeOnDisabledInterruptions: true,
            noisyEnvironmentDetection: true,
            noisyEnvironmentMessage: 'test-value',
          },
          tts: {
            voiceId: 'test-value',
            expressiveMode: true,
            stability: 0,
            speed: 0.7,
            similarityBoost: 0,
            cloneStrength: 0,
            gainDb: -12,
            enablePhonemeTags: true,
          },
          conversation: {
            textOnly: true,
            maxDurationSeconds: 1,
            maxDurationWarningSeconds: 1,
            monitoringEnabled: true,
            sourceAttribution: true,
          },
          languagePresets: { key: { overrides: {} } },
          vad: {},
          agent: {
            firstMessage: 'test-value',
            language: 'test-value',
            hinglishMode: true,
            dynamicVariables: {},
            disableFirstMessageInterruptions: true,
            maxConversationDurationMessage: 'test-value',
          },
        },
        platformSettings: {
          evaluation: {},
          widget: {
            bgColor: 'test-value',
            textColor: 'test-value',
            btnColor: 'test-value',
            btnTextColor: 'test-value',
            borderColor: 'test-value',
            focusColor: 'test-value',
            borderRadius: 1,
            btnRadius: 1,
            actionText: 'test-value',
            startCallText: 'test-value',
            endCallText: 'test-value',
            expandText: 'test-value',
            listeningText: 'test-value',
            speakingText: 'test-value',
            shareablePageText: 'test-value',
            shareablePageShowTerms: true,
            termsText: 'test-value',
            termsHtml: 'test-value',
            termsKey: 'test-value',
            showAvatarWhenCollapsed: true,
            disableBanner: true,
            overrideLink: 'test-value',
            markdownLinkIncludeWww: true,
            markdownLinkAllowHttp: true,
            micMutingEnabled: true,
            transcriptEnabled: true,
            textInputEnabled: true,
            conversationModeToggleEnabled: true,
            defaultExpanded: true,
            alwaysExpanded: true,
            dismissible: true,
            showAgentStatus: true,
            showConversationId: true,
            stripAudioTags: true,
            showResizeButton: true,
            endConfirmationEnabled: true,
            mobileFullscreen: true,
            transcriptSpeechSyncEnabled: true,
            languageSelector: true,
            supportsTextOnly: true,
            customAvatarPath: 'test-value',
          },
          dataCollection: {
            key: {
              type: 'boolean',
              description: 'test-value',
              enum: ['test-value'],
              isSystemProvided: true,
              dynamicVariable: 'test-value',
              allowedValuesDynamicVariable: 'test-value',
              isOmitted: true,
              name: 'test-value',
            },
          },
          dataCollectionScopes: { key: 'conversation' },
          analysisItems: {},
          overrides: {
            customLlmExtraBody: true,
            enableConversationInitiationClientDataFromWebhook: true,
            enableStartingWorkflowNodeIdFromClient: true,
            enableProcedureIdsFromClient: true,
          },
          workspaceOverrides: {},
          testing: {},
          archived: true,
          guardrails: {},
          summaryLanguage: 'test-value',
          autoTranslateTranscriptToAppLanguage: true,
          auth: { enableAuth: true, requireOriginHeader: true, shareableToken: 'test-value' },
          callLimits: { agentConcurrencyLimit: 1, dailyLimit: 1, burstingEnabled: true },
          queueingConfig: { enabled: true, waitTimeoutSeconds: 1800 },
          privacy: {
            recordVoice: true,
            retentionDays: 1,
            deleteTranscriptAndPii: true,
            deleteAudio: true,
            applyToExistingConversations: true,
            zeroRetentionMode: true,
          },
          trustContext: 'unknown',
          analysisLlm: 'gpt-4o-mini',
          topicDiscovery: {},
          sentimentAnalysis: {},
          alerting: { autoResolveAfterInactiveMinutes: 1, environments: ['test-value'] },
        },
        workflow: {
          edges: { key: { source: 'test-value', target: 'test-value' } },
          nodes: { key: { label: 'test-value', edgeOrder: ['test-value'], type: 'start' } },
          preventSubagentLoops: true,
        },
        name: 'test-value',
        tags: ['test-value'],
      },
      enableVersioning: true,
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(parsedUrl.searchParams.get('enable_versioning')).toBe('true');
    expect(JSON.parse(init.body as string)).toEqual({
      conversation_config: {
        asr: { keywords: ['test-value'] },
        turn: {
          turn_timeout: 1,
          initial_wait_time: 1,
          silence_end_call_timeout: 1,
          speculative_turn: true,
          retranscribe_on_turn_timeout: true,
          interruption_ignore_terms: ['test-value'],
          interruption_ignore_term_languages: ['test-value'],
          merge_with_default_ignore_terms: true,
          transcribe_on_disabled_interruptions: true,
          noisy_environment_detection: true,
          noisy_environment_message: 'test-value',
        },
        tts: {
          voice_id: 'test-value',
          expressive_mode: true,
          stability: 0,
          speed: 0.7,
          similarity_boost: 0,
          clone_strength: 0,
          gain_db: -12,
          enable_phoneme_tags: true,
        },
        conversation: {
          text_only: true,
          max_duration_seconds: 1,
          max_duration_warning_seconds: 1,
          monitoring_enabled: true,
          source_attribution: true,
        },
        language_presets: { key: { overrides: {} } },
        vad: {},
        agent: {
          first_message: 'test-value',
          language: 'test-value',
          hinglish_mode: true,
          dynamic_variables: {},
          disable_first_message_interruptions: true,
          max_conversation_duration_message: 'test-value',
        },
      },
      platform_settings: {
        evaluation: {},
        widget: {
          bg_color: 'test-value',
          text_color: 'test-value',
          btn_color: 'test-value',
          btn_text_color: 'test-value',
          border_color: 'test-value',
          focus_color: 'test-value',
          border_radius: 1,
          btn_radius: 1,
          action_text: 'test-value',
          start_call_text: 'test-value',
          end_call_text: 'test-value',
          expand_text: 'test-value',
          listening_text: 'test-value',
          speaking_text: 'test-value',
          shareable_page_text: 'test-value',
          shareable_page_show_terms: true,
          terms_text: 'test-value',
          terms_html: 'test-value',
          terms_key: 'test-value',
          show_avatar_when_collapsed: true,
          disable_banner: true,
          override_link: 'test-value',
          markdown_link_include_www: true,
          markdown_link_allow_http: true,
          mic_muting_enabled: true,
          transcript_enabled: true,
          text_input_enabled: true,
          conversation_mode_toggle_enabled: true,
          default_expanded: true,
          always_expanded: true,
          dismissible: true,
          show_agent_status: true,
          show_conversation_id: true,
          strip_audio_tags: true,
          show_resize_button: true,
          end_confirmation_enabled: true,
          mobile_fullscreen: true,
          transcript_speech_sync_enabled: true,
          language_selector: true,
          supports_text_only: true,
          custom_avatar_path: 'test-value',
        },
        data_collection: {
          key: {
            type: 'boolean',
            description: 'test-value',
            enum: ['test-value'],
            is_system_provided: true,
            dynamic_variable: 'test-value',
            allowed_values_dynamic_variable: 'test-value',
            is_omitted: true,
            name: 'test-value',
          },
        },
        data_collection_scopes: { key: 'conversation' },
        analysis_items: {},
        overrides: {
          custom_llm_extra_body: true,
          enable_conversation_initiation_client_data_from_webhook: true,
          enable_starting_workflow_node_id_from_client: true,
          enable_procedure_ids_from_client: true,
        },
        workspace_overrides: {},
        testing: {},
        archived: true,
        guardrails: {},
        summary_language: 'test-value',
        auto_translate_transcript_to_app_language: true,
        auth: { enable_auth: true, require_origin_header: true, shareable_token: 'test-value' },
        call_limits: { agent_concurrency_limit: 1, daily_limit: 1, bursting_enabled: true },
        queueing_config: { enabled: true, wait_timeout_seconds: 1800 },
        privacy: {
          record_voice: true,
          retention_days: 1,
          delete_transcript_and_pii: true,
          delete_audio: true,
          apply_to_existing_conversations: true,
          zero_retention_mode: true,
        },
        trust_context: 'unknown',
        analysis_llm: 'gpt-4o-mini',
        topic_discovery: {},
        sentiment_analysis: {},
        alerting: { auto_resolve_after_inactive_minutes: 1, environments: ['test-value'] },
      },
      workflow: {
        edges: { key: { source: 'test-value', target: 'test-value' } },
        nodes: { key: { label: 'test-value', edge_order: ['test-value'], type: 'start' } },
        prevent_subagent_loops: true,
      },
      name: 'test-value',
      tags: ['test-value'],
    });
    expect(result).toEqual({ agentId: 'test-value' });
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

    const service = new AgentsClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.create({
        ...{
          conversationConfig: {
            asr: { keywords: ['test-value'] },
            turn: {
              turnTimeout: 1,
              initialWaitTime: 1,
              silenceEndCallTimeout: 1,
              speculativeTurn: true,
              retranscribeOnTurnTimeout: true,
              interruptionIgnoreTerms: ['test-value'],
              interruptionIgnoreTermLanguages: ['test-value'],
              mergeWithDefaultIgnoreTerms: true,
              transcribeOnDisabledInterruptions: true,
              noisyEnvironmentDetection: true,
              noisyEnvironmentMessage: 'test-value',
            },
            tts: {
              voiceId: 'test-value',
              expressiveMode: true,
              stability: 0,
              speed: 0.7,
              similarityBoost: 0,
              cloneStrength: 0,
              gainDb: -12,
              enablePhonemeTags: true,
            },
            conversation: {
              textOnly: true,
              maxDurationSeconds: 1,
              maxDurationWarningSeconds: 1,
              monitoringEnabled: true,
              sourceAttribution: true,
            },
            languagePresets: { key: { overrides: {} } },
            vad: {},
            agent: {
              firstMessage: 'test-value',
              language: 'test-value',
              hinglishMode: true,
              dynamicVariables: {},
              disableFirstMessageInterruptions: true,
              maxConversationDurationMessage: 'test-value',
            },
          },
          platformSettings: {
            evaluation: {},
            widget: {
              bgColor: 'test-value',
              textColor: 'test-value',
              btnColor: 'test-value',
              btnTextColor: 'test-value',
              borderColor: 'test-value',
              focusColor: 'test-value',
              borderRadius: 1,
              btnRadius: 1,
              actionText: 'test-value',
              startCallText: 'test-value',
              endCallText: 'test-value',
              expandText: 'test-value',
              listeningText: 'test-value',
              speakingText: 'test-value',
              shareablePageText: 'test-value',
              shareablePageShowTerms: true,
              termsText: 'test-value',
              termsHtml: 'test-value',
              termsKey: 'test-value',
              showAvatarWhenCollapsed: true,
              disableBanner: true,
              overrideLink: 'test-value',
              markdownLinkIncludeWww: true,
              markdownLinkAllowHttp: true,
              micMutingEnabled: true,
              transcriptEnabled: true,
              textInputEnabled: true,
              conversationModeToggleEnabled: true,
              defaultExpanded: true,
              alwaysExpanded: true,
              dismissible: true,
              showAgentStatus: true,
              showConversationId: true,
              stripAudioTags: true,
              showResizeButton: true,
              endConfirmationEnabled: true,
              mobileFullscreen: true,
              transcriptSpeechSyncEnabled: true,
              languageSelector: true,
              supportsTextOnly: true,
              customAvatarPath: 'test-value',
            },
            dataCollection: {
              key: {
                type: 'boolean',
                description: 'test-value',
                enum: ['test-value'],
                isSystemProvided: true,
                dynamicVariable: 'test-value',
                allowedValuesDynamicVariable: 'test-value',
                isOmitted: true,
                name: 'test-value',
              },
            },
            dataCollectionScopes: { key: 'conversation' },
            analysisItems: {},
            overrides: {
              customLlmExtraBody: true,
              enableConversationInitiationClientDataFromWebhook: true,
              enableStartingWorkflowNodeIdFromClient: true,
              enableProcedureIdsFromClient: true,
            },
            workspaceOverrides: {},
            testing: {},
            archived: true,
            guardrails: {},
            summaryLanguage: 'test-value',
            autoTranslateTranscriptToAppLanguage: true,
            auth: { enableAuth: true, requireOriginHeader: true, shareableToken: 'test-value' },
            callLimits: { agentConcurrencyLimit: 1, dailyLimit: 1, burstingEnabled: true },
            queueingConfig: { enabled: true, waitTimeoutSeconds: 1800 },
            privacy: {
              recordVoice: true,
              retentionDays: 1,
              deleteTranscriptAndPii: true,
              deleteAudio: true,
              applyToExistingConversations: true,
              zeroRetentionMode: true,
            },
            trustContext: 'unknown',
            analysisLlm: 'gpt-4o-mini',
            topicDiscovery: {},
            sentimentAnalysis: {},
            alerting: { autoResolveAfterInactiveMinutes: 1, environments: ['test-value'] },
          },
          workflow: {
            edges: { key: { source: 'test-value', target: 'test-value' } },
            nodes: { key: { label: 'test-value', edgeOrder: ['test-value'], type: 'start' } },
            preventSubagentLoops: true,
          },
          name: 'test-value',
          tags: ['test-value'],
        },
        enableVersioning: true,
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.create({
        ...{
          conversationConfig: {
            asr: { keywords: ['test-value'] },
            turn: {
              turnTimeout: 1,
              initialWaitTime: 1,
              silenceEndCallTimeout: 1,
              speculativeTurn: true,
              retranscribeOnTurnTimeout: true,
              interruptionIgnoreTerms: ['test-value'],
              interruptionIgnoreTermLanguages: ['test-value'],
              mergeWithDefaultIgnoreTerms: true,
              transcribeOnDisabledInterruptions: true,
              noisyEnvironmentDetection: true,
              noisyEnvironmentMessage: 'test-value',
            },
            tts: {
              voiceId: 'test-value',
              expressiveMode: true,
              stability: 0,
              speed: 0.7,
              similarityBoost: 0,
              cloneStrength: 0,
              gainDb: -12,
              enablePhonemeTags: true,
            },
            conversation: {
              textOnly: true,
              maxDurationSeconds: 1,
              maxDurationWarningSeconds: 1,
              monitoringEnabled: true,
              sourceAttribution: true,
            },
            languagePresets: { key: { overrides: {} } },
            vad: {},
            agent: {
              firstMessage: 'test-value',
              language: 'test-value',
              hinglishMode: true,
              dynamicVariables: {},
              disableFirstMessageInterruptions: true,
              maxConversationDurationMessage: 'test-value',
            },
          },
          platformSettings: {
            evaluation: {},
            widget: {
              bgColor: 'test-value',
              textColor: 'test-value',
              btnColor: 'test-value',
              btnTextColor: 'test-value',
              borderColor: 'test-value',
              focusColor: 'test-value',
              borderRadius: 1,
              btnRadius: 1,
              actionText: 'test-value',
              startCallText: 'test-value',
              endCallText: 'test-value',
              expandText: 'test-value',
              listeningText: 'test-value',
              speakingText: 'test-value',
              shareablePageText: 'test-value',
              shareablePageShowTerms: true,
              termsText: 'test-value',
              termsHtml: 'test-value',
              termsKey: 'test-value',
              showAvatarWhenCollapsed: true,
              disableBanner: true,
              overrideLink: 'test-value',
              markdownLinkIncludeWww: true,
              markdownLinkAllowHttp: true,
              micMutingEnabled: true,
              transcriptEnabled: true,
              textInputEnabled: true,
              conversationModeToggleEnabled: true,
              defaultExpanded: true,
              alwaysExpanded: true,
              dismissible: true,
              showAgentStatus: true,
              showConversationId: true,
              stripAudioTags: true,
              showResizeButton: true,
              endConfirmationEnabled: true,
              mobileFullscreen: true,
              transcriptSpeechSyncEnabled: true,
              languageSelector: true,
              supportsTextOnly: true,
              customAvatarPath: 'test-value',
            },
            dataCollection: {
              key: {
                type: 'boolean',
                description: 'test-value',
                enum: ['test-value'],
                isSystemProvided: true,
                dynamicVariable: 'test-value',
                allowedValuesDynamicVariable: 'test-value',
                isOmitted: true,
                name: 'test-value',
              },
            },
            dataCollectionScopes: { key: 'conversation' },
            analysisItems: {},
            overrides: {
              customLlmExtraBody: true,
              enableConversationInitiationClientDataFromWebhook: true,
              enableStartingWorkflowNodeIdFromClient: true,
              enableProcedureIdsFromClient: true,
            },
            workspaceOverrides: {},
            testing: {},
            archived: true,
            guardrails: {},
            summaryLanguage: 'test-value',
            autoTranslateTranscriptToAppLanguage: true,
            auth: { enableAuth: true, requireOriginHeader: true, shareableToken: 'test-value' },
            callLimits: { agentConcurrencyLimit: 1, dailyLimit: 1, burstingEnabled: true },
            queueingConfig: { enabled: true, waitTimeoutSeconds: 1800 },
            privacy: {
              recordVoice: true,
              retentionDays: 1,
              deleteTranscriptAndPii: true,
              deleteAudio: true,
              applyToExistingConversations: true,
              zeroRetentionMode: true,
            },
            trustContext: 'unknown',
            analysisLlm: 'gpt-4o-mini',
            topicDiscovery: {},
            sentimentAnalysis: {},
            alerting: { autoResolveAfterInactiveMinutes: 1, environments: ['test-value'] },
          },
          workflow: {
            edges: { key: { source: 'test-value', target: 'test-value' } },
            nodes: { key: { label: 'test-value', edgeOrder: ['test-value'], type: 'start' } },
            preventSubagentLoops: true,
          },
          name: 'test-value',
          tags: ['test-value'],
        },
        enableVersioning: true,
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
            agent_id: 'test-value',
            name: 'test-value',
            conversation_config: {
              asr: { keywords: ['test-value'] },
              turn: {
                turn_timeout: 1,
                initial_wait_time: 1,
                silence_end_call_timeout: 1,
                speculative_turn: true,
                retranscribe_on_turn_timeout: true,
                interruption_ignore_terms: ['test-value'],
                interruption_ignore_term_languages: ['test-value'],
                merge_with_default_ignore_terms: true,
                transcribe_on_disabled_interruptions: true,
                noisy_environment_detection: true,
                noisy_environment_message: 'test-value',
              },
              tts: {
                voice_id: 'test-value',
                expressive_mode: true,
                stability: 0,
                speed: 0.7,
                similarity_boost: 0,
                clone_strength: 0,
                gain_db: -12,
                enable_phoneme_tags: true,
              },
              conversation: {
                text_only: true,
                max_duration_seconds: 1,
                max_duration_warning_seconds: 1,
                monitoring_enabled: true,
                source_attribution: true,
              },
              language_presets: { key: { overrides: {} } },
              vad: {},
              agent: {
                first_message: 'test-value',
                language: 'test-value',
                hinglish_mode: true,
                dynamic_variables: {},
                disable_first_message_interruptions: true,
                max_conversation_duration_message: 'test-value',
              },
            },
            metadata: { created_at_unix_secs: 1, updated_at_unix_secs: 1 },
            platform_settings: {
              evaluation: {},
              widget: {
                bg_color: 'test-value',
                text_color: 'test-value',
                btn_color: 'test-value',
                btn_text_color: 'test-value',
                border_color: 'test-value',
                focus_color: 'test-value',
                border_radius: 1,
                btn_radius: 1,
                action_text: 'test-value',
                start_call_text: 'test-value',
                end_call_text: 'test-value',
                expand_text: 'test-value',
                listening_text: 'test-value',
                speaking_text: 'test-value',
                shareable_page_text: 'test-value',
                shareable_page_show_terms: true,
                terms_text: 'test-value',
                terms_html: 'test-value',
                terms_key: 'test-value',
                show_avatar_when_collapsed: true,
                disable_banner: true,
                override_link: 'test-value',
                markdown_link_include_www: true,
                markdown_link_allow_http: true,
                mic_muting_enabled: true,
                transcript_enabled: true,
                text_input_enabled: true,
                conversation_mode_toggle_enabled: true,
                default_expanded: true,
                always_expanded: true,
                dismissible: true,
                show_agent_status: true,
                show_conversation_id: true,
                strip_audio_tags: true,
                show_resize_button: true,
                end_confirmation_enabled: true,
                mobile_fullscreen: true,
                transcript_speech_sync_enabled: true,
                language_selector: true,
                supports_text_only: true,
                custom_avatar_path: 'test-value',
              },
              data_collection: {
                key: {
                  type: 'boolean',
                  description: 'test-value',
                  enum: ['test-value'],
                  is_system_provided: true,
                  dynamic_variable: 'test-value',
                  allowed_values_dynamic_variable: 'test-value',
                  is_omitted: true,
                  name: 'test-value',
                },
              },
              data_collection_scopes: { key: 'conversation' },
              analysis_items: {},
              overrides: {
                custom_llm_extra_body: true,
                enable_conversation_initiation_client_data_from_webhook: true,
                enable_starting_workflow_node_id_from_client: true,
                enable_procedure_ids_from_client: true,
              },
              workspace_overrides: {},
              testing: {},
              archived: true,
              guardrails: {},
              summary_language: 'test-value',
              auto_translate_transcript_to_app_language: true,
              auth: {
                enable_auth: true,
                require_origin_header: true,
                shareable_token: 'test-value',
              },
              call_limits: { agent_concurrency_limit: 1, daily_limit: 1, bursting_enabled: true },
              queueing_config: { enabled: true, wait_timeout_seconds: 1800 },
              privacy: {
                record_voice: true,
                retention_days: 1,
                delete_transcript_and_pii: true,
                delete_audio: true,
                apply_to_existing_conversations: true,
                zero_retention_mode: true,
              },
              trust_context: 'unknown',
              analysis_llm: 'gpt-4o-mini',
              topic_discovery: {},
              sentiment_analysis: {},
              alerting: { auto_resolve_after_inactive_minutes: 1, environments: ['test-value'] },
              safety: {
                is_blocked_ivc: true,
                is_blocked_non_ivc: true,
                ignore_safety_evaluation: true,
              },
            },
            phone_numbers: [
              {
                phone_number: 'test-value',
                label: 'test-value',
                supports_inbound: true,
                supports_outbound: true,
                phone_number_id: 'test-value',
                provider: 'twilio',
              },
            ],
            whatsapp_accounts: [
              {
                business_account_id: 'test-value',
                phone_number_id: 'test-value',
                business_account_name: 'test-value',
                phone_number_name: 'test-value',
                phone_number: 'test-value',
                account_type: 'cloud_api',
                assigned_agent_id: 'test-value',
                enable_messaging: true,
                enable_audio_message_response: true,
                enable_typing_indicator: true,
                assigned_agent_name: 'test-value',
                is_token_expired: true,
              },
            ],
            workflow: {
              edges: {
                key: {
                  source: 'test-value',
                  target: 'test-value',
                  forward_condition: { label: 'test-value', type: 'unconditional' },
                  backward_condition: { label: 'test-value', type: 'unconditional' },
                  reroutes: [{ x: 1, y: 1 }],
                },
              },
              nodes: {
                key: {
                  type: 'start',
                  label: 'test-value',
                  position: { x: 1, y: 1 },
                  edge_order: ['test-value'],
                },
              },
              prevent_subagent_loops: true,
            },
            access_info: {
              is_creator: true,
              creator_name: 'test-value',
              creator_email: 'test-value',
              role: 'admin',
              anonymous_access_level_override: 'admin',
              access_source: 'creator',
            },
            tags: ['test-value'],
            version_id: 'test-value',
            branch_id: 'test-value',
            main_branch_id: 'test-value',
            procedures: {
              key: {
                procedure_id: 'test-value',
                version_id: 'test-value',
                name: 'test-value',
                type: 'free_form',
                trigger: 'test-value',
                referenced_tool_ids: ['test-value'],
                referenced_kb_ids: ['test-value'],
                referenced_procedure_ids: ['test-value'],
                referenced_dynamic_variables: ['test-value'],
                written_dynamic_variables: ['test-value'],
                folder_parent_id: 'test-value',
                visibility: { expression: { type: 'string_literal', value: 'test-value' } },
              },
            },
            default_hold_audio_url: 'test-value',
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new AgentsClient({ baseUrl } as BaseClientOptions);
    const result = await service.get('test-value', {
      versionId: 'test-value',
      branchId: 'test-value',
      includeProcedureGeneratedWorkflowElements: true,
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(parsedUrl.searchParams.get('version_id')).toBe('test-value');
    expect(parsedUrl.searchParams.get('branch_id')).toBe('test-value');
    expect(parsedUrl.searchParams.get('include_procedure_generated_workflow_elements')).toBe(
      'true',
    );
    expect(result).toEqual({
      agentId: 'test-value',
      name: 'test-value',
      conversationConfig: {
        asr: { keywords: ['test-value'] },
        turn: {
          turnTimeout: 1,
          initialWaitTime: 1,
          silenceEndCallTimeout: 1,
          speculativeTurn: true,
          retranscribeOnTurnTimeout: true,
          interruptionIgnoreTerms: ['test-value'],
          interruptionIgnoreTermLanguages: ['test-value'],
          mergeWithDefaultIgnoreTerms: true,
          transcribeOnDisabledInterruptions: true,
          noisyEnvironmentDetection: true,
          noisyEnvironmentMessage: 'test-value',
        },
        tts: {
          voiceId: 'test-value',
          expressiveMode: true,
          stability: 0,
          speed: 0.7,
          similarityBoost: 0,
          cloneStrength: 0,
          gainDb: -12,
          enablePhonemeTags: true,
        },
        conversation: {
          textOnly: true,
          maxDurationSeconds: 1,
          maxDurationWarningSeconds: 1,
          monitoringEnabled: true,
          sourceAttribution: true,
        },
        languagePresets: { key: { overrides: {} } },
        vad: {},
        agent: {
          firstMessage: 'test-value',
          language: 'test-value',
          hinglishMode: true,
          dynamicVariables: {},
          disableFirstMessageInterruptions: true,
          maxConversationDurationMessage: 'test-value',
        },
      },
      metadata: { createdAtUnixSecs: 1, updatedAtUnixSecs: 1 },
      platformSettings: {
        evaluation: {},
        widget: {
          bgColor: 'test-value',
          textColor: 'test-value',
          btnColor: 'test-value',
          btnTextColor: 'test-value',
          borderColor: 'test-value',
          focusColor: 'test-value',
          borderRadius: 1,
          btnRadius: 1,
          actionText: 'test-value',
          startCallText: 'test-value',
          endCallText: 'test-value',
          expandText: 'test-value',
          listeningText: 'test-value',
          speakingText: 'test-value',
          shareablePageText: 'test-value',
          shareablePageShowTerms: true,
          termsText: 'test-value',
          termsHtml: 'test-value',
          termsKey: 'test-value',
          showAvatarWhenCollapsed: true,
          disableBanner: true,
          overrideLink: 'test-value',
          markdownLinkIncludeWww: true,
          markdownLinkAllowHttp: true,
          micMutingEnabled: true,
          transcriptEnabled: true,
          textInputEnabled: true,
          conversationModeToggleEnabled: true,
          defaultExpanded: true,
          alwaysExpanded: true,
          dismissible: true,
          showAgentStatus: true,
          showConversationId: true,
          stripAudioTags: true,
          showResizeButton: true,
          endConfirmationEnabled: true,
          mobileFullscreen: true,
          transcriptSpeechSyncEnabled: true,
          languageSelector: true,
          supportsTextOnly: true,
          customAvatarPath: 'test-value',
        },
        dataCollection: {
          key: {
            type: 'boolean',
            description: 'test-value',
            enum: ['test-value'],
            isSystemProvided: true,
            dynamicVariable: 'test-value',
            allowedValuesDynamicVariable: 'test-value',
            isOmitted: true,
            name: 'test-value',
          },
        },
        dataCollectionScopes: { key: 'conversation' },
        analysisItems: {},
        overrides: {
          customLlmExtraBody: true,
          enableConversationInitiationClientDataFromWebhook: true,
          enableStartingWorkflowNodeIdFromClient: true,
          enableProcedureIdsFromClient: true,
        },
        workspaceOverrides: {},
        testing: {},
        archived: true,
        guardrails: {},
        summaryLanguage: 'test-value',
        autoTranslateTranscriptToAppLanguage: true,
        auth: { enableAuth: true, requireOriginHeader: true, shareableToken: 'test-value' },
        callLimits: { agentConcurrencyLimit: 1, dailyLimit: 1, burstingEnabled: true },
        queueingConfig: { enabled: true, waitTimeoutSeconds: 1800 },
        privacy: {
          recordVoice: true,
          retentionDays: 1,
          deleteTranscriptAndPii: true,
          deleteAudio: true,
          applyToExistingConversations: true,
          zeroRetentionMode: true,
        },
        trustContext: 'unknown',
        analysisLlm: 'gpt-4o-mini',
        topicDiscovery: {},
        sentimentAnalysis: {},
        alerting: { autoResolveAfterInactiveMinutes: 1, environments: ['test-value'] },
        safety: { isBlockedIvc: true, isBlockedNonIvc: true, ignoreSafetyEvaluation: true },
      },
      phoneNumbers: [
        {
          phoneNumber: 'test-value',
          label: 'test-value',
          supportsInbound: true,
          supportsOutbound: true,
          phoneNumberId: 'test-value',
          provider: 'twilio',
        },
      ],
      whatsappAccounts: [
        {
          businessAccountId: 'test-value',
          phoneNumberId: 'test-value',
          businessAccountName: 'test-value',
          phoneNumberName: 'test-value',
          phoneNumber: 'test-value',
          accountType: 'cloud_api',
          assignedAgentId: 'test-value',
          enableMessaging: true,
          enableAudioMessageResponse: true,
          enableTypingIndicator: true,
          assignedAgentName: 'test-value',
          isTokenExpired: true,
        },
      ],
      workflow: {
        edges: {
          key: {
            source: 'test-value',
            target: 'test-value',
            forwardCondition: { label: 'test-value', type: 'unconditional' },
            backwardCondition: { label: 'test-value', type: 'unconditional' },
            reroutes: [{ x: 1, y: 1 }],
          },
        },
        nodes: {
          key: {
            type: 'start',
            label: 'test-value',
            position: { x: 1, y: 1 },
            edgeOrder: ['test-value'],
          },
        },
        preventSubagentLoops: true,
      },
      accessInfo: {
        isCreator: true,
        creatorName: 'test-value',
        creatorEmail: 'test-value',
        role: 'admin',
        anonymousAccessLevelOverride: 'admin',
        accessSource: 'creator',
      },
      tags: ['test-value'],
      versionId: 'test-value',
      branchId: 'test-value',
      mainBranchId: 'test-value',
      procedures: {
        key: {
          procedureId: 'test-value',
          versionId: 'test-value',
          name: 'test-value',
          type: 'free_form',
          trigger: 'test-value',
          referencedToolIds: ['test-value'],
          referencedKbIds: ['test-value'],
          referencedProcedureIds: ['test-value'],
          referencedDynamicVariables: ['test-value'],
          writtenDynamicVariables: ['test-value'],
          folderParentId: 'test-value',
          visibility: { expression: { type: 'string_literal', value: 'test-value' } },
        },
      },
      defaultHoldAudioUrl: 'test-value',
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

    const service = new AgentsClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.get('test-value', {
        versionId: 'test-value',
        branchId: 'test-value',
        includeProcedureGeneratedWorkflowElements: true,
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.get('test-value', {
        versionId: 'test-value',
        branchId: 'test-value',
        includeProcedureGeneratedWorkflowElements: true,
      }),
    ).rejects.toMatchObject({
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
            agent_id: 'test-value',
            name: 'test-value',
            conversation_config: {
              asr: { keywords: ['test-value'] },
              turn: {
                turn_timeout: 1,
                initial_wait_time: 1,
                silence_end_call_timeout: 1,
                speculative_turn: true,
                retranscribe_on_turn_timeout: true,
                interruption_ignore_terms: ['test-value'],
                interruption_ignore_term_languages: ['test-value'],
                merge_with_default_ignore_terms: true,
                transcribe_on_disabled_interruptions: true,
                noisy_environment_detection: true,
                noisy_environment_message: 'test-value',
              },
              tts: {
                voice_id: 'test-value',
                expressive_mode: true,
                stability: 0,
                speed: 0.7,
                similarity_boost: 0,
                clone_strength: 0,
                gain_db: -12,
                enable_phoneme_tags: true,
              },
              conversation: {
                text_only: true,
                max_duration_seconds: 1,
                max_duration_warning_seconds: 1,
                monitoring_enabled: true,
                source_attribution: true,
              },
              language_presets: { key: { overrides: {} } },
              vad: {},
              agent: {
                first_message: 'test-value',
                language: 'test-value',
                hinglish_mode: true,
                dynamic_variables: {},
                disable_first_message_interruptions: true,
                max_conversation_duration_message: 'test-value',
              },
            },
            metadata: { created_at_unix_secs: 1, updated_at_unix_secs: 1 },
            platform_settings: {
              evaluation: {},
              widget: {
                bg_color: 'test-value',
                text_color: 'test-value',
                btn_color: 'test-value',
                btn_text_color: 'test-value',
                border_color: 'test-value',
                focus_color: 'test-value',
                border_radius: 1,
                btn_radius: 1,
                action_text: 'test-value',
                start_call_text: 'test-value',
                end_call_text: 'test-value',
                expand_text: 'test-value',
                listening_text: 'test-value',
                speaking_text: 'test-value',
                shareable_page_text: 'test-value',
                shareable_page_show_terms: true,
                terms_text: 'test-value',
                terms_html: 'test-value',
                terms_key: 'test-value',
                show_avatar_when_collapsed: true,
                disable_banner: true,
                override_link: 'test-value',
                markdown_link_include_www: true,
                markdown_link_allow_http: true,
                mic_muting_enabled: true,
                transcript_enabled: true,
                text_input_enabled: true,
                conversation_mode_toggle_enabled: true,
                default_expanded: true,
                always_expanded: true,
                dismissible: true,
                show_agent_status: true,
                show_conversation_id: true,
                strip_audio_tags: true,
                show_resize_button: true,
                end_confirmation_enabled: true,
                mobile_fullscreen: true,
                transcript_speech_sync_enabled: true,
                language_selector: true,
                supports_text_only: true,
                custom_avatar_path: 'test-value',
              },
              data_collection: {
                key: {
                  type: 'boolean',
                  description: 'test-value',
                  enum: ['test-value'],
                  is_system_provided: true,
                  dynamic_variable: 'test-value',
                  allowed_values_dynamic_variable: 'test-value',
                  is_omitted: true,
                  name: 'test-value',
                },
              },
              data_collection_scopes: { key: 'conversation' },
              analysis_items: {},
              overrides: {
                custom_llm_extra_body: true,
                enable_conversation_initiation_client_data_from_webhook: true,
                enable_starting_workflow_node_id_from_client: true,
                enable_procedure_ids_from_client: true,
              },
              workspace_overrides: {},
              testing: {},
              archived: true,
              guardrails: {},
              summary_language: 'test-value',
              auto_translate_transcript_to_app_language: true,
              auth: {
                enable_auth: true,
                require_origin_header: true,
                shareable_token: 'test-value',
              },
              call_limits: { agent_concurrency_limit: 1, daily_limit: 1, bursting_enabled: true },
              queueing_config: { enabled: true, wait_timeout_seconds: 1800 },
              privacy: {
                record_voice: true,
                retention_days: 1,
                delete_transcript_and_pii: true,
                delete_audio: true,
                apply_to_existing_conversations: true,
                zero_retention_mode: true,
              },
              trust_context: 'unknown',
              analysis_llm: 'gpt-4o-mini',
              topic_discovery: {},
              sentiment_analysis: {},
              alerting: { auto_resolve_after_inactive_minutes: 1, environments: ['test-value'] },
              safety: {
                is_blocked_ivc: true,
                is_blocked_non_ivc: true,
                ignore_safety_evaluation: true,
              },
            },
            phone_numbers: [
              {
                phone_number: 'test-value',
                label: 'test-value',
                supports_inbound: true,
                supports_outbound: true,
                phone_number_id: 'test-value',
                provider: 'twilio',
              },
            ],
            whatsapp_accounts: [
              {
                business_account_id: 'test-value',
                phone_number_id: 'test-value',
                business_account_name: 'test-value',
                phone_number_name: 'test-value',
                phone_number: 'test-value',
                account_type: 'cloud_api',
                assigned_agent_id: 'test-value',
                enable_messaging: true,
                enable_audio_message_response: true,
                enable_typing_indicator: true,
                assigned_agent_name: 'test-value',
                is_token_expired: true,
              },
            ],
            workflow: {
              edges: {
                key: {
                  source: 'test-value',
                  target: 'test-value',
                  forward_condition: { label: 'test-value', type: 'unconditional' },
                  backward_condition: { label: 'test-value', type: 'unconditional' },
                  reroutes: [{ x: 1, y: 1 }],
                },
              },
              nodes: {
                key: {
                  type: 'start',
                  label: 'test-value',
                  position: { x: 1, y: 1 },
                  edge_order: ['test-value'],
                },
              },
              prevent_subagent_loops: true,
            },
            access_info: {
              is_creator: true,
              creator_name: 'test-value',
              creator_email: 'test-value',
              role: 'admin',
              anonymous_access_level_override: 'admin',
              access_source: 'creator',
            },
            tags: ['test-value'],
            version_id: 'test-value',
            branch_id: 'test-value',
            main_branch_id: 'test-value',
            procedures: {
              key: {
                procedure_id: 'test-value',
                version_id: 'test-value',
                name: 'test-value',
                type: 'free_form',
                trigger: 'test-value',
                referenced_tool_ids: ['test-value'],
                referenced_kb_ids: ['test-value'],
                referenced_procedure_ids: ['test-value'],
                referenced_dynamic_variables: ['test-value'],
                written_dynamic_variables: ['test-value'],
                folder_parent_id: 'test-value',
                visibility: { expression: { type: 'string_literal', value: 'test-value' } },
              },
            },
            default_hold_audio_url: 'test-value',
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new AgentsClient({ baseUrl } as BaseClientOptions);
    const result = await service.update('test-value', {
      ...{
        conversationConfig: {
          asr: { keywords: ['test-value'] },
          turn: {
            turnTimeout: 1,
            initialWaitTime: 1,
            silenceEndCallTimeout: 1,
            speculativeTurn: true,
            retranscribeOnTurnTimeout: true,
            interruptionIgnoreTerms: ['test-value'],
            interruptionIgnoreTermLanguages: ['test-value'],
            mergeWithDefaultIgnoreTerms: true,
            transcribeOnDisabledInterruptions: true,
            noisyEnvironmentDetection: true,
            noisyEnvironmentMessage: 'test-value',
          },
          tts: {
            voiceId: 'test-value',
            expressiveMode: true,
            stability: 0,
            speed: 0.7,
            similarityBoost: 0,
            cloneStrength: 0,
            gainDb: -12,
            enablePhonemeTags: true,
          },
          conversation: {
            textOnly: true,
            maxDurationSeconds: 1,
            maxDurationWarningSeconds: 1,
            monitoringEnabled: true,
            sourceAttribution: true,
          },
          languagePresets: { key: { overrides: {} } },
          vad: {},
          agent: {
            firstMessage: 'test-value',
            language: 'test-value',
            hinglishMode: true,
            dynamicVariables: {},
            disableFirstMessageInterruptions: true,
            maxConversationDurationMessage: 'test-value',
          },
        },
        platformSettings: {
          evaluation: {},
          widget: {
            bgColor: 'test-value',
            textColor: 'test-value',
            btnColor: 'test-value',
            btnTextColor: 'test-value',
            borderColor: 'test-value',
            focusColor: 'test-value',
            borderRadius: 1,
            btnRadius: 1,
            actionText: 'test-value',
            startCallText: 'test-value',
            endCallText: 'test-value',
            expandText: 'test-value',
            listeningText: 'test-value',
            speakingText: 'test-value',
            shareablePageText: 'test-value',
            shareablePageShowTerms: true,
            termsText: 'test-value',
            termsHtml: 'test-value',
            termsKey: 'test-value',
            showAvatarWhenCollapsed: true,
            disableBanner: true,
            overrideLink: 'test-value',
            markdownLinkIncludeWww: true,
            markdownLinkAllowHttp: true,
            micMutingEnabled: true,
            transcriptEnabled: true,
            textInputEnabled: true,
            conversationModeToggleEnabled: true,
            defaultExpanded: true,
            alwaysExpanded: true,
            dismissible: true,
            showAgentStatus: true,
            showConversationId: true,
            stripAudioTags: true,
            showResizeButton: true,
            endConfirmationEnabled: true,
            mobileFullscreen: true,
            transcriptSpeechSyncEnabled: true,
            languageSelector: true,
            supportsTextOnly: true,
            customAvatarPath: 'test-value',
          },
          dataCollection: {
            key: {
              type: 'boolean',
              description: 'test-value',
              enum: ['test-value'],
              isSystemProvided: true,
              dynamicVariable: 'test-value',
              allowedValuesDynamicVariable: 'test-value',
              isOmitted: true,
              name: 'test-value',
            },
          },
          dataCollectionScopes: { key: 'conversation' },
          analysisItems: {},
          overrides: {
            customLlmExtraBody: true,
            enableConversationInitiationClientDataFromWebhook: true,
            enableStartingWorkflowNodeIdFromClient: true,
            enableProcedureIdsFromClient: true,
          },
          workspaceOverrides: {},
          testing: {},
          archived: true,
          guardrails: {},
          summaryLanguage: 'test-value',
          autoTranslateTranscriptToAppLanguage: true,
          auth: { enableAuth: true, requireOriginHeader: true, shareableToken: 'test-value' },
          callLimits: { agentConcurrencyLimit: 1, dailyLimit: 1, burstingEnabled: true },
          queueingConfig: { enabled: true, waitTimeoutSeconds: 1800 },
          privacy: {
            recordVoice: true,
            retentionDays: 1,
            deleteTranscriptAndPii: true,
            deleteAudio: true,
            applyToExistingConversations: true,
            zeroRetentionMode: true,
          },
          trustContext: 'unknown',
          analysisLlm: 'gpt-4o-mini',
          topicDiscovery: {},
          sentimentAnalysis: {},
          alerting: { autoResolveAfterInactiveMinutes: 1, environments: ['test-value'] },
        },
        workflow: {
          edges: { key: { source: 'test-value', target: 'test-value' } },
          nodes: { key: { label: 'test-value', edgeOrder: ['test-value'], type: 'start' } },
          preventSubagentLoops: true,
        },
        name: 'test-value',
        tags: ['test-value'],
        versionDescription: 'test-value',
        procedures: { key: { procedureId: 'test-value', versionId: 'test-value' } },
      },
      enableVersioningIfNotEnabled: true,
      branchId: 'test-value',
      includeProcedureGeneratedWorkflowElements: true,
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('PATCH');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(parsedUrl.searchParams.get('enable_versioning_if_not_enabled')).toBe('true');
    expect(parsedUrl.searchParams.get('branch_id')).toBe('test-value');
    expect(parsedUrl.searchParams.get('include_procedure_generated_workflow_elements')).toBe(
      'true',
    );
    expect(JSON.parse(init.body as string)).toEqual({
      conversation_config: {
        asr: { keywords: ['test-value'] },
        turn: {
          turn_timeout: 1,
          initial_wait_time: 1,
          silence_end_call_timeout: 1,
          speculative_turn: true,
          retranscribe_on_turn_timeout: true,
          interruption_ignore_terms: ['test-value'],
          interruption_ignore_term_languages: ['test-value'],
          merge_with_default_ignore_terms: true,
          transcribe_on_disabled_interruptions: true,
          noisy_environment_detection: true,
          noisy_environment_message: 'test-value',
        },
        tts: {
          voice_id: 'test-value',
          expressive_mode: true,
          stability: 0,
          speed: 0.7,
          similarity_boost: 0,
          clone_strength: 0,
          gain_db: -12,
          enable_phoneme_tags: true,
        },
        conversation: {
          text_only: true,
          max_duration_seconds: 1,
          max_duration_warning_seconds: 1,
          monitoring_enabled: true,
          source_attribution: true,
        },
        language_presets: { key: { overrides: {} } },
        vad: {},
        agent: {
          first_message: 'test-value',
          language: 'test-value',
          hinglish_mode: true,
          dynamic_variables: {},
          disable_first_message_interruptions: true,
          max_conversation_duration_message: 'test-value',
        },
      },
      platform_settings: {
        evaluation: {},
        widget: {
          bg_color: 'test-value',
          text_color: 'test-value',
          btn_color: 'test-value',
          btn_text_color: 'test-value',
          border_color: 'test-value',
          focus_color: 'test-value',
          border_radius: 1,
          btn_radius: 1,
          action_text: 'test-value',
          start_call_text: 'test-value',
          end_call_text: 'test-value',
          expand_text: 'test-value',
          listening_text: 'test-value',
          speaking_text: 'test-value',
          shareable_page_text: 'test-value',
          shareable_page_show_terms: true,
          terms_text: 'test-value',
          terms_html: 'test-value',
          terms_key: 'test-value',
          show_avatar_when_collapsed: true,
          disable_banner: true,
          override_link: 'test-value',
          markdown_link_include_www: true,
          markdown_link_allow_http: true,
          mic_muting_enabled: true,
          transcript_enabled: true,
          text_input_enabled: true,
          conversation_mode_toggle_enabled: true,
          default_expanded: true,
          always_expanded: true,
          dismissible: true,
          show_agent_status: true,
          show_conversation_id: true,
          strip_audio_tags: true,
          show_resize_button: true,
          end_confirmation_enabled: true,
          mobile_fullscreen: true,
          transcript_speech_sync_enabled: true,
          language_selector: true,
          supports_text_only: true,
          custom_avatar_path: 'test-value',
        },
        data_collection: {
          key: {
            type: 'boolean',
            description: 'test-value',
            enum: ['test-value'],
            is_system_provided: true,
            dynamic_variable: 'test-value',
            allowed_values_dynamic_variable: 'test-value',
            is_omitted: true,
            name: 'test-value',
          },
        },
        data_collection_scopes: { key: 'conversation' },
        analysis_items: {},
        overrides: {
          custom_llm_extra_body: true,
          enable_conversation_initiation_client_data_from_webhook: true,
          enable_starting_workflow_node_id_from_client: true,
          enable_procedure_ids_from_client: true,
        },
        workspace_overrides: {},
        testing: {},
        archived: true,
        guardrails: {},
        summary_language: 'test-value',
        auto_translate_transcript_to_app_language: true,
        auth: { enable_auth: true, require_origin_header: true, shareable_token: 'test-value' },
        call_limits: { agent_concurrency_limit: 1, daily_limit: 1, bursting_enabled: true },
        queueing_config: { enabled: true, wait_timeout_seconds: 1800 },
        privacy: {
          record_voice: true,
          retention_days: 1,
          delete_transcript_and_pii: true,
          delete_audio: true,
          apply_to_existing_conversations: true,
          zero_retention_mode: true,
        },
        trust_context: 'unknown',
        analysis_llm: 'gpt-4o-mini',
        topic_discovery: {},
        sentiment_analysis: {},
        alerting: { auto_resolve_after_inactive_minutes: 1, environments: ['test-value'] },
      },
      workflow: {
        edges: { key: { source: 'test-value', target: 'test-value' } },
        nodes: { key: { label: 'test-value', edge_order: ['test-value'], type: 'start' } },
        prevent_subagent_loops: true,
      },
      name: 'test-value',
      tags: ['test-value'],
      version_description: 'test-value',
      procedures: { key: { procedure_id: 'test-value', version_id: 'test-value' } },
    });
    expect(result).toEqual({
      agentId: 'test-value',
      name: 'test-value',
      conversationConfig: {
        asr: { keywords: ['test-value'] },
        turn: {
          turnTimeout: 1,
          initialWaitTime: 1,
          silenceEndCallTimeout: 1,
          speculativeTurn: true,
          retranscribeOnTurnTimeout: true,
          interruptionIgnoreTerms: ['test-value'],
          interruptionIgnoreTermLanguages: ['test-value'],
          mergeWithDefaultIgnoreTerms: true,
          transcribeOnDisabledInterruptions: true,
          noisyEnvironmentDetection: true,
          noisyEnvironmentMessage: 'test-value',
        },
        tts: {
          voiceId: 'test-value',
          expressiveMode: true,
          stability: 0,
          speed: 0.7,
          similarityBoost: 0,
          cloneStrength: 0,
          gainDb: -12,
          enablePhonemeTags: true,
        },
        conversation: {
          textOnly: true,
          maxDurationSeconds: 1,
          maxDurationWarningSeconds: 1,
          monitoringEnabled: true,
          sourceAttribution: true,
        },
        languagePresets: { key: { overrides: {} } },
        vad: {},
        agent: {
          firstMessage: 'test-value',
          language: 'test-value',
          hinglishMode: true,
          dynamicVariables: {},
          disableFirstMessageInterruptions: true,
          maxConversationDurationMessage: 'test-value',
        },
      },
      metadata: { createdAtUnixSecs: 1, updatedAtUnixSecs: 1 },
      platformSettings: {
        evaluation: {},
        widget: {
          bgColor: 'test-value',
          textColor: 'test-value',
          btnColor: 'test-value',
          btnTextColor: 'test-value',
          borderColor: 'test-value',
          focusColor: 'test-value',
          borderRadius: 1,
          btnRadius: 1,
          actionText: 'test-value',
          startCallText: 'test-value',
          endCallText: 'test-value',
          expandText: 'test-value',
          listeningText: 'test-value',
          speakingText: 'test-value',
          shareablePageText: 'test-value',
          shareablePageShowTerms: true,
          termsText: 'test-value',
          termsHtml: 'test-value',
          termsKey: 'test-value',
          showAvatarWhenCollapsed: true,
          disableBanner: true,
          overrideLink: 'test-value',
          markdownLinkIncludeWww: true,
          markdownLinkAllowHttp: true,
          micMutingEnabled: true,
          transcriptEnabled: true,
          textInputEnabled: true,
          conversationModeToggleEnabled: true,
          defaultExpanded: true,
          alwaysExpanded: true,
          dismissible: true,
          showAgentStatus: true,
          showConversationId: true,
          stripAudioTags: true,
          showResizeButton: true,
          endConfirmationEnabled: true,
          mobileFullscreen: true,
          transcriptSpeechSyncEnabled: true,
          languageSelector: true,
          supportsTextOnly: true,
          customAvatarPath: 'test-value',
        },
        dataCollection: {
          key: {
            type: 'boolean',
            description: 'test-value',
            enum: ['test-value'],
            isSystemProvided: true,
            dynamicVariable: 'test-value',
            allowedValuesDynamicVariable: 'test-value',
            isOmitted: true,
            name: 'test-value',
          },
        },
        dataCollectionScopes: { key: 'conversation' },
        analysisItems: {},
        overrides: {
          customLlmExtraBody: true,
          enableConversationInitiationClientDataFromWebhook: true,
          enableStartingWorkflowNodeIdFromClient: true,
          enableProcedureIdsFromClient: true,
        },
        workspaceOverrides: {},
        testing: {},
        archived: true,
        guardrails: {},
        summaryLanguage: 'test-value',
        autoTranslateTranscriptToAppLanguage: true,
        auth: { enableAuth: true, requireOriginHeader: true, shareableToken: 'test-value' },
        callLimits: { agentConcurrencyLimit: 1, dailyLimit: 1, burstingEnabled: true },
        queueingConfig: { enabled: true, waitTimeoutSeconds: 1800 },
        privacy: {
          recordVoice: true,
          retentionDays: 1,
          deleteTranscriptAndPii: true,
          deleteAudio: true,
          applyToExistingConversations: true,
          zeroRetentionMode: true,
        },
        trustContext: 'unknown',
        analysisLlm: 'gpt-4o-mini',
        topicDiscovery: {},
        sentimentAnalysis: {},
        alerting: { autoResolveAfterInactiveMinutes: 1, environments: ['test-value'] },
        safety: { isBlockedIvc: true, isBlockedNonIvc: true, ignoreSafetyEvaluation: true },
      },
      phoneNumbers: [
        {
          phoneNumber: 'test-value',
          label: 'test-value',
          supportsInbound: true,
          supportsOutbound: true,
          phoneNumberId: 'test-value',
          provider: 'twilio',
        },
      ],
      whatsappAccounts: [
        {
          businessAccountId: 'test-value',
          phoneNumberId: 'test-value',
          businessAccountName: 'test-value',
          phoneNumberName: 'test-value',
          phoneNumber: 'test-value',
          accountType: 'cloud_api',
          assignedAgentId: 'test-value',
          enableMessaging: true,
          enableAudioMessageResponse: true,
          enableTypingIndicator: true,
          assignedAgentName: 'test-value',
          isTokenExpired: true,
        },
      ],
      workflow: {
        edges: {
          key: {
            source: 'test-value',
            target: 'test-value',
            forwardCondition: { label: 'test-value', type: 'unconditional' },
            backwardCondition: { label: 'test-value', type: 'unconditional' },
            reroutes: [{ x: 1, y: 1 }],
          },
        },
        nodes: {
          key: {
            type: 'start',
            label: 'test-value',
            position: { x: 1, y: 1 },
            edgeOrder: ['test-value'],
          },
        },
        preventSubagentLoops: true,
      },
      accessInfo: {
        isCreator: true,
        creatorName: 'test-value',
        creatorEmail: 'test-value',
        role: 'admin',
        anonymousAccessLevelOverride: 'admin',
        accessSource: 'creator',
      },
      tags: ['test-value'],
      versionId: 'test-value',
      branchId: 'test-value',
      mainBranchId: 'test-value',
      procedures: {
        key: {
          procedureId: 'test-value',
          versionId: 'test-value',
          name: 'test-value',
          type: 'free_form',
          trigger: 'test-value',
          referencedToolIds: ['test-value'],
          referencedKbIds: ['test-value'],
          referencedProcedureIds: ['test-value'],
          referencedDynamicVariables: ['test-value'],
          writtenDynamicVariables: ['test-value'],
          folderParentId: 'test-value',
          visibility: { expression: { type: 'string_literal', value: 'test-value' } },
        },
      },
      defaultHoldAudioUrl: 'test-value',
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

    const service = new AgentsClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.update('test-value', {
        ...{
          conversationConfig: {
            asr: { keywords: ['test-value'] },
            turn: {
              turnTimeout: 1,
              initialWaitTime: 1,
              silenceEndCallTimeout: 1,
              speculativeTurn: true,
              retranscribeOnTurnTimeout: true,
              interruptionIgnoreTerms: ['test-value'],
              interruptionIgnoreTermLanguages: ['test-value'],
              mergeWithDefaultIgnoreTerms: true,
              transcribeOnDisabledInterruptions: true,
              noisyEnvironmentDetection: true,
              noisyEnvironmentMessage: 'test-value',
            },
            tts: {
              voiceId: 'test-value',
              expressiveMode: true,
              stability: 0,
              speed: 0.7,
              similarityBoost: 0,
              cloneStrength: 0,
              gainDb: -12,
              enablePhonemeTags: true,
            },
            conversation: {
              textOnly: true,
              maxDurationSeconds: 1,
              maxDurationWarningSeconds: 1,
              monitoringEnabled: true,
              sourceAttribution: true,
            },
            languagePresets: { key: { overrides: {} } },
            vad: {},
            agent: {
              firstMessage: 'test-value',
              language: 'test-value',
              hinglishMode: true,
              dynamicVariables: {},
              disableFirstMessageInterruptions: true,
              maxConversationDurationMessage: 'test-value',
            },
          },
          platformSettings: {
            evaluation: {},
            widget: {
              bgColor: 'test-value',
              textColor: 'test-value',
              btnColor: 'test-value',
              btnTextColor: 'test-value',
              borderColor: 'test-value',
              focusColor: 'test-value',
              borderRadius: 1,
              btnRadius: 1,
              actionText: 'test-value',
              startCallText: 'test-value',
              endCallText: 'test-value',
              expandText: 'test-value',
              listeningText: 'test-value',
              speakingText: 'test-value',
              shareablePageText: 'test-value',
              shareablePageShowTerms: true,
              termsText: 'test-value',
              termsHtml: 'test-value',
              termsKey: 'test-value',
              showAvatarWhenCollapsed: true,
              disableBanner: true,
              overrideLink: 'test-value',
              markdownLinkIncludeWww: true,
              markdownLinkAllowHttp: true,
              micMutingEnabled: true,
              transcriptEnabled: true,
              textInputEnabled: true,
              conversationModeToggleEnabled: true,
              defaultExpanded: true,
              alwaysExpanded: true,
              dismissible: true,
              showAgentStatus: true,
              showConversationId: true,
              stripAudioTags: true,
              showResizeButton: true,
              endConfirmationEnabled: true,
              mobileFullscreen: true,
              transcriptSpeechSyncEnabled: true,
              languageSelector: true,
              supportsTextOnly: true,
              customAvatarPath: 'test-value',
            },
            dataCollection: {
              key: {
                type: 'boolean',
                description: 'test-value',
                enum: ['test-value'],
                isSystemProvided: true,
                dynamicVariable: 'test-value',
                allowedValuesDynamicVariable: 'test-value',
                isOmitted: true,
                name: 'test-value',
              },
            },
            dataCollectionScopes: { key: 'conversation' },
            analysisItems: {},
            overrides: {
              customLlmExtraBody: true,
              enableConversationInitiationClientDataFromWebhook: true,
              enableStartingWorkflowNodeIdFromClient: true,
              enableProcedureIdsFromClient: true,
            },
            workspaceOverrides: {},
            testing: {},
            archived: true,
            guardrails: {},
            summaryLanguage: 'test-value',
            autoTranslateTranscriptToAppLanguage: true,
            auth: { enableAuth: true, requireOriginHeader: true, shareableToken: 'test-value' },
            callLimits: { agentConcurrencyLimit: 1, dailyLimit: 1, burstingEnabled: true },
            queueingConfig: { enabled: true, waitTimeoutSeconds: 1800 },
            privacy: {
              recordVoice: true,
              retentionDays: 1,
              deleteTranscriptAndPii: true,
              deleteAudio: true,
              applyToExistingConversations: true,
              zeroRetentionMode: true,
            },
            trustContext: 'unknown',
            analysisLlm: 'gpt-4o-mini',
            topicDiscovery: {},
            sentimentAnalysis: {},
            alerting: { autoResolveAfterInactiveMinutes: 1, environments: ['test-value'] },
          },
          workflow: {
            edges: { key: { source: 'test-value', target: 'test-value' } },
            nodes: { key: { label: 'test-value', edgeOrder: ['test-value'], type: 'start' } },
            preventSubagentLoops: true,
          },
          name: 'test-value',
          tags: ['test-value'],
          versionDescription: 'test-value',
          procedures: { key: { procedureId: 'test-value', versionId: 'test-value' } },
        },
        enableVersioningIfNotEnabled: true,
        branchId: 'test-value',
        includeProcedureGeneratedWorkflowElements: true,
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.update('test-value', {
        ...{
          conversationConfig: {
            asr: { keywords: ['test-value'] },
            turn: {
              turnTimeout: 1,
              initialWaitTime: 1,
              silenceEndCallTimeout: 1,
              speculativeTurn: true,
              retranscribeOnTurnTimeout: true,
              interruptionIgnoreTerms: ['test-value'],
              interruptionIgnoreTermLanguages: ['test-value'],
              mergeWithDefaultIgnoreTerms: true,
              transcribeOnDisabledInterruptions: true,
              noisyEnvironmentDetection: true,
              noisyEnvironmentMessage: 'test-value',
            },
            tts: {
              voiceId: 'test-value',
              expressiveMode: true,
              stability: 0,
              speed: 0.7,
              similarityBoost: 0,
              cloneStrength: 0,
              gainDb: -12,
              enablePhonemeTags: true,
            },
            conversation: {
              textOnly: true,
              maxDurationSeconds: 1,
              maxDurationWarningSeconds: 1,
              monitoringEnabled: true,
              sourceAttribution: true,
            },
            languagePresets: { key: { overrides: {} } },
            vad: {},
            agent: {
              firstMessage: 'test-value',
              language: 'test-value',
              hinglishMode: true,
              dynamicVariables: {},
              disableFirstMessageInterruptions: true,
              maxConversationDurationMessage: 'test-value',
            },
          },
          platformSettings: {
            evaluation: {},
            widget: {
              bgColor: 'test-value',
              textColor: 'test-value',
              btnColor: 'test-value',
              btnTextColor: 'test-value',
              borderColor: 'test-value',
              focusColor: 'test-value',
              borderRadius: 1,
              btnRadius: 1,
              actionText: 'test-value',
              startCallText: 'test-value',
              endCallText: 'test-value',
              expandText: 'test-value',
              listeningText: 'test-value',
              speakingText: 'test-value',
              shareablePageText: 'test-value',
              shareablePageShowTerms: true,
              termsText: 'test-value',
              termsHtml: 'test-value',
              termsKey: 'test-value',
              showAvatarWhenCollapsed: true,
              disableBanner: true,
              overrideLink: 'test-value',
              markdownLinkIncludeWww: true,
              markdownLinkAllowHttp: true,
              micMutingEnabled: true,
              transcriptEnabled: true,
              textInputEnabled: true,
              conversationModeToggleEnabled: true,
              defaultExpanded: true,
              alwaysExpanded: true,
              dismissible: true,
              showAgentStatus: true,
              showConversationId: true,
              stripAudioTags: true,
              showResizeButton: true,
              endConfirmationEnabled: true,
              mobileFullscreen: true,
              transcriptSpeechSyncEnabled: true,
              languageSelector: true,
              supportsTextOnly: true,
              customAvatarPath: 'test-value',
            },
            dataCollection: {
              key: {
                type: 'boolean',
                description: 'test-value',
                enum: ['test-value'],
                isSystemProvided: true,
                dynamicVariable: 'test-value',
                allowedValuesDynamicVariable: 'test-value',
                isOmitted: true,
                name: 'test-value',
              },
            },
            dataCollectionScopes: { key: 'conversation' },
            analysisItems: {},
            overrides: {
              customLlmExtraBody: true,
              enableConversationInitiationClientDataFromWebhook: true,
              enableStartingWorkflowNodeIdFromClient: true,
              enableProcedureIdsFromClient: true,
            },
            workspaceOverrides: {},
            testing: {},
            archived: true,
            guardrails: {},
            summaryLanguage: 'test-value',
            autoTranslateTranscriptToAppLanguage: true,
            auth: { enableAuth: true, requireOriginHeader: true, shareableToken: 'test-value' },
            callLimits: { agentConcurrencyLimit: 1, dailyLimit: 1, burstingEnabled: true },
            queueingConfig: { enabled: true, waitTimeoutSeconds: 1800 },
            privacy: {
              recordVoice: true,
              retentionDays: 1,
              deleteTranscriptAndPii: true,
              deleteAudio: true,
              applyToExistingConversations: true,
              zeroRetentionMode: true,
            },
            trustContext: 'unknown',
            analysisLlm: 'gpt-4o-mini',
            topicDiscovery: {},
            sentimentAnalysis: {},
            alerting: { autoResolveAfterInactiveMinutes: 1, environments: ['test-value'] },
          },
          workflow: {
            edges: { key: { source: 'test-value', target: 'test-value' } },
            nodes: { key: { label: 'test-value', edgeOrder: ['test-value'], type: 'start' } },
            preventSubagentLoops: true,
          },
          name: 'test-value',
          tags: ['test-value'],
          versionDescription: 'test-value',
          procedures: { key: { procedureId: 'test-value', versionId: 'test-value' } },
        },
        enableVersioningIfNotEnabled: true,
        branchId: 'test-value',
        includeProcedureGeneratedWorkflowElements: true,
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
        return new Response(null, { status: 200 });
      }),
    );

    const service = new AgentsClient({ baseUrl } as BaseClientOptions);
    await service.delete('test-value', { force: true });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('DELETE');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(parsedUrl.searchParams.get('force')).toBe('true');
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

    const service = new AgentsClient({ baseUrl } as BaseClientOptions);

    await expect(service.delete('test-value', { force: true })).rejects.toBeInstanceOf(
      UnprocessableEntityError,
    );
    await expect(service.delete('test-value', { force: true })).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('list sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            agents: [
              {
                agent_id: 'test-value',
                name: 'test-value',
                voice_id: 'test-value',
                tags: ['test-value'],
                created_at_unix_secs: 1,
                updated_at_unix_secs: 1,
                access_info: {
                  is_creator: true,
                  creator_name: 'test-value',
                  creator_email: 'test-value',
                  role: 'admin',
                },
                last_call_time_unix_secs: 1,
                archived: true,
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

    const service = new AgentsClient({ baseUrl } as BaseClientOptions);
    const result = await service.list({
      pageSize: 1,
      search: 'test-value',
      archived: true,
      showOnlyOwnedAgents: true,
      createdByUserId: 'test-value',
      tags: [],
      sortDirection: 'asc',
      sortBy: 'name',
      cursor: 'test-value',
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.searchParams.get('page_size')).toBe('1');
    expect(parsedUrl.searchParams.get('search')).toBe('test-value');
    expect(parsedUrl.searchParams.get('archived')).toBe('true');
    expect(parsedUrl.searchParams.get('show_only_owned_agents')).toBe('true');
    expect(parsedUrl.searchParams.get('created_by_user_id')).toBe('test-value');
    // 'tags' is array-typed; the empty-array sample serializes to no query key.
    expect(parsedUrl.searchParams.has('tags')).toBe(false);
    expect(parsedUrl.searchParams.get('sort_direction')).toBe('asc');
    expect(parsedUrl.searchParams.get('sort_by')).toBe('name');
    expect(parsedUrl.searchParams.get('cursor')).toBe('test-value');
    expect(result).toEqual({
      agents: [
        {
          agentId: 'test-value',
          name: 'test-value',
          voiceId: 'test-value',
          tags: ['test-value'],
          createdAtUnixSecs: 1,
          updatedAtUnixSecs: 1,
          accessInfo: {
            isCreator: true,
            creatorName: 'test-value',
            creatorEmail: 'test-value',
            role: 'admin',
          },
          lastCallTimeUnixSecs: 1,
          archived: true,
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

    const service = new AgentsClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.list({
        pageSize: 1,
        search: 'test-value',
        archived: true,
        showOnlyOwnedAgents: true,
        createdByUserId: 'test-value',
        tags: [],
        sortDirection: 'asc',
        sortBy: 'name',
        cursor: 'test-value',
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.list({
        pageSize: 1,
        search: 'test-value',
        archived: true,
        showOnlyOwnedAgents: true,
        createdByUserId: 'test-value',
        tags: [],
        sortDirection: 'asc',
        sortBy: 'name',
        cursor: 'test-value',
      }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('duplicate sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(JSON.stringify({ agent_id: 'test-value' }), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new AgentsClient({ baseUrl } as BaseClientOptions);
    const result = await service.duplicate('test-value', { name: 'test-value' });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(JSON.parse(init.body as string)).toEqual({ name: 'test-value' });
    expect(result).toEqual({ agentId: 'test-value' });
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

    const service = new AgentsClient({ baseUrl } as BaseClientOptions);

    await expect(service.duplicate('test-value', { name: 'test-value' })).rejects.toBeInstanceOf(
      UnprocessableEntityError,
    );
    await expect(service.duplicate('test-value', { name: 'test-value' })).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('runTests sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            id: 'test-value',
            name: 'test-value',
            agent_id: 'test-value',
            branch_id: 'test-value',
            version_id: 'test-value',
            ran_against_draft: true,
            created_at: 1,
            folder_id: 'test-value',
            repeat_count: 1,
            cancelled: true,
            bucketing_status: 'pending',
            result_groups: [
              {
                test_id: 'test-value',
                test_name: 'test-value',
                workflow_node_id: 'test-value',
                buckets: [
                  {
                    test_run_ids: ['test-value'],
                    title: 'test-value',
                    reason: 'test-value',
                    status: 'pending',
                  },
                ],
              },
            ],
            test_runs: [
              {
                test_run_id: 'test-value',
                test_info: {
                  dynamic_variables: { key: {} },
                  environment: 'test-value',
                  success_condition: 'test-value',
                  type: 'llm',
                },
                test_invocation_id: 'test-value',
                agent_id: 'test-value',
                branch_id: 'test-value',
                version_id: 'test-value',
                ran_against_draft: true,
                workflow_node_id: 'test-value',
                status: 'pending',
                agent_responses: [
                  {
                    role: 'user',
                    message: 'test-value',
                    llm_override: 'test-value',
                    producing_llm: 'test-value',
                    time_in_call_secs: 1,
                    interrupted: true,
                    ignored_as_backchannel: true,
                    original_message: 'test-value',
                    source_event_id: 1,
                    used_static_kb_document_ids: ['test-value'],
                    user_identifier: 'test-value',
                    id: 'test-value',
                    created_at_unix_ms: 1,
                  },
                ],
                triggered_guardrails: [{ guardrail_type: 'custom', guardrail_name: 'test-value' }],
                test_id: 'test-value',
                test_name: 'test-value',
                condition_result: { result: 'success' },
                last_updated_at_unix: 1,
                metadata: {
                  workspace_id: 'test-value',
                  test_name: 'test-value',
                  ran_by_user_email: 'test-value',
                },
                root_folder_id: 'test-value',
                root_folder_name: 'test-value',
                environment: 'test-value',
                credits_used: 1,
                charging: {
                  dev_discount: true,
                  is_burst: true,
                  tier: 'test-value',
                  llm_price: 1,
                  llm_charge: 1,
                  call_charge: 1,
                  platform_charge: 1,
                  platform_price: 1,
                  free_minutes_consumed: 1,
                  free_llm_dollars_consumed: 1,
                  voice_surcharge_charge: 1,
                },
              },
            ],
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new AgentsClient({ baseUrl } as BaseClientOptions);
    const result = await service.runTests('test-value', {
      name: 'test-value',
      tests: [
        {
          testId: 'test-value',
          workflowNodeId: 'test-value',
          rootFolderId: 'test-value',
          rootFolderName: 'test-value',
        },
      ],
      agentConfigOverride: {
        conversationConfig: {},
        platformSettings: {
          archived: true,
          summaryLanguage: 'test-value',
          autoTranslateTranscriptToAppLanguage: true,
        },
        workflow: { preventSubagentLoops: true },
      },
      branchId: 'test-value',
      repeatCount: 1,
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(JSON.parse(init.body as string)).toEqual({
      name: 'test-value',
      tests: [
        {
          test_id: 'test-value',
          workflow_node_id: 'test-value',
          root_folder_id: 'test-value',
          root_folder_name: 'test-value',
        },
      ],
      agent_config_override: {
        conversation_config: {},
        platform_settings: {
          archived: true,
          summary_language: 'test-value',
          auto_translate_transcript_to_app_language: true,
        },
        workflow: { prevent_subagent_loops: true },
      },
      branch_id: 'test-value',
      repeat_count: 1,
    });
    expect(result).toEqual({
      id: 'test-value',
      name: 'test-value',
      agentId: 'test-value',
      branchId: 'test-value',
      versionId: 'test-value',
      ranAgainstDraft: true,
      createdAt: 1,
      folderId: 'test-value',
      repeatCount: 1,
      cancelled: true,
      bucketingStatus: 'pending',
      resultGroups: [
        {
          testId: 'test-value',
          testName: 'test-value',
          workflowNodeId: 'test-value',
          buckets: [
            {
              testRunIds: ['test-value'],
              title: 'test-value',
              reason: 'test-value',
              status: 'pending',
            },
          ],
        },
      ],
      testRuns: [
        {
          testRunId: 'test-value',
          testInfo: {
            dynamicVariables: { key: {} },
            environment: 'test-value',
            successCondition: 'test-value',
            type: 'llm',
          },
          testInvocationId: 'test-value',
          agentId: 'test-value',
          branchId: 'test-value',
          versionId: 'test-value',
          ranAgainstDraft: true,
          workflowNodeId: 'test-value',
          status: 'pending',
          agentResponses: [
            {
              role: 'user',
              message: 'test-value',
              llmOverride: 'test-value',
              producingLlm: 'test-value',
              timeInCallSecs: 1,
              interrupted: true,
              ignoredAsBackchannel: true,
              originalMessage: 'test-value',
              sourceEventId: 1,
              usedStaticKbDocumentIds: ['test-value'],
              userIdentifier: 'test-value',
              id: 'test-value',
              createdAtUnixMs: 1,
            },
          ],
          triggeredGuardrails: [{ guardrailType: 'custom', guardrailName: 'test-value' }],
          testId: 'test-value',
          testName: 'test-value',
          conditionResult: { result: 'success' },
          lastUpdatedAtUnix: 1,
          metadata: {
            workspaceId: 'test-value',
            testName: 'test-value',
            ranByUserEmail: 'test-value',
          },
          rootFolderId: 'test-value',
          rootFolderName: 'test-value',
          environment: 'test-value',
          creditsUsed: 1,
          charging: {
            devDiscount: true,
            isBurst: true,
            tier: 'test-value',
            llmPrice: 1,
            llmCharge: 1,
            callCharge: 1,
            platformCharge: 1,
            platformPrice: 1,
            freeMinutesConsumed: 1,
            freeLlmDollarsConsumed: 1,
            voiceSurchargeCharge: 1,
          },
        },
      ],
    });
  });

  it('runTests decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new AgentsClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.runTests('test-value', {
        name: 'test-value',
        tests: [
          {
            testId: 'test-value',
            workflowNodeId: 'test-value',
            rootFolderId: 'test-value',
            rootFolderName: 'test-value',
          },
        ],
        agentConfigOverride: {
          conversationConfig: {},
          platformSettings: {
            archived: true,
            summaryLanguage: 'test-value',
            autoTranslateTranscriptToAppLanguage: true,
          },
          workflow: { preventSubagentLoops: true },
        },
        branchId: 'test-value',
        repeatCount: 1,
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.runTests('test-value', {
        name: 'test-value',
        tests: [
          {
            testId: 'test-value',
            workflowNodeId: 'test-value',
            rootFolderId: 'test-value',
            rootFolderName: 'test-value',
          },
        ],
        agentConfigOverride: {
          conversationConfig: {},
          platformSettings: {
            archived: true,
            summaryLanguage: 'test-value',
            autoTranslateTranscriptToAppLanguage: true,
          },
          workflow: { preventSubagentLoops: true },
        },
        branchId: 'test-value',
        repeatCount: 1,
      }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('ragIndexOverview sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            total_used_bytes: 1,
            total_max_bytes: 1,
            models: [{ model: 'e5_mistral_7b_instruct', used_bytes: 1 }],
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new AgentsClient({ baseUrl } as BaseClientOptions);
    const result = await service.ragIndexOverview();

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(result).toEqual({
      totalUsedBytes: 1,
      totalMaxBytes: 1,
      models: [{ model: 'e5_mistral_7b_instruct', usedBytes: 1 }],
    });
  });

  it('ragIndexOverview decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new AgentsClient({ baseUrl } as BaseClientOptions);

    await expect(service.ragIndexOverview()).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(service.ragIndexOverview()).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('getDocumentRagIndexes sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            indexes: [
              {
                id: 'test-value',
                model: 'e5_mistral_7b_instruct',
                status: 'new',
                progress_percentage: 1,
                document_model_index_usage: { used_bytes: 1 },
              },
            ],
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new AgentsClient({ baseUrl } as BaseClientOptions);
    const result = await service.getDocumentRagIndexes('test-value');

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(result).toEqual({
      indexes: [
        {
          id: 'test-value',
          model: 'e5_mistral_7b_instruct',
          status: 'new',
          progressPercentage: 1,
          documentModelIndexUsage: { usedBytes: 1 },
        },
      ],
    });
  });

  it('getDocumentRagIndexes decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new AgentsClient({ baseUrl } as BaseClientOptions);

    await expect(service.getDocumentRagIndexes('test-value')).rejects.toBeInstanceOf(
      UnprocessableEntityError,
    );
    await expect(service.getDocumentRagIndexes('test-value')).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('deleteDocumentRagIndex sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            id: 'test-value',
            model: 'e5_mistral_7b_instruct',
            status: 'new',
            progress_percentage: 1,
            document_model_index_usage: { used_bytes: 1 },
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new AgentsClient({ baseUrl } as BaseClientOptions);
    const result = await service.deleteDocumentRagIndex('test-value', 'test-value');

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('DELETE');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(result).toEqual({
      id: 'test-value',
      model: 'e5_mistral_7b_instruct',
      status: 'new',
      progressPercentage: 1,
      documentModelIndexUsage: { usedBytes: 1 },
    });
  });

  it('deleteDocumentRagIndex decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new AgentsClient({ baseUrl } as BaseClientOptions);

    await expect(service.deleteDocumentRagIndex('test-value', 'test-value')).rejects.toBeInstanceOf(
      UnprocessableEntityError,
    );
    await expect(service.deleteDocumentRagIndex('test-value', 'test-value')).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });
});
