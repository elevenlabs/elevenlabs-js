import { describe, it, expect, jest } from '@jest/globals';
const vi = { fn: jest.fn as (...args: any[]) => any };
import { ConversationsClient } from '../../../../../../../../src/api/resources/agents/resources/conversations/client/Client';
import type { BaseClientOptions } from '../../../../../../../../src/http/types';

describe('ConversationsClient', () => {
  it('getSignedUrl builds the expected request', async () => {
    const service = new ConversationsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.getSignedUrl({
      agentId: 'test-value',
      includeConversationId: true,
      branchId: 'test-value',
      versionId: 'test-value',
      environment: 'test-value',
      debugEventsRequest: true,
    });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/convai/conversation/get-signed-url');
    expect(request.queryParams.get('agent_id')?.value).toEqual('test-value');
    expect(request.queryParams.get('include_conversation_id')?.value).toEqual(true);
    expect(request.queryParams.get('branch_id')?.value).toEqual('test-value');
    expect(request.queryParams.get('version_id')?.value).toEqual('test-value');
    expect(request.queryParams.get('environment')?.value).toEqual('test-value');
    expect(request.queryParams.get('debug_events_request')?.value).toEqual(true);
  });

  it('getWebrtcToken builds the expected request', async () => {
    const service = new ConversationsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.getWebrtcToken({
      agentId: 'test-value',
      participantName: 'test-value',
      branchId: 'test-value',
      versionId: 'test-value',
      environment: 'test-value',
      debugEventsRequest: true,
    });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/convai/conversation/token');
    expect(request.queryParams.get('agent_id')?.value).toEqual('test-value');
    expect(request.queryParams.get('participant_name')?.value).toEqual('test-value');
    expect(request.queryParams.get('branch_id')?.value).toEqual('test-value');
    expect(request.queryParams.get('version_id')?.value).toEqual('test-value');
    expect(request.queryParams.get('environment')?.value).toEqual('test-value');
    expect(request.queryParams.get('debug_events_request')?.value).toEqual(true);
  });

  it('list builds the expected request', async () => {
    const service = new ConversationsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.list({
      cursor: 'test-value',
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
      dataCollectionFilter: 'test-value',
      dynamicVariableFilter: 'test-value',
      dataCollectionIds: [],
      evaluationCriteriaIds: [],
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
      pageSize: 1,
      summaryMode: 'exclude',
      search: 'test-value',
      conversationInitiationSource: 'unknown',
      textOnly: true,
      conversationProductType: 'agents',
      branchId: 'test-value',
      versionId: 'test-value',
      parentConversationId: 'test-value',
      topicIds: [],
      excludeStatuses: [],
      tagIds: [],
      workflowNodeEnteredId: 'test-value',
      terminationReasons: [],
      guardrailTypes: [],
      customGuardrailNames: [],
      sortDirection: 'asc',
    });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/convai/conversations');
    expect(request.queryParams.get('cursor')?.value).toEqual('test-value');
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
    expect(request.queryParams.get('data_collection_filter')?.value).toEqual('test-value');
    expect(request.queryParams.get('dynamic_variable_filter')?.value).toEqual('test-value');
    expect(request.queryParams.get('data_collection_ids')?.value).toEqual([]);
    expect(request.queryParams.get('evaluation_criteria_ids')?.value).toEqual([]);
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
    expect(request.queryParams.get('page_size')?.value).toEqual(1);
    expect(request.queryParams.get('summary_mode')?.value).toEqual('exclude');
    expect(request.queryParams.get('search')?.value).toEqual('test-value');
    expect(request.queryParams.get('conversation_initiation_source')?.value).toEqual('unknown');
    expect(request.queryParams.get('text_only')?.value).toEqual(true);
    expect(request.queryParams.get('conversation_product_type')?.value).toEqual('agents');
    expect(request.queryParams.get('branch_id')?.value).toEqual('test-value');
    expect(request.queryParams.get('version_id')?.value).toEqual('test-value');
    expect(request.queryParams.get('parent_conversation_id')?.value).toEqual('test-value');
    expect(request.queryParams.get('topic_ids')?.value).toEqual([]);
    expect(request.queryParams.get('exclude_statuses')?.value).toEqual([]);
    expect(request.queryParams.get('tag_ids')?.value).toEqual([]);
    expect(request.queryParams.get('workflow_node_entered_id')?.value).toEqual('test-value');
    expect(request.queryParams.get('termination_reasons')?.value).toEqual([]);
    expect(request.queryParams.get('guardrail_types')?.value).toEqual([]);
    expect(request.queryParams.get('custom_guardrail_names')?.value).toEqual([]);
    expect(request.queryParams.get('sort_direction')?.value).toEqual('asc');
  });

  it('create builds the expected request', async () => {
    const service = new ConversationsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.create({} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/convai/conversations');
  });

  it('resolve builds the expected request', async () => {
    const service = new ConversationsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.resolve({ agentId: 'test-value', reference: 'test-value' });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/convai/conversations/resolve');
    expect(request.queryParams.get('agent_id')?.value).toEqual('test-value');
    expect(request.queryParams.get('reference')?.value).toEqual('test-value');
  });

  it('get builds the expected request', async () => {
    const service = new ConversationsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.get('test-value', { format: 'json' });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/convai/conversations/{conversation_id}');
    expect(request.pathParams.get('conversation_id')?.value).toEqual('test-value');
    expect(request.queryParams.get('format')?.value).toEqual('json');
  });

  it('delete builds the expected request', async () => {
    const service = new ConversationsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.delete('test-value');

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('DELETE');
    expect(request.path).toBe('/v1/convai/conversations/{conversation_id}');
    expect(request.pathParams.get('conversation_id')?.value).toEqual('test-value');
  });

  it('getSummary builds the expected request', async () => {
    const service = new ConversationsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.getSummary('test-value', { maxMessages: 1 });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/convai/conversations/{conversation_id}/summary');
    expect(request.pathParams.get('conversation_id')?.value).toEqual('test-value');
    expect(request.queryParams.get('max_messages')?.value).toEqual(1);
  });

  it('getSipMessages builds the expected request', async () => {
    const service = new ConversationsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.getSipMessages('test-value', { pageSize: 1, cursor: 'test-value' });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/convai/conversations/{conversation_id}/sip-messages');
    expect(request.pathParams.get('conversation_id')?.value).toEqual('test-value');
    expect(request.queryParams.get('page_size')?.value).toEqual(1);
    expect(request.queryParams.get('cursor')?.value).toEqual('test-value');
  });

  it('sendMessage builds the expected request', async () => {
    const service = new ConversationsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.sendMessage('test-value', {} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/convai/conversations/{conversation_id}/messages');
    expect(request.pathParams.get('conversation_id')?.value).toEqual('test-value');
  });

  it('getTurn builds the expected request', async () => {
    const service = new ConversationsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.getTurn('test-value', 'test-value');

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/convai/conversations/{conversation_id}/turns/{turn_id}');
    expect(request.pathParams.get('conversation_id')?.value).toEqual('test-value');
    expect(request.pathParams.get('turn_id')?.value).toEqual('test-value');
  });

  it('stopTurn builds the expected request', async () => {
    const service = new ConversationsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.stopTurn('test-value', {} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/convai/conversations/{conversation_id}/stop');
    expect(request.pathParams.get('conversation_id')?.value).toEqual('test-value');
  });
});
