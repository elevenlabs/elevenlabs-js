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
import { AnalysisClient } from '../../../../../../../../../../src/api/resources/agents/resources/conversations/resources/analysis/client/Client';
import type { BaseClientOptions } from '../../../../../../../../../../src/http/types';
import { UnprocessableEntityError } from '../../../../../../../../../../src/api/errors/UnprocessableEntityError';

const baseUrl = 'https://wire-test.example.com';

describe('AnalysisClient (wire)', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('run sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            agent_id: 'test-value',
            agent_name: 'test-value',
            conversation_product: 'test-value',
            status: 'initiated',
            user_id: 'test-value',
            branch_id: 'test-value',
            version_id: 'test-value',
            metadata: {
              start_time_unix_secs: 1,
              accepted_time_unix_secs: 1,
              call_duration_secs: 1,
              queue_wait_secs: 1,
              cost: 1,
              deletion_settings: {
                deletion_time_unix_secs: 1,
                deleted_logs_at_time_unix_secs: 1,
                deleted_audio_at_time_unix_secs: 1,
                deleted_transcript_at_time_unix_secs: 1,
                delete_transcript_and_pii: true,
                delete_audio: true,
              },
              feedback: { likes: 1, dislikes: 1, rating: 1, comment: 'test-value' },
              authorization_method: 'invalid',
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
              phone_call: {
                direction: 'inbound',
                phone_number_id: 'test-value',
                agent_number: 'test-value',
                external_number: 'test-value',
                type: 'twilio',
                stream_sid: 'test-value',
                call_sid: 'test-value',
              },
              batch_call: { batch_call_id: 'test-value', batch_call_recipient_id: 'test-value' },
              campaign: {
                campaign_id: 'test-value',
                campaign_lead_id: 'test-value',
                cold_attempt: 1,
              },
              termination_reason: 'test-value',
              error: { code: 1, reason: 'test-value' },
              warnings: ['test-value'],
              main_language: 'test-value',
              rag_usage: { usage_count: 1, embedding_model: 'test-value' },
              text_only: true,
              features_usage: { pii_zrm_workspace: true, pii_zrm_agent: true, is_livekit: true },
              eleven_assistant: { is_eleven_assistant: true },
              initiator_id: 'test-value',
              conversation_initiation_source: 'unknown',
              conversation_initiation_source_version: 'test-value',
              timezone: 'test-value',
              async_metadata: {
                delivery_status: 'pending',
                delivery_timestamp: 1,
                delivery_error: 'test-value',
                external_system: 'test-value',
                external_id: 'test-value',
                external_link: 'test-value',
                retry_count: 1,
                last_retry_timestamp: 1,
                last_processed_external_message_id: 'test-value',
                integration_trigger_id: 'test-value',
              },
              whatsapp: {
                whatsapp_phone_number_id: 'test-value',
                whatsapp_user_id: 'test-value',
                awaiting_first_user_message: true,
              },
              sms: {
                direction: 'inbound',
                phone_number_id: 'test-value',
                sms_user_phone_number: 'test-value',
                agent_phone_number: 'test-value',
              },
              agent_created_from: 'cli',
              agent_last_updated_from: 'cli',
              voice_rewards: [{ voice_id: 'test-value', reward_usd_cents: 1 }],
              post_call_webhooks: {
                key: {
                  status: 'delivered',
                  reason: 'not_configured',
                  http_status_code: 1,
                  webhook_id: 'test-value',
                  attempts: 1,
                  updated_at_unix_secs: 1,
                },
              },
              cost_fiat: 1,
            },
            analysis: {
              evaluation_criteria_results: {
                key: {
                  criteria_id: 'test-value',
                  name: 'test-value',
                  result: 'success',
                  rationale: 'test-value',
                  score: 1,
                  max_score: 1,
                },
              },
              data_collection_results: {
                key: {
                  data_collection_id: 'test-value',
                  name: 'test-value',
                  value: {},
                  rationale: 'test-value',
                },
              },
              evaluation_criteria_results_list: [
                {
                  criteria_id: 'test-value',
                  name: 'test-value',
                  result: 'success',
                  rationale: 'test-value',
                  score: 1,
                  max_score: 1,
                },
              ],
              data_collection_results_list: [
                {
                  data_collection_id: 'test-value',
                  name: 'test-value',
                  value: {},
                  rationale: 'test-value',
                },
              ],
              call_successful: 'success',
              call_success_score: 1,
              transcript_summary: 'test-value',
              call_summary_title: 'test-value',
              scoped: [
                {
                  scope: 'conversation',
                  source_agent_id: 'test-value',
                  source_branch_id: 'test-value',
                  successful: 'success',
                  success_score: 1,
                },
              ],
            },
            user_message_count: 1,
            agent_message_count: 1,
            visited_agents: [{ agent_id: 'test-value', branch_id: 'test-value' }],
            conversation_initiation_client_data: {
              conversation_config_override: {},
              custom_llm_extra_body: { key: {} },
              user_id: 'test-value',
              source_info: { version: 'test-value' },
              branch_id: 'test-value',
              environment: 'test-value',
              starting_workflow_node_id: 'test-value',
              procedure_ids: ['test-value'],
              start_procedure_ids: ['test-value'],
              dynamic_variables: { key: {} },
            },
            environment: 'test-value',
            conversation_id: 'test-value',
            has_audio: true,
            has_user_audio: true,
            has_response_audio: true,
            has_auxiliary_audio: true,
            transcript: [
              {
                role: 'user',
                agent_metadata: {
                  agent_id: 'test-value',
                  branch_id: 'test-value',
                  workflow_node_id: 'test-value',
                  version_id: 'test-value',
                },
                message: 'test-value',
                multivoice_message: {
                  parts: [{ text: 'test-value', voice_label: 'test-value', time_in_call_secs: 1 }],
                },
                tool_calls: [
                  {
                    request_id: 'test-value',
                    tool_name: 'test-value',
                    tool_id: 'test-value',
                    params_as_json: 'test-value',
                    tool_has_been_called: true,
                  },
                ],
                tool_results: [
                  {
                    request_id: 'test-value',
                    tool_name: 'test-value',
                    tool_id: 'test-value',
                    result_value: 'test-value',
                    is_error: true,
                    is_blocked: true,
                    tool_has_been_called: true,
                    tool_latency_secs: 1,
                    error_type: 'test-value',
                    raw_error_message: 'test-value',
                  },
                ],
                feedback: { score: 'like', time_in_call_secs: 1 },
                llm_override: 'test-value',
                producing_llm: 'test-value',
                time_in_call_secs: 1,
                conversation_turn_metrics: {
                  convai_asr_provider: 'test-value',
                  convai_tts_model: 'test-value',
                  convai_tts_cascade: 'test-value',
                  voice_id: 'test-value',
                  language: 'test-value',
                },
                rag_retrieval_info: {
                  chunks: [
                    { document_id: 'test-value', chunk_id: 'test-value', vector_distance: 1 },
                  ],
                  embedding_model: 'e5_mistral_7b_instruct',
                  retrieval_query: 'test-value',
                  rag_latency_secs: 1,
                  used_chunk_ids: ['test-value'],
                },
                llm_usage: {},
                interrupted: true,
                ignored_as_backchannel: true,
                platform_event: 'user_turn_timeout',
                original_message: 'test-value',
                reasoning: [{ summary: 'test-value', provider_redact: true }],
                source_medium: 'audio',
                source_event_id: 1,
                used_static_kb_document_ids: ['test-value'],
                user_identifier: 'test-value',
                id: 'test-value',
                created_at_unix_ms: 1,
                triggered_guardrails: [{ guardrail_type: 'custom', guardrail_name: 'test-value' }],
                file_input: {
                  file_id: 'test-value',
                  original_filename: 'test-value',
                  mime_type: 'test-value',
                  file_url: 'test-value',
                },
                file_inputs: [
                  {
                    file_id: 'test-value',
                    original_filename: 'test-value',
                    mime_type: 'test-value',
                    file_url: 'test-value',
                  },
                ],
                contextual_update_info: { context_id: 'test-value', is_superseded: true },
                reasoned: true,
              },
            ],
            tag_ids: ['test-value'],
            otlp_traces: { key: {} },
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new AnalysisClient({ baseUrl } as BaseClientOptions);
    const result = await service.run('test-value');

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(result).toEqual({
      agentId: 'test-value',
      agentName: 'test-value',
      conversationProduct: 'test-value',
      status: 'initiated',
      userId: 'test-value',
      branchId: 'test-value',
      versionId: 'test-value',
      metadata: {
        startTimeUnixSecs: 1,
        acceptedTimeUnixSecs: 1,
        callDurationSecs: 1,
        queueWaitSecs: 1,
        cost: 1,
        deletionSettings: {
          deletionTimeUnixSecs: 1,
          deletedLogsAtTimeUnixSecs: 1,
          deletedAudioAtTimeUnixSecs: 1,
          deletedTranscriptAtTimeUnixSecs: 1,
          deleteTranscriptAndPii: true,
          deleteAudio: true,
        },
        feedback: { likes: 1, dislikes: 1, rating: 1, comment: 'test-value' },
        authorizationMethod: 'invalid',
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
        phoneCall: {
          direction: 'inbound',
          phoneNumberId: 'test-value',
          agentNumber: 'test-value',
          externalNumber: 'test-value',
          type: 'twilio',
          streamSid: 'test-value',
          callSid: 'test-value',
        },
        batchCall: { batchCallId: 'test-value', batchCallRecipientId: 'test-value' },
        campaign: { campaignId: 'test-value', campaignLeadId: 'test-value', coldAttempt: 1 },
        terminationReason: 'test-value',
        error: { code: 1, reason: 'test-value' },
        warnings: ['test-value'],
        mainLanguage: 'test-value',
        ragUsage: { usageCount: 1, embeddingModel: 'test-value' },
        textOnly: true,
        featuresUsage: { piiZrmWorkspace: true, piiZrmAgent: true, isLivekit: true },
        elevenAssistant: { isElevenAssistant: true },
        initiatorId: 'test-value',
        conversationInitiationSource: 'unknown',
        conversationInitiationSourceVersion: 'test-value',
        timezone: 'test-value',
        asyncMetadata: {
          deliveryStatus: 'pending',
          deliveryTimestamp: 1,
          deliveryError: 'test-value',
          externalSystem: 'test-value',
          externalId: 'test-value',
          externalLink: 'test-value',
          retryCount: 1,
          lastRetryTimestamp: 1,
          lastProcessedExternalMessageId: 'test-value',
          integrationTriggerId: 'test-value',
        },
        whatsapp: {
          whatsappPhoneNumberId: 'test-value',
          whatsappUserId: 'test-value',
          awaitingFirstUserMessage: true,
        },
        sms: {
          direction: 'inbound',
          phoneNumberId: 'test-value',
          smsUserPhoneNumber: 'test-value',
          agentPhoneNumber: 'test-value',
        },
        agentCreatedFrom: 'cli',
        agentLastUpdatedFrom: 'cli',
        voiceRewards: [{ voiceId: 'test-value', rewardUsdCents: 1 }],
        postCallWebhooks: {
          key: {
            status: 'delivered',
            reason: 'not_configured',
            httpStatusCode: 1,
            webhookId: 'test-value',
            attempts: 1,
            updatedAtUnixSecs: 1,
          },
        },
        costFiat: 1,
      },
      analysis: {
        evaluationCriteriaResults: {
          key: {
            criteriaId: 'test-value',
            name: 'test-value',
            result: 'success',
            rationale: 'test-value',
            score: 1,
            maxScore: 1,
          },
        },
        dataCollectionResults: {
          key: {
            dataCollectionId: 'test-value',
            name: 'test-value',
            value: {},
            rationale: 'test-value',
          },
        },
        evaluationCriteriaResultsList: [
          {
            criteriaId: 'test-value',
            name: 'test-value',
            result: 'success',
            rationale: 'test-value',
            score: 1,
            maxScore: 1,
          },
        ],
        dataCollectionResultsList: [
          {
            dataCollectionId: 'test-value',
            name: 'test-value',
            value: {},
            rationale: 'test-value',
          },
        ],
        callSuccessful: 'success',
        callSuccessScore: 1,
        transcriptSummary: 'test-value',
        callSummaryTitle: 'test-value',
        scoped: [
          {
            scope: 'conversation',
            sourceAgentId: 'test-value',
            sourceBranchId: 'test-value',
            successful: 'success',
            successScore: 1,
          },
        ],
      },
      userMessageCount: 1,
      agentMessageCount: 1,
      visitedAgents: [{ agentId: 'test-value', branchId: 'test-value' }],
      conversationInitiationClientData: {
        conversationConfigOverride: {},
        customLlmExtraBody: { key: {} },
        userId: 'test-value',
        sourceInfo: { version: 'test-value' },
        branchId: 'test-value',
        environment: 'test-value',
        startingWorkflowNodeId: 'test-value',
        procedureIds: ['test-value'],
        startProcedureIds: ['test-value'],
        dynamicVariables: { key: {} },
      },
      environment: 'test-value',
      conversationId: 'test-value',
      hasAudio: true,
      hasUserAudio: true,
      hasResponseAudio: true,
      hasAuxiliaryAudio: true,
      transcript: [
        {
          role: 'user',
          agentMetadata: {
            agentId: 'test-value',
            branchId: 'test-value',
            workflowNodeId: 'test-value',
            versionId: 'test-value',
          },
          message: 'test-value',
          multivoiceMessage: {
            parts: [{ text: 'test-value', voiceLabel: 'test-value', timeInCallSecs: 1 }],
          },
          toolCalls: [
            {
              requestId: 'test-value',
              toolName: 'test-value',
              toolId: 'test-value',
              paramsAsJson: 'test-value',
              toolHasBeenCalled: true,
            },
          ],
          toolResults: [
            {
              requestId: 'test-value',
              toolName: 'test-value',
              toolId: 'test-value',
              resultValue: 'test-value',
              isError: true,
              isBlocked: true,
              toolHasBeenCalled: true,
              toolLatencySecs: 1,
              errorType: 'test-value',
              rawErrorMessage: 'test-value',
            },
          ],
          feedback: { score: 'like', timeInCallSecs: 1 },
          llmOverride: 'test-value',
          producingLlm: 'test-value',
          timeInCallSecs: 1,
          conversationTurnMetrics: {
            convaiAsrProvider: 'test-value',
            convaiTtsModel: 'test-value',
            convaiTtsCascade: 'test-value',
            voiceId: 'test-value',
            language: 'test-value',
          },
          ragRetrievalInfo: {
            chunks: [{ documentId: 'test-value', chunkId: 'test-value', vectorDistance: 1 }],
            embeddingModel: 'e5_mistral_7b_instruct',
            retrievalQuery: 'test-value',
            ragLatencySecs: 1,
            usedChunkIds: ['test-value'],
          },
          llmUsage: {},
          interrupted: true,
          ignoredAsBackchannel: true,
          platformEvent: 'user_turn_timeout',
          originalMessage: 'test-value',
          reasoning: [{ summary: 'test-value', providerRedact: true }],
          sourceMedium: 'audio',
          sourceEventId: 1,
          usedStaticKbDocumentIds: ['test-value'],
          userIdentifier: 'test-value',
          id: 'test-value',
          createdAtUnixMs: 1,
          triggeredGuardrails: [{ guardrailType: 'custom', guardrailName: 'test-value' }],
          fileInput: {
            fileId: 'test-value',
            originalFilename: 'test-value',
            mimeType: 'test-value',
            fileUrl: 'test-value',
          },
          fileInputs: [
            {
              fileId: 'test-value',
              originalFilename: 'test-value',
              mimeType: 'test-value',
              fileUrl: 'test-value',
            },
          ],
          contextualUpdateInfo: { contextId: 'test-value', isSuperseded: true },
          reasoned: true,
        },
      ],
      tagIds: ['test-value'],
      otlpTraces: { key: {} },
    });
  });

  it('run decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new AnalysisClient({ baseUrl } as BaseClientOptions);

    await expect(service.run('test-value')).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(service.run('test-value')).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('runEvaluation sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            agent_id: 'test-value',
            agent_name: 'test-value',
            conversation_product: 'test-value',
            status: 'initiated',
            user_id: 'test-value',
            branch_id: 'test-value',
            version_id: 'test-value',
            metadata: {
              start_time_unix_secs: 1,
              accepted_time_unix_secs: 1,
              call_duration_secs: 1,
              queue_wait_secs: 1,
              cost: 1,
              deletion_settings: {
                deletion_time_unix_secs: 1,
                deleted_logs_at_time_unix_secs: 1,
                deleted_audio_at_time_unix_secs: 1,
                deleted_transcript_at_time_unix_secs: 1,
                delete_transcript_and_pii: true,
                delete_audio: true,
              },
              feedback: { likes: 1, dislikes: 1, rating: 1, comment: 'test-value' },
              authorization_method: 'invalid',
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
              phone_call: {
                direction: 'inbound',
                phone_number_id: 'test-value',
                agent_number: 'test-value',
                external_number: 'test-value',
                type: 'twilio',
                stream_sid: 'test-value',
                call_sid: 'test-value',
              },
              batch_call: { batch_call_id: 'test-value', batch_call_recipient_id: 'test-value' },
              campaign: {
                campaign_id: 'test-value',
                campaign_lead_id: 'test-value',
                cold_attempt: 1,
              },
              termination_reason: 'test-value',
              error: { code: 1, reason: 'test-value' },
              warnings: ['test-value'],
              main_language: 'test-value',
              rag_usage: { usage_count: 1, embedding_model: 'test-value' },
              text_only: true,
              features_usage: { pii_zrm_workspace: true, pii_zrm_agent: true, is_livekit: true },
              eleven_assistant: { is_eleven_assistant: true },
              initiator_id: 'test-value',
              conversation_initiation_source: 'unknown',
              conversation_initiation_source_version: 'test-value',
              timezone: 'test-value',
              async_metadata: {
                delivery_status: 'pending',
                delivery_timestamp: 1,
                delivery_error: 'test-value',
                external_system: 'test-value',
                external_id: 'test-value',
                external_link: 'test-value',
                retry_count: 1,
                last_retry_timestamp: 1,
                last_processed_external_message_id: 'test-value',
                integration_trigger_id: 'test-value',
              },
              whatsapp: {
                whatsapp_phone_number_id: 'test-value',
                whatsapp_user_id: 'test-value',
                awaiting_first_user_message: true,
              },
              sms: {
                direction: 'inbound',
                phone_number_id: 'test-value',
                sms_user_phone_number: 'test-value',
                agent_phone_number: 'test-value',
              },
              agent_created_from: 'cli',
              agent_last_updated_from: 'cli',
              voice_rewards: [{ voice_id: 'test-value', reward_usd_cents: 1 }],
              post_call_webhooks: {
                key: {
                  status: 'delivered',
                  reason: 'not_configured',
                  http_status_code: 1,
                  webhook_id: 'test-value',
                  attempts: 1,
                  updated_at_unix_secs: 1,
                },
              },
              cost_fiat: 1,
            },
            analysis: {
              evaluation_criteria_results: {
                key: {
                  criteria_id: 'test-value',
                  name: 'test-value',
                  result: 'success',
                  rationale: 'test-value',
                  score: 1,
                  max_score: 1,
                },
              },
              data_collection_results: {
                key: {
                  data_collection_id: 'test-value',
                  name: 'test-value',
                  value: {},
                  rationale: 'test-value',
                },
              },
              evaluation_criteria_results_list: [
                {
                  criteria_id: 'test-value',
                  name: 'test-value',
                  result: 'success',
                  rationale: 'test-value',
                  score: 1,
                  max_score: 1,
                },
              ],
              data_collection_results_list: [
                {
                  data_collection_id: 'test-value',
                  name: 'test-value',
                  value: {},
                  rationale: 'test-value',
                },
              ],
              call_successful: 'success',
              call_success_score: 1,
              transcript_summary: 'test-value',
              call_summary_title: 'test-value',
              scoped: [
                {
                  scope: 'conversation',
                  source_agent_id: 'test-value',
                  source_branch_id: 'test-value',
                  successful: 'success',
                  success_score: 1,
                },
              ],
            },
            user_message_count: 1,
            agent_message_count: 1,
            visited_agents: [{ agent_id: 'test-value', branch_id: 'test-value' }],
            conversation_initiation_client_data: {
              conversation_config_override: {},
              custom_llm_extra_body: { key: {} },
              user_id: 'test-value',
              source_info: { version: 'test-value' },
              branch_id: 'test-value',
              environment: 'test-value',
              starting_workflow_node_id: 'test-value',
              procedure_ids: ['test-value'],
              start_procedure_ids: ['test-value'],
              dynamic_variables: { key: {} },
            },
            environment: 'test-value',
            conversation_id: 'test-value',
            has_audio: true,
            has_user_audio: true,
            has_response_audio: true,
            has_auxiliary_audio: true,
            transcript: [
              {
                role: 'user',
                agent_metadata: {
                  agent_id: 'test-value',
                  branch_id: 'test-value',
                  workflow_node_id: 'test-value',
                  version_id: 'test-value',
                },
                message: 'test-value',
                multivoice_message: {
                  parts: [{ text: 'test-value', voice_label: 'test-value', time_in_call_secs: 1 }],
                },
                tool_calls: [
                  {
                    request_id: 'test-value',
                    tool_name: 'test-value',
                    tool_id: 'test-value',
                    params_as_json: 'test-value',
                    tool_has_been_called: true,
                  },
                ],
                tool_results: [
                  {
                    request_id: 'test-value',
                    tool_name: 'test-value',
                    tool_id: 'test-value',
                    result_value: 'test-value',
                    is_error: true,
                    is_blocked: true,
                    tool_has_been_called: true,
                    tool_latency_secs: 1,
                    error_type: 'test-value',
                    raw_error_message: 'test-value',
                  },
                ],
                feedback: { score: 'like', time_in_call_secs: 1 },
                llm_override: 'test-value',
                producing_llm: 'test-value',
                time_in_call_secs: 1,
                conversation_turn_metrics: {
                  convai_asr_provider: 'test-value',
                  convai_tts_model: 'test-value',
                  convai_tts_cascade: 'test-value',
                  voice_id: 'test-value',
                  language: 'test-value',
                },
                rag_retrieval_info: {
                  chunks: [
                    { document_id: 'test-value', chunk_id: 'test-value', vector_distance: 1 },
                  ],
                  embedding_model: 'e5_mistral_7b_instruct',
                  retrieval_query: 'test-value',
                  rag_latency_secs: 1,
                  used_chunk_ids: ['test-value'],
                },
                llm_usage: {},
                interrupted: true,
                ignored_as_backchannel: true,
                platform_event: 'user_turn_timeout',
                original_message: 'test-value',
                reasoning: [{ summary: 'test-value', provider_redact: true }],
                source_medium: 'audio',
                source_event_id: 1,
                used_static_kb_document_ids: ['test-value'],
                user_identifier: 'test-value',
                id: 'test-value',
                created_at_unix_ms: 1,
                triggered_guardrails: [{ guardrail_type: 'custom', guardrail_name: 'test-value' }],
                file_input: {
                  file_id: 'test-value',
                  original_filename: 'test-value',
                  mime_type: 'test-value',
                  file_url: 'test-value',
                },
                file_inputs: [
                  {
                    file_id: 'test-value',
                    original_filename: 'test-value',
                    mime_type: 'test-value',
                    file_url: 'test-value',
                  },
                ],
                contextual_update_info: { context_id: 'test-value', is_superseded: true },
                reasoned: true,
              },
            ],
            tag_ids: ['test-value'],
            otlp_traces: { key: {} },
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new AnalysisClient({ baseUrl } as BaseClientOptions);
    const result = await service.runEvaluation('test-value', {
      evaluationId: 'test-value',
      scope: 'conversation',
      evaluatedAgentId: 'test-value',
      evaluatedBranchId: 'test-value',
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(JSON.parse(init.body as string)).toEqual({
      evaluation_id: 'test-value',
      scope: 'conversation',
      evaluated_agent_id: 'test-value',
      evaluated_branch_id: 'test-value',
    });
    expect(result).toEqual({
      agentId: 'test-value',
      agentName: 'test-value',
      conversationProduct: 'test-value',
      status: 'initiated',
      userId: 'test-value',
      branchId: 'test-value',
      versionId: 'test-value',
      metadata: {
        startTimeUnixSecs: 1,
        acceptedTimeUnixSecs: 1,
        callDurationSecs: 1,
        queueWaitSecs: 1,
        cost: 1,
        deletionSettings: {
          deletionTimeUnixSecs: 1,
          deletedLogsAtTimeUnixSecs: 1,
          deletedAudioAtTimeUnixSecs: 1,
          deletedTranscriptAtTimeUnixSecs: 1,
          deleteTranscriptAndPii: true,
          deleteAudio: true,
        },
        feedback: { likes: 1, dislikes: 1, rating: 1, comment: 'test-value' },
        authorizationMethod: 'invalid',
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
        phoneCall: {
          direction: 'inbound',
          phoneNumberId: 'test-value',
          agentNumber: 'test-value',
          externalNumber: 'test-value',
          type: 'twilio',
          streamSid: 'test-value',
          callSid: 'test-value',
        },
        batchCall: { batchCallId: 'test-value', batchCallRecipientId: 'test-value' },
        campaign: { campaignId: 'test-value', campaignLeadId: 'test-value', coldAttempt: 1 },
        terminationReason: 'test-value',
        error: { code: 1, reason: 'test-value' },
        warnings: ['test-value'],
        mainLanguage: 'test-value',
        ragUsage: { usageCount: 1, embeddingModel: 'test-value' },
        textOnly: true,
        featuresUsage: { piiZrmWorkspace: true, piiZrmAgent: true, isLivekit: true },
        elevenAssistant: { isElevenAssistant: true },
        initiatorId: 'test-value',
        conversationInitiationSource: 'unknown',
        conversationInitiationSourceVersion: 'test-value',
        timezone: 'test-value',
        asyncMetadata: {
          deliveryStatus: 'pending',
          deliveryTimestamp: 1,
          deliveryError: 'test-value',
          externalSystem: 'test-value',
          externalId: 'test-value',
          externalLink: 'test-value',
          retryCount: 1,
          lastRetryTimestamp: 1,
          lastProcessedExternalMessageId: 'test-value',
          integrationTriggerId: 'test-value',
        },
        whatsapp: {
          whatsappPhoneNumberId: 'test-value',
          whatsappUserId: 'test-value',
          awaitingFirstUserMessage: true,
        },
        sms: {
          direction: 'inbound',
          phoneNumberId: 'test-value',
          smsUserPhoneNumber: 'test-value',
          agentPhoneNumber: 'test-value',
        },
        agentCreatedFrom: 'cli',
        agentLastUpdatedFrom: 'cli',
        voiceRewards: [{ voiceId: 'test-value', rewardUsdCents: 1 }],
        postCallWebhooks: {
          key: {
            status: 'delivered',
            reason: 'not_configured',
            httpStatusCode: 1,
            webhookId: 'test-value',
            attempts: 1,
            updatedAtUnixSecs: 1,
          },
        },
        costFiat: 1,
      },
      analysis: {
        evaluationCriteriaResults: {
          key: {
            criteriaId: 'test-value',
            name: 'test-value',
            result: 'success',
            rationale: 'test-value',
            score: 1,
            maxScore: 1,
          },
        },
        dataCollectionResults: {
          key: {
            dataCollectionId: 'test-value',
            name: 'test-value',
            value: {},
            rationale: 'test-value',
          },
        },
        evaluationCriteriaResultsList: [
          {
            criteriaId: 'test-value',
            name: 'test-value',
            result: 'success',
            rationale: 'test-value',
            score: 1,
            maxScore: 1,
          },
        ],
        dataCollectionResultsList: [
          {
            dataCollectionId: 'test-value',
            name: 'test-value',
            value: {},
            rationale: 'test-value',
          },
        ],
        callSuccessful: 'success',
        callSuccessScore: 1,
        transcriptSummary: 'test-value',
        callSummaryTitle: 'test-value',
        scoped: [
          {
            scope: 'conversation',
            sourceAgentId: 'test-value',
            sourceBranchId: 'test-value',
            successful: 'success',
            successScore: 1,
          },
        ],
      },
      userMessageCount: 1,
      agentMessageCount: 1,
      visitedAgents: [{ agentId: 'test-value', branchId: 'test-value' }],
      conversationInitiationClientData: {
        conversationConfigOverride: {},
        customLlmExtraBody: { key: {} },
        userId: 'test-value',
        sourceInfo: { version: 'test-value' },
        branchId: 'test-value',
        environment: 'test-value',
        startingWorkflowNodeId: 'test-value',
        procedureIds: ['test-value'],
        startProcedureIds: ['test-value'],
        dynamicVariables: { key: {} },
      },
      environment: 'test-value',
      conversationId: 'test-value',
      hasAudio: true,
      hasUserAudio: true,
      hasResponseAudio: true,
      hasAuxiliaryAudio: true,
      transcript: [
        {
          role: 'user',
          agentMetadata: {
            agentId: 'test-value',
            branchId: 'test-value',
            workflowNodeId: 'test-value',
            versionId: 'test-value',
          },
          message: 'test-value',
          multivoiceMessage: {
            parts: [{ text: 'test-value', voiceLabel: 'test-value', timeInCallSecs: 1 }],
          },
          toolCalls: [
            {
              requestId: 'test-value',
              toolName: 'test-value',
              toolId: 'test-value',
              paramsAsJson: 'test-value',
              toolHasBeenCalled: true,
            },
          ],
          toolResults: [
            {
              requestId: 'test-value',
              toolName: 'test-value',
              toolId: 'test-value',
              resultValue: 'test-value',
              isError: true,
              isBlocked: true,
              toolHasBeenCalled: true,
              toolLatencySecs: 1,
              errorType: 'test-value',
              rawErrorMessage: 'test-value',
            },
          ],
          feedback: { score: 'like', timeInCallSecs: 1 },
          llmOverride: 'test-value',
          producingLlm: 'test-value',
          timeInCallSecs: 1,
          conversationTurnMetrics: {
            convaiAsrProvider: 'test-value',
            convaiTtsModel: 'test-value',
            convaiTtsCascade: 'test-value',
            voiceId: 'test-value',
            language: 'test-value',
          },
          ragRetrievalInfo: {
            chunks: [{ documentId: 'test-value', chunkId: 'test-value', vectorDistance: 1 }],
            embeddingModel: 'e5_mistral_7b_instruct',
            retrievalQuery: 'test-value',
            ragLatencySecs: 1,
            usedChunkIds: ['test-value'],
          },
          llmUsage: {},
          interrupted: true,
          ignoredAsBackchannel: true,
          platformEvent: 'user_turn_timeout',
          originalMessage: 'test-value',
          reasoning: [{ summary: 'test-value', providerRedact: true }],
          sourceMedium: 'audio',
          sourceEventId: 1,
          usedStaticKbDocumentIds: ['test-value'],
          userIdentifier: 'test-value',
          id: 'test-value',
          createdAtUnixMs: 1,
          triggeredGuardrails: [{ guardrailType: 'custom', guardrailName: 'test-value' }],
          fileInput: {
            fileId: 'test-value',
            originalFilename: 'test-value',
            mimeType: 'test-value',
            fileUrl: 'test-value',
          },
          fileInputs: [
            {
              fileId: 'test-value',
              originalFilename: 'test-value',
              mimeType: 'test-value',
              fileUrl: 'test-value',
            },
          ],
          contextualUpdateInfo: { contextId: 'test-value', isSuperseded: true },
          reasoned: true,
        },
      ],
      tagIds: ['test-value'],
      otlpTraces: { key: {} },
    });
  });

  it('runEvaluation decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new AnalysisClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.runEvaluation('test-value', {
        evaluationId: 'test-value',
        scope: 'conversation',
        evaluatedAgentId: 'test-value',
        evaluatedBranchId: 'test-value',
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.runEvaluation('test-value', {
        evaluationId: 'test-value',
        scope: 'conversation',
        evaluatedAgentId: 'test-value',
        evaluatedBranchId: 'test-value',
      }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });
});
