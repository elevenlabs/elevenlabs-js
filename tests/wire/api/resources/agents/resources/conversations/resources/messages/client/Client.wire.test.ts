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
import { MessagesClient } from '../../../../../../../../../../src/api/resources/agents/resources/conversations/resources/messages/client/Client';
import type { BaseClientOptions } from '../../../../../../../../../../src/http/types';
import { UnprocessableEntityError } from '../../../../../../../../../../src/api/errors/UnprocessableEntityError';

const baseUrl = 'https://wire-test.example.com';

describe('MessagesClient (wire)', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('textSearch sends the real wire request and decodes the response', async () => {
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
                conversation_id: 'test-value',
                agent_id: 'test-value',
                agent_name: 'test-value',
                transcript_index: 1,
                chunk_text: 'test-value',
                chunk_highlights: [{ value: 'test-value', is_hit: true }],
                score: 1,
                conversation_start_time_unix_secs: 1,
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

    const service = new MessagesClient({ baseUrl } as BaseClientOptions);
    const result = await service.textSearch({
      textQuery: 'test-value',
      agentId: 'test-value',
      visitedAgentIds: [],
      visitedAgentBranchIds: [],
      triggeredProcedureIds: [],
      callSuccessful: 'success',
      callStartBeforeUnix: 1,
      callStartAfterUnix: 1,
      callDurationMinSecs: 1,
      callDurationMaxSecs: 1,
      ratingMax: 1,
      ratingMin: 1,
      hasFeedbackComment: true,
      userId: 'test-value',
      evaluationParams: [],
      dataCollectionParams: [],
      dynamicVariableParams: [],
      toolNames: [],
      toolNamesSuccessful: [],
      toolNamesErrored: [],
      toolIds: [],
      toolIdsSuccessful: [],
      toolIdsErrored: [],
      includeInvalidToolCalls: true,
      mainLanguages: [],
      phoneNumberIds: [],
      whatsappPhoneNumberIds: [],
      excludeStatuses: [],
      terminationReasons: [],
      pageSize: 1,
      summaryMode: 'exclude',
      conversationInitiationSource: 'unknown',
      textOnly: true,
      conversationProductType: 'agents',
      branchId: 'test-value',
      versionId: 'test-value',
      topicIds: [],
      sortBy: 'search_score',
      cursor: 'test-value',
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.searchParams.get('text_query')).toBe('test-value');
    expect(parsedUrl.searchParams.get('agent_id')).toBe('test-value');
    // 'visited_agent_ids' is array-typed; the empty-array sample serializes to no query key.
    expect(parsedUrl.searchParams.has('visited_agent_ids')).toBe(false);
    // 'visited_agent_branch_ids' is array-typed; the empty-array sample serializes to no query key.
    expect(parsedUrl.searchParams.has('visited_agent_branch_ids')).toBe(false);
    // 'triggered_procedure_ids' is array-typed; the empty-array sample serializes to no query key.
    expect(parsedUrl.searchParams.has('triggered_procedure_ids')).toBe(false);
    expect(parsedUrl.searchParams.get('call_successful')).toBe('success');
    expect(parsedUrl.searchParams.get('call_start_before_unix')).toBe('1');
    expect(parsedUrl.searchParams.get('call_start_after_unix')).toBe('1');
    expect(parsedUrl.searchParams.get('call_duration_min_secs')).toBe('1');
    expect(parsedUrl.searchParams.get('call_duration_max_secs')).toBe('1');
    expect(parsedUrl.searchParams.get('rating_max')).toBe('1');
    expect(parsedUrl.searchParams.get('rating_min')).toBe('1');
    expect(parsedUrl.searchParams.get('has_feedback_comment')).toBe('true');
    expect(parsedUrl.searchParams.get('user_id')).toBe('test-value');
    // 'evaluation_params' is array-typed; the empty-array sample serializes to no query key.
    expect(parsedUrl.searchParams.has('evaluation_params')).toBe(false);
    // 'data_collection_params' is array-typed; the empty-array sample serializes to no query key.
    expect(parsedUrl.searchParams.has('data_collection_params')).toBe(false);
    // 'dynamic_variable_params' is array-typed; the empty-array sample serializes to no query key.
    expect(parsedUrl.searchParams.has('dynamic_variable_params')).toBe(false);
    // 'tool_names' is array-typed; the empty-array sample serializes to no query key.
    expect(parsedUrl.searchParams.has('tool_names')).toBe(false);
    // 'tool_names_successful' is array-typed; the empty-array sample serializes to no query key.
    expect(parsedUrl.searchParams.has('tool_names_successful')).toBe(false);
    // 'tool_names_errored' is array-typed; the empty-array sample serializes to no query key.
    expect(parsedUrl.searchParams.has('tool_names_errored')).toBe(false);
    // 'tool_ids' is array-typed; the empty-array sample serializes to no query key.
    expect(parsedUrl.searchParams.has('tool_ids')).toBe(false);
    // 'tool_ids_successful' is array-typed; the empty-array sample serializes to no query key.
    expect(parsedUrl.searchParams.has('tool_ids_successful')).toBe(false);
    // 'tool_ids_errored' is array-typed; the empty-array sample serializes to no query key.
    expect(parsedUrl.searchParams.has('tool_ids_errored')).toBe(false);
    expect(parsedUrl.searchParams.get('include_invalid_tool_calls')).toBe('true');
    // 'main_languages' is array-typed; the empty-array sample serializes to no query key.
    expect(parsedUrl.searchParams.has('main_languages')).toBe(false);
    // 'phone_number_ids' is array-typed; the empty-array sample serializes to no query key.
    expect(parsedUrl.searchParams.has('phone_number_ids')).toBe(false);
    // 'whatsapp_phone_number_ids' is array-typed; the empty-array sample serializes to no query key.
    expect(parsedUrl.searchParams.has('whatsapp_phone_number_ids')).toBe(false);
    // 'exclude_statuses' is array-typed; the empty-array sample serializes to no query key.
    expect(parsedUrl.searchParams.has('exclude_statuses')).toBe(false);
    // 'termination_reasons' is array-typed; the empty-array sample serializes to no query key.
    expect(parsedUrl.searchParams.has('termination_reasons')).toBe(false);
    expect(parsedUrl.searchParams.get('page_size')).toBe('1');
    expect(parsedUrl.searchParams.get('summary_mode')).toBe('exclude');
    expect(parsedUrl.searchParams.get('conversation_initiation_source')).toBe('unknown');
    expect(parsedUrl.searchParams.get('text_only')).toBe('true');
    expect(parsedUrl.searchParams.get('conversation_product_type')).toBe('agents');
    expect(parsedUrl.searchParams.get('branch_id')).toBe('test-value');
    expect(parsedUrl.searchParams.get('version_id')).toBe('test-value');
    // 'topic_ids' is array-typed; the empty-array sample serializes to no query key.
    expect(parsedUrl.searchParams.has('topic_ids')).toBe(false);
    expect(parsedUrl.searchParams.get('sort_by')).toBe('search_score');
    expect(parsedUrl.searchParams.get('cursor')).toBe('test-value');
    expect(result).toEqual({
      meta: { total: 1, page: 1, pageSize: 1 },
      results: [
        {
          conversationId: 'test-value',
          agentId: 'test-value',
          agentName: 'test-value',
          transcriptIndex: 1,
          chunkText: 'test-value',
          chunkHighlights: [{ value: 'test-value', isHit: true }],
          score: 1,
          conversationStartTimeUnixSecs: 1,
        },
      ],
      nextCursor: 'test-value',
      hasMore: true,
    });
  });

  it('textSearch decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new MessagesClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.textSearch({
        textQuery: 'test-value',
        agentId: 'test-value',
        visitedAgentIds: [],
        visitedAgentBranchIds: [],
        triggeredProcedureIds: [],
        callSuccessful: 'success',
        callStartBeforeUnix: 1,
        callStartAfterUnix: 1,
        callDurationMinSecs: 1,
        callDurationMaxSecs: 1,
        ratingMax: 1,
        ratingMin: 1,
        hasFeedbackComment: true,
        userId: 'test-value',
        evaluationParams: [],
        dataCollectionParams: [],
        dynamicVariableParams: [],
        toolNames: [],
        toolNamesSuccessful: [],
        toolNamesErrored: [],
        toolIds: [],
        toolIdsSuccessful: [],
        toolIdsErrored: [],
        includeInvalidToolCalls: true,
        mainLanguages: [],
        phoneNumberIds: [],
        whatsappPhoneNumberIds: [],
        excludeStatuses: [],
        terminationReasons: [],
        pageSize: 1,
        summaryMode: 'exclude',
        conversationInitiationSource: 'unknown',
        textOnly: true,
        conversationProductType: 'agents',
        branchId: 'test-value',
        versionId: 'test-value',
        topicIds: [],
        sortBy: 'search_score',
        cursor: 'test-value',
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.textSearch({
        textQuery: 'test-value',
        agentId: 'test-value',
        visitedAgentIds: [],
        visitedAgentBranchIds: [],
        triggeredProcedureIds: [],
        callSuccessful: 'success',
        callStartBeforeUnix: 1,
        callStartAfterUnix: 1,
        callDurationMinSecs: 1,
        callDurationMaxSecs: 1,
        ratingMax: 1,
        ratingMin: 1,
        hasFeedbackComment: true,
        userId: 'test-value',
        evaluationParams: [],
        dataCollectionParams: [],
        dynamicVariableParams: [],
        toolNames: [],
        toolNamesSuccessful: [],
        toolNamesErrored: [],
        toolIds: [],
        toolIdsSuccessful: [],
        toolIdsErrored: [],
        includeInvalidToolCalls: true,
        mainLanguages: [],
        phoneNumberIds: [],
        whatsappPhoneNumberIds: [],
        excludeStatuses: [],
        terminationReasons: [],
        pageSize: 1,
        summaryMode: 'exclude',
        conversationInitiationSource: 'unknown',
        textOnly: true,
        conversationProductType: 'agents',
        branchId: 'test-value',
        versionId: 'test-value',
        topicIds: [],
        sortBy: 'search_score',
        cursor: 'test-value',
      }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('search sends the real wire request and decodes the response', async () => {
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
                conversation_id: 'test-value',
                agent_id: 'test-value',
                agent_name: 'test-value',
                transcript_index: 1,
                chunk_text: 'test-value',
                chunk_highlights: [{ value: 'test-value', is_hit: true }],
                score: 1,
                conversation_start_time_unix_secs: 1,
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

    const service = new MessagesClient({ baseUrl } as BaseClientOptions);
    const result = await service.search({
      textQuery: 'test-value',
      agentId: 'test-value',
      branchId: 'test-value',
      pageSize: 1,
      cursor: 'test-value',
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.searchParams.get('text_query')).toBe('test-value');
    expect(parsedUrl.searchParams.get('agent_id')).toBe('test-value');
    expect(parsedUrl.searchParams.get('branch_id')).toBe('test-value');
    expect(parsedUrl.searchParams.get('page_size')).toBe('1');
    expect(parsedUrl.searchParams.get('cursor')).toBe('test-value');
    expect(result).toEqual({
      meta: { total: 1, page: 1, pageSize: 1 },
      results: [
        {
          conversationId: 'test-value',
          agentId: 'test-value',
          agentName: 'test-value',
          transcriptIndex: 1,
          chunkText: 'test-value',
          chunkHighlights: [{ value: 'test-value', isHit: true }],
          score: 1,
          conversationStartTimeUnixSecs: 1,
        },
      ],
      nextCursor: 'test-value',
      hasMore: true,
    });
  });

  it('search decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new MessagesClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.search({
        textQuery: 'test-value',
        agentId: 'test-value',
        branchId: 'test-value',
        pageSize: 1,
        cursor: 'test-value',
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.search({
        textQuery: 'test-value',
        agentId: 'test-value',
        branchId: 'test-value',
        pageSize: 1,
        cursor: 'test-value',
      }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });
});
