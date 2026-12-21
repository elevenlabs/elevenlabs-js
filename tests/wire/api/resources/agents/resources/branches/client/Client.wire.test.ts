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
import { BranchesClient } from '../../../../../../../../src/api/resources/agents/resources/branches/client/Client';
import type { BaseClientOptions } from '../../../../../../../../src/http/types';
import { UnprocessableEntityError } from '../../../../../../../../src/api/errors/UnprocessableEntityError';

const baseUrl = 'https://wire-test.example.com';

describe('BranchesClient (wire)', () => {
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
            meta: { total: 1, page: 1, page_size: 1 },
            results: [
              {
                id: 'test-value',
                name: 'test-value',
                agent_id: 'test-value',
                description: 'test-value',
                created_at: 1,
                last_committed_at: 1,
                is_archived: true,
                protection_status: 'writer_perms_required',
                auto_rebase: true,
                sync_status: { branch_id: 'test-value' },
                access_info: {
                  is_creator: true,
                  creator_name: 'test-value',
                  creator_email: 'test-value',
                  role: 'admin',
                },
                current_live_percentage: 1,
                parent_branch_id: 'test-value',
                base_branch_id: 'test-value',
                draft_exists: true,
                draft_created_at: 1,
                draft_is_behind_tip: true,
                calls_7d: 1,
                commits_ahead: 1,
                commits_behind: 1,
                merged_into_branch_id: 'test-value',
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

    const service = new BranchesClient({ baseUrl } as BaseClientOptions);
    const result = await service.list('test-value', {
      includeArchived: true,
      limit: 100,
      page: 1,
      includeCommitStatus: true,
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(parsedUrl.searchParams.get('include_archived')).toBe('true');
    expect(parsedUrl.searchParams.get('limit')).toBe('100');
    expect(parsedUrl.searchParams.get('page')).toBe('1');
    expect(parsedUrl.searchParams.get('include_commit_status')).toBe('true');
    expect(result).toEqual({
      meta: { total: 1, page: 1, pageSize: 1 },
      results: [
        {
          id: 'test-value',
          name: 'test-value',
          agentId: 'test-value',
          description: 'test-value',
          createdAt: 1,
          lastCommittedAt: 1,
          isArchived: true,
          protectionStatus: 'writer_perms_required',
          autoRebase: true,
          syncStatus: { branchId: 'test-value' },
          accessInfo: {
            isCreator: true,
            creatorName: 'test-value',
            creatorEmail: 'test-value',
            role: 'admin',
          },
          currentLivePercentage: 1,
          parentBranchId: 'test-value',
          baseBranchId: 'test-value',
          draftExists: true,
          draftCreatedAt: 1,
          draftIsBehindTip: true,
          calls7D: 1,
          commitsAhead: 1,
          commitsBehind: 1,
          mergedIntoBranchId: 'test-value',
        },
      ],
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

    const service = new BranchesClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.list('test-value', {
        includeArchived: true,
        limit: 100,
        page: 1,
        includeCommitStatus: true,
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.list('test-value', {
        includeArchived: true,
        limit: 100,
        page: 1,
        includeCommitStatus: true,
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
          JSON.stringify({ created_branch_id: 'test-value', created_version_id: 'test-value' }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new BranchesClient({ baseUrl } as BaseClientOptions);
    const result = await service.create('test-value', {
      parentVersionId: 'test-value',
      name: 'test-value',
      description: 'test-value',
      conversationConfig: { key: {} },
      platformSettings: { key: {} },
      workflow: {
        edges: { key: { source: 'test-value', target: 'test-value' } },
        nodes: { key: { label: 'test-value', edgeOrder: ['test-value'], type: 'start' } },
        preventSubagentLoops: true,
      },
      includeDraft: true,
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(JSON.parse(init.body as string)).toEqual({
      parent_version_id: 'test-value',
      name: 'test-value',
      description: 'test-value',
      conversation_config: { key: {} },
      platform_settings: { key: {} },
      workflow: {
        edges: { key: { source: 'test-value', target: 'test-value' } },
        nodes: { key: { label: 'test-value', edge_order: ['test-value'], type: 'start' } },
        prevent_subagent_loops: true,
      },
      include_draft: true,
    });
    expect(result).toEqual({ createdBranchId: 'test-value', createdVersionId: 'test-value' });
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

    const service = new BranchesClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.create('test-value', {
        parentVersionId: 'test-value',
        name: 'test-value',
        description: 'test-value',
        conversationConfig: { key: {} },
        platformSettings: { key: {} },
        workflow: {
          edges: { key: { source: 'test-value', target: 'test-value' } },
          nodes: { key: { label: 'test-value', edgeOrder: ['test-value'], type: 'start' } },
          preventSubagentLoops: true,
        },
        includeDraft: true,
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.create('test-value', {
        parentVersionId: 'test-value',
        name: 'test-value',
        description: 'test-value',
        conversationConfig: { key: {} },
        platformSettings: { key: {} },
        workflow: {
          edges: { key: { source: 'test-value', target: 'test-value' } },
          nodes: { key: { label: 'test-value', edgeOrder: ['test-value'], type: 'start' } },
          preventSubagentLoops: true,
        },
        includeDraft: true,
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
            id: 'test-value',
            name: 'test-value',
            agent_id: 'test-value',
            description: 'test-value',
            created_at: 1,
            last_committed_at: 1,
            is_archived: true,
            protection_status: 'writer_perms_required',
            auto_rebase: true,
            sync_status: {
              branch_id: 'test-value',
              last_attempt: { outcome: 'succeeded', attempted_at: 1 },
            },
            access_info: {
              is_creator: true,
              creator_name: 'test-value',
              creator_email: 'test-value',
              role: 'admin',
              anonymous_access_level_override: 'admin',
              access_source: 'creator',
            },
            current_live_percentage: 1,
            parent_branch: { id: 'test-value', name: 'test-value' },
            most_recent_versions: [
              {
                id: 'test-value',
                agent_id: 'test-value',
                branch_id: 'test-value',
                version_description: 'test-value',
                seq_no_in_branch: 1,
                time_committed_secs: 1,
                parents: {
                  in_branch_parent_id: 'test-value',
                  out_of_branch_parent_id: 'test-value',
                  merged_into_branch_id: 'test-value',
                  merged_from_branch_id: 'test-value',
                  merged_from_version_id: 'test-value',
                  rebased_from_version_id: 'test-value',
                },
                access_info: {
                  is_creator: true,
                  creator_name: 'test-value',
                  creator_email: 'test-value',
                  role: 'admin',
                },
                merged_authors: [
                  {
                    is_creator: true,
                    creator_name: 'test-value',
                    creator_email: 'test-value',
                    role: 'admin',
                  },
                ],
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

    const service = new BranchesClient({ baseUrl } as BaseClientOptions);
    const result = await service.get('test-value', 'test-value');

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(result).toEqual({
      id: 'test-value',
      name: 'test-value',
      agentId: 'test-value',
      description: 'test-value',
      createdAt: 1,
      lastCommittedAt: 1,
      isArchived: true,
      protectionStatus: 'writer_perms_required',
      autoRebase: true,
      syncStatus: { branchId: 'test-value', lastAttempt: { outcome: 'succeeded', attemptedAt: 1 } },
      accessInfo: {
        isCreator: true,
        creatorName: 'test-value',
        creatorEmail: 'test-value',
        role: 'admin',
        anonymousAccessLevelOverride: 'admin',
        accessSource: 'creator',
      },
      currentLivePercentage: 1,
      parentBranch: { id: 'test-value', name: 'test-value' },
      mostRecentVersions: [
        {
          id: 'test-value',
          agentId: 'test-value',
          branchId: 'test-value',
          versionDescription: 'test-value',
          seqNoInBranch: 1,
          timeCommittedSecs: 1,
          parents: {
            inBranchParentId: 'test-value',
            outOfBranchParentId: 'test-value',
            mergedIntoBranchId: 'test-value',
            mergedFromBranchId: 'test-value',
            mergedFromVersionId: 'test-value',
            rebasedFromVersionId: 'test-value',
          },
          accessInfo: {
            isCreator: true,
            creatorName: 'test-value',
            creatorEmail: 'test-value',
            role: 'admin',
          },
          mergedAuthors: [
            {
              isCreator: true,
              creatorName: 'test-value',
              creatorEmail: 'test-value',
              role: 'admin',
            },
          ],
        },
      ],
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

    const service = new BranchesClient({ baseUrl } as BaseClientOptions);

    await expect(service.get('test-value', 'test-value')).rejects.toBeInstanceOf(
      UnprocessableEntityError,
    );
    await expect(service.get('test-value', 'test-value')).rejects.toMatchObject({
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
            id: 'test-value',
            name: 'test-value',
            agent_id: 'test-value',
            description: 'test-value',
            created_at: 1,
            last_committed_at: 1,
            is_archived: true,
            protection_status: 'writer_perms_required',
            auto_rebase: true,
            sync_status: {
              branch_id: 'test-value',
              last_attempt: { outcome: 'succeeded', attempted_at: 1 },
            },
            access_info: {
              is_creator: true,
              creator_name: 'test-value',
              creator_email: 'test-value',
              role: 'admin',
              anonymous_access_level_override: 'admin',
              access_source: 'creator',
            },
            current_live_percentage: 1,
            parent_branch: { id: 'test-value', name: 'test-value' },
            most_recent_versions: [
              {
                id: 'test-value',
                agent_id: 'test-value',
                branch_id: 'test-value',
                version_description: 'test-value',
                seq_no_in_branch: 1,
                time_committed_secs: 1,
                parents: {
                  in_branch_parent_id: 'test-value',
                  out_of_branch_parent_id: 'test-value',
                  merged_into_branch_id: 'test-value',
                  merged_from_branch_id: 'test-value',
                  merged_from_version_id: 'test-value',
                  rebased_from_version_id: 'test-value',
                },
                access_info: {
                  is_creator: true,
                  creator_name: 'test-value',
                  creator_email: 'test-value',
                  role: 'admin',
                },
                merged_authors: [
                  {
                    is_creator: true,
                    creator_name: 'test-value',
                    creator_email: 'test-value',
                    role: 'admin',
                  },
                ],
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

    const service = new BranchesClient({ baseUrl } as BaseClientOptions);
    const result = await service.update('test-value', 'test-value', {
      name: 'test-value',
      description: 'test-value',
      isArchived: true,
      protectionStatus: 'writer_perms_required',
      autoRebase: true,
      syncBranchId: 'test-value',
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('PATCH');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(JSON.parse(init.body as string)).toEqual({
      name: 'test-value',
      description: 'test-value',
      is_archived: true,
      protection_status: 'writer_perms_required',
      auto_rebase: true,
      sync_branch_id: 'test-value',
    });
    expect(result).toEqual({
      id: 'test-value',
      name: 'test-value',
      agentId: 'test-value',
      description: 'test-value',
      createdAt: 1,
      lastCommittedAt: 1,
      isArchived: true,
      protectionStatus: 'writer_perms_required',
      autoRebase: true,
      syncStatus: { branchId: 'test-value', lastAttempt: { outcome: 'succeeded', attemptedAt: 1 } },
      accessInfo: {
        isCreator: true,
        creatorName: 'test-value',
        creatorEmail: 'test-value',
        role: 'admin',
        anonymousAccessLevelOverride: 'admin',
        accessSource: 'creator',
      },
      currentLivePercentage: 1,
      parentBranch: { id: 'test-value', name: 'test-value' },
      mostRecentVersions: [
        {
          id: 'test-value',
          agentId: 'test-value',
          branchId: 'test-value',
          versionDescription: 'test-value',
          seqNoInBranch: 1,
          timeCommittedSecs: 1,
          parents: {
            inBranchParentId: 'test-value',
            outOfBranchParentId: 'test-value',
            mergedIntoBranchId: 'test-value',
            mergedFromBranchId: 'test-value',
            mergedFromVersionId: 'test-value',
            rebasedFromVersionId: 'test-value',
          },
          accessInfo: {
            isCreator: true,
            creatorName: 'test-value',
            creatorEmail: 'test-value',
            role: 'admin',
          },
          mergedAuthors: [
            {
              isCreator: true,
              creatorName: 'test-value',
              creatorEmail: 'test-value',
              role: 'admin',
            },
          ],
        },
      ],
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

    const service = new BranchesClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.update('test-value', 'test-value', {
        name: 'test-value',
        description: 'test-value',
        isArchived: true,
        protectionStatus: 'writer_perms_required',
        autoRebase: true,
        syncBranchId: 'test-value',
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.update('test-value', 'test-value', {
        name: 'test-value',
        description: 'test-value',
        isArchived: true,
        protectionStatus: 'writer_perms_required',
        autoRebase: true,
        syncBranchId: 'test-value',
      }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('previewMerge sends the real wire request and decodes the response', async () => {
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
            overridden_fields: ['test-value'],
            conflicts: [
              {
                path: 'test-value',
                section: 'conversation_config',
                base_value: {},
                source_value: {},
                target_value: {},
                id: 'test-value',
                accepts_custom_value: true,
              },
            ],
            source_identical_to_target: true,
            source_tip_version_id: 'test-value',
            target_tip_version_id: 'test-value',
            merge_error: 'test-value',
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new BranchesClient({ baseUrl } as BaseClientOptions);
    const result = await service.previewMerge('test-value', 'test-value', {
      targetBranchId: 'test-value',
      force: true,
      includeProcedureGeneratedWorkflowElements: true,
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(parsedUrl.searchParams.get('target_branch_id')).toBe('test-value');
    expect(parsedUrl.searchParams.get('force')).toBe('true');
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
      overriddenFields: ['test-value'],
      conflicts: [
        {
          path: 'test-value',
          section: 'conversation_config',
          baseValue: {},
          sourceValue: {},
          targetValue: {},
          id: 'test-value',
          acceptsCustomValue: true,
        },
      ],
      sourceIdenticalToTarget: true,
      sourceTipVersionId: 'test-value',
      targetTipVersionId: 'test-value',
      mergeError: 'test-value',
    });
  });

  it('previewMerge decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new BranchesClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.previewMerge('test-value', 'test-value', {
        targetBranchId: 'test-value',
        force: true,
        includeProcedureGeneratedWorkflowElements: true,
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.previewMerge('test-value', 'test-value', {
        targetBranchId: 'test-value',
        force: true,
        includeProcedureGeneratedWorkflowElements: true,
      }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('merge sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(JSON.stringify({}), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new BranchesClient({ baseUrl } as BaseClientOptions);
    const result = await service.merge('test-value', 'test-value', {
      ...{
        archiveSourceBranch: true,
        force: true,
        conflictResolutions: [
          { conflictId: 'test-value', choice: 'source', customValue: 'test-value' },
        ],
        sourceTipId: 'test-value',
        targetTipId: 'test-value',
      },
      targetBranchId: 'test-value',
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(parsedUrl.searchParams.get('target_branch_id')).toBe('test-value');
    expect(JSON.parse(init.body as string)).toEqual({
      archive_source_branch: true,
      force: true,
      conflict_resolutions: [
        { conflict_id: 'test-value', choice: 'source', custom_value: 'test-value' },
      ],
      source_tip_id: 'test-value',
      target_tip_id: 'test-value',
    });
    expect(result).toEqual({});
  });

  it('merge decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new BranchesClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.merge('test-value', 'test-value', {
        ...{
          archiveSourceBranch: true,
          force: true,
          conflictResolutions: [
            { conflictId: 'test-value', choice: 'source', customValue: 'test-value' },
          ],
          sourceTipId: 'test-value',
          targetTipId: 'test-value',
        },
        targetBranchId: 'test-value',
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.merge('test-value', 'test-value', {
        ...{
          archiveSourceBranch: true,
          force: true,
          conflictResolutions: [
            { conflictId: 'test-value', choice: 'source', customValue: 'test-value' },
          ],
          sourceTipId: 'test-value',
          targetTipId: 'test-value',
        },
        targetBranchId: 'test-value',
      }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('previewRebase sends the real wire request and decodes the response', async () => {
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
            overridden_fields: ['test-value'],
            conflicts: [
              {
                path: 'test-value',
                section: 'conversation_config',
                base_value: {},
                source_value: {},
                target_value: {},
                id: 'test-value',
                accepts_custom_value: true,
              },
            ],
            source_identical_to_target: true,
            source_tip_version_id: 'test-value',
            target_tip_version_id: 'test-value',
            merge_error: 'test-value',
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new BranchesClient({ baseUrl } as BaseClientOptions);
    const result = await service.previewRebase('test-value', 'test-value', {
      sourceBranchId: 'test-value',
      includeProcedureGeneratedWorkflowElements: true,
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(parsedUrl.searchParams.get('source_branch_id')).toBe('test-value');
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
      overriddenFields: ['test-value'],
      conflicts: [
        {
          path: 'test-value',
          section: 'conversation_config',
          baseValue: {},
          sourceValue: {},
          targetValue: {},
          id: 'test-value',
          acceptsCustomValue: true,
        },
      ],
      sourceIdenticalToTarget: true,
      sourceTipVersionId: 'test-value',
      targetTipVersionId: 'test-value',
      mergeError: 'test-value',
    });
  });

  it('previewRebase decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new BranchesClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.previewRebase('test-value', 'test-value', {
        sourceBranchId: 'test-value',
        includeProcedureGeneratedWorkflowElements: true,
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.previewRebase('test-value', 'test-value', {
        sourceBranchId: 'test-value',
        includeProcedureGeneratedWorkflowElements: true,
      }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('rebase sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(JSON.stringify({}), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new BranchesClient({ baseUrl } as BaseClientOptions);
    const result = await service.rebase('test-value', 'test-value', {
      ...{
        conflictResolutions: [
          { conflictId: 'test-value', choice: 'source', customValue: 'test-value' },
        ],
        branchTipId: 'test-value',
        sourceTipId: 'test-value',
      },
      sourceBranchId: 'test-value',
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(parsedUrl.searchParams.get('source_branch_id')).toBe('test-value');
    expect(JSON.parse(init.body as string)).toEqual({
      conflict_resolutions: [
        { conflict_id: 'test-value', choice: 'source', custom_value: 'test-value' },
      ],
      branch_tip_id: 'test-value',
      source_tip_id: 'test-value',
    });
    expect(result).toEqual({});
  });

  it('rebase decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new BranchesClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.rebase('test-value', 'test-value', {
        ...{
          conflictResolutions: [
            { conflictId: 'test-value', choice: 'source', customValue: 'test-value' },
          ],
          branchTipId: 'test-value',
          sourceTipId: 'test-value',
        },
        sourceBranchId: 'test-value',
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.rebase('test-value', 'test-value', {
        ...{
          conflictResolutions: [
            { conflictId: 'test-value', choice: 'source', customValue: 'test-value' },
          ],
          branchTipId: 'test-value',
          sourceTipId: 'test-value',
        },
        sourceBranchId: 'test-value',
      }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('revert sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(JSON.stringify({}), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new BranchesClient({ baseUrl } as BaseClientOptions);
    const result = await service.revert('test-value', 'test-value', {
      versionId: 'test-value',
      expectedTipVersionId: 'test-value',
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(JSON.parse(init.body as string)).toEqual({
      version_id: 'test-value',
      expected_tip_version_id: 'test-value',
    });
    expect(result).toEqual({});
  });

  it('revert decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new BranchesClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.revert('test-value', 'test-value', {
        versionId: 'test-value',
        expectedTipVersionId: 'test-value',
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.revert('test-value', 'test-value', {
        versionId: 'test-value',
        expectedTipVersionId: 'test-value',
      }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });
});
