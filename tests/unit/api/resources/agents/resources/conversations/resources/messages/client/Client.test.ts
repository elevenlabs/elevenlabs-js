import { describe, it, expect, jest } from '@jest/globals';
const vi = { fn: jest.fn as (...args: any[]) => any };
import { MessagesClient } from '../../../../../../../../../../src/api/resources/agents/resources/conversations/resources/messages/client/Client';
import type { BaseClientOptions } from '../../../../../../../../../../src/http/types';

describe('MessagesClient', () => {
  it('textSearch builds the expected request', async () => {
    const service = new MessagesClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.textSearch({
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

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/convai/conversations/messages/text-search');
    expect(request.queryParams.get('text_query')?.value).toEqual('test-value');
    expect(request.queryParams.get('agent_id')?.value).toEqual('test-value');
    expect(request.queryParams.get('visited_agent_ids')?.value).toEqual([]);
    expect(request.queryParams.get('visited_agent_branch_ids')?.value).toEqual([]);
    expect(request.queryParams.get('triggered_procedure_ids')?.value).toEqual([]);
    expect(request.queryParams.get('call_successful')?.value).toEqual('success');
    expect(request.queryParams.get('call_start_before_unix')?.value).toEqual(1);
    expect(request.queryParams.get('call_start_after_unix')?.value).toEqual(1);
    expect(request.queryParams.get('call_duration_min_secs')?.value).toEqual(1);
    expect(request.queryParams.get('call_duration_max_secs')?.value).toEqual(1);
    expect(request.queryParams.get('rating_max')?.value).toEqual(1);
    expect(request.queryParams.get('rating_min')?.value).toEqual(1);
    expect(request.queryParams.get('has_feedback_comment')?.value).toEqual(true);
    expect(request.queryParams.get('user_id')?.value).toEqual('test-value');
    expect(request.queryParams.get('evaluation_params')?.value).toEqual([]);
    expect(request.queryParams.get('data_collection_params')?.value).toEqual([]);
    expect(request.queryParams.get('dynamic_variable_params')?.value).toEqual([]);
    expect(request.queryParams.get('tool_names')?.value).toEqual([]);
    expect(request.queryParams.get('tool_names_successful')?.value).toEqual([]);
    expect(request.queryParams.get('tool_names_errored')?.value).toEqual([]);
    expect(request.queryParams.get('tool_ids')?.value).toEqual([]);
    expect(request.queryParams.get('tool_ids_successful')?.value).toEqual([]);
    expect(request.queryParams.get('tool_ids_errored')?.value).toEqual([]);
    expect(request.queryParams.get('include_invalid_tool_calls')?.value).toEqual(true);
    expect(request.queryParams.get('main_languages')?.value).toEqual([]);
    expect(request.queryParams.get('phone_number_ids')?.value).toEqual([]);
    expect(request.queryParams.get('whatsapp_phone_number_ids')?.value).toEqual([]);
    expect(request.queryParams.get('exclude_statuses')?.value).toEqual([]);
    expect(request.queryParams.get('termination_reasons')?.value).toEqual([]);
    expect(request.queryParams.get('page_size')?.value).toEqual(1);
    expect(request.queryParams.get('summary_mode')?.value).toEqual('exclude');
    expect(request.queryParams.get('conversation_initiation_source')?.value).toEqual('unknown');
    expect(request.queryParams.get('text_only')?.value).toEqual(true);
    expect(request.queryParams.get('conversation_product_type')?.value).toEqual('agents');
    expect(request.queryParams.get('branch_id')?.value).toEqual('test-value');
    expect(request.queryParams.get('version_id')?.value).toEqual('test-value');
    expect(request.queryParams.get('topic_ids')?.value).toEqual([]);
    expect(request.queryParams.get('sort_by')?.value).toEqual('search_score');
    expect(request.queryParams.get('cursor')?.value).toEqual('test-value');
  });

  it('search builds the expected request', async () => {
    const service = new MessagesClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.search({
      textQuery: 'test-value',
      agentId: 'test-value',
      branchId: 'test-value',
      pageSize: 1,
      cursor: 'test-value',
    });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/convai/conversations/messages/smart-search');
    expect(request.queryParams.get('text_query')?.value).toEqual('test-value');
    expect(request.queryParams.get('agent_id')?.value).toEqual('test-value');
    expect(request.queryParams.get('branch_id')?.value).toEqual('test-value');
    expect(request.queryParams.get('page_size')?.value).toEqual(1);
    expect(request.queryParams.get('cursor')?.value).toEqual('test-value');
  });
});
