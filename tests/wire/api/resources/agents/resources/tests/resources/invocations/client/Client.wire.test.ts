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
import { InvocationsClient } from '../../../../../../../../../../src/api/resources/agents/resources/tests/resources/invocations/client/Client';
import type { BaseClientOptions } from '../../../../../../../../../../src/http/types';
import { UnprocessableEntityError } from '../../../../../../../../../../src/api/errors/UnprocessableEntityError';

const baseUrl = 'https://wire-test.example.com';

describe('InvocationsClient (wire)', () => {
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
                branch_id: 'test-value',
                version_id: 'test-value',
                ran_against_draft: true,
                runs_diverged_from_version: true,
                created_at_unix_secs: 1,
                test_run_count: 1,
                passed_count: 1,
                failed_count: 1,
                pending_count: 1,
                cancelled_count: 1,
                title: 'test-value',
                access_info: {
                  is_creator: true,
                  creator_name: 'test-value',
                  creator_email: 'test-value',
                  role: 'admin',
                },
                repeat_count: 1,
                cancelled: true,
                credits_used: 1,
                total_price: 1,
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

    const service = new InvocationsClient({ baseUrl } as BaseClientOptions);
    const result = await service.list({
      agentId: 'test-value',
      branchId: 'test-value',
      createdByUserId: 'test-value',
      testId: 'test-value',
      startTime: 1,
      endTime: 1,
      versionId: 'test-value',
      pageSize: 1,
      search: 'test-value',
      cursor: 'test-value',
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.searchParams.get('agent_id')).toBe('test-value');
    expect(parsedUrl.searchParams.get('branch_id')).toBe('test-value');
    expect(parsedUrl.searchParams.get('created_by_user_id')).toBe('test-value');
    expect(parsedUrl.searchParams.get('test_id')).toBe('test-value');
    expect(parsedUrl.searchParams.get('start_time')).toBe('1');
    expect(parsedUrl.searchParams.get('end_time')).toBe('1');
    expect(parsedUrl.searchParams.get('version_id')).toBe('test-value');
    expect(parsedUrl.searchParams.get('page_size')).toBe('1');
    expect(parsedUrl.searchParams.get('search')).toBe('test-value');
    expect(parsedUrl.searchParams.get('cursor')).toBe('test-value');
    expect(result).toEqual({
      meta: { total: 1, page: 1, pageSize: 1 },
      results: [
        {
          id: 'test-value',
          name: 'test-value',
          agentId: 'test-value',
          branchId: 'test-value',
          versionId: 'test-value',
          ranAgainstDraft: true,
          runsDivergedFromVersion: true,
          createdAtUnixSecs: 1,
          testRunCount: 1,
          passedCount: 1,
          failedCount: 1,
          pendingCount: 1,
          cancelledCount: 1,
          title: 'test-value',
          accessInfo: {
            isCreator: true,
            creatorName: 'test-value',
            creatorEmail: 'test-value',
            role: 'admin',
          },
          repeatCount: 1,
          cancelled: true,
          creditsUsed: 1,
          totalPrice: 1,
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

    const service = new InvocationsClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.list({
        agentId: 'test-value',
        branchId: 'test-value',
        createdByUserId: 'test-value',
        testId: 'test-value',
        startTime: 1,
        endTime: 1,
        versionId: 'test-value',
        pageSize: 1,
        search: 'test-value',
        cursor: 'test-value',
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.list({
        agentId: 'test-value',
        branchId: 'test-value',
        createdByUserId: 'test-value',
        testId: 'test-value',
        startTime: 1,
        endTime: 1,
        versionId: 'test-value',
        pageSize: 1,
        search: 'test-value',
        cursor: 'test-value',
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

    const service = new InvocationsClient({ baseUrl } as BaseClientOptions);
    const result = await service.get('test-value');

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.pathname).toContain('test-value');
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

    const service = new InvocationsClient({ baseUrl } as BaseClientOptions);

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

    const service = new InvocationsClient({ baseUrl } as BaseClientOptions);
    const result = await service.update('test-value', { name: 'test-value' });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('PATCH');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(JSON.parse(init.body as string)).toEqual({ name: 'test-value' });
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

    const service = new InvocationsClient({ baseUrl } as BaseClientOptions);

    await expect(service.update('test-value', { name: 'test-value' })).rejects.toBeInstanceOf(
      UnprocessableEntityError,
    );
    await expect(service.update('test-value', { name: 'test-value' })).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('cancel sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(null, { status: 204 });
      }),
    );

    const service = new InvocationsClient({ baseUrl } as BaseClientOptions);
    await service.cancel('test-value');

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(parsedUrl.pathname).toContain('test-value');
  });

  it('cancel decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new InvocationsClient({ baseUrl } as BaseClientOptions);

    await expect(service.cancel('test-value')).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(service.cancel('test-value')).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('resubmit sends the real wire request and decodes the response', async () => {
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

    const service = new InvocationsClient({ baseUrl } as BaseClientOptions);
    const result = await service.resubmit('test-value', {
      testRunIds: ['test-value'],
      agentConfigOverride: {
        conversationConfig: {},
        platformSettings: {
          archived: true,
          summaryLanguage: 'test-value',
          autoTranslateTranscriptToAppLanguage: true,
        },
        workflow: { preventSubagentLoops: true },
      },
      agentId: 'test-value',
      branchId: 'test-value',
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(JSON.parse(init.body as string)).toEqual({
      test_run_ids: ['test-value'],
      agent_config_override: {
        conversation_config: {},
        platform_settings: {
          archived: true,
          summary_language: 'test-value',
          auto_translate_transcript_to_app_language: true,
        },
        workflow: { prevent_subagent_loops: true },
      },
      agent_id: 'test-value',
      branch_id: 'test-value',
    });
    expect(result).toEqual({});
  });

  it('resubmit decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new InvocationsClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.resubmit('test-value', {
        testRunIds: ['test-value'],
        agentConfigOverride: {
          conversationConfig: {},
          platformSettings: {
            archived: true,
            summaryLanguage: 'test-value',
            autoTranslateTranscriptToAppLanguage: true,
          },
          workflow: { preventSubagentLoops: true },
        },
        agentId: 'test-value',
        branchId: 'test-value',
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.resubmit('test-value', {
        testRunIds: ['test-value'],
        agentConfigOverride: {
          conversationConfig: {},
          platformSettings: {
            archived: true,
            summaryLanguage: 'test-value',
            autoTranslateTranscriptToAppLanguage: true,
          },
          workflow: { preventSubagentLoops: true },
        },
        agentId: 'test-value',
        branchId: 'test-value',
      }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });
});
