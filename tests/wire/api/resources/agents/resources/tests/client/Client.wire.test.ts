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
import { TestsClient } from '../../../../../../../../src/api/resources/agents/resources/tests/client/Client';
import type { BaseClientOptions } from '../../../../../../../../src/http/types';
import { UnprocessableEntityError } from '../../../../../../../../src/api/errors/UnprocessableEntityError';

const baseUrl = 'https://wire-test.example.com';

describe('TestsClient (wire)', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('create sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(JSON.stringify({ id: 'test-value' }), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new TestsClient({ baseUrl } as BaseClientOptions);
    const result = await service.create({
      fromConversationMetadata: {
        conversationId: 'test-value',
        agentId: 'test-value',
        branchId: 'test-value',
        workflowNodeId: 'test-value',
      },
      dynamicVariables: { key: {} },
      chatHistory: [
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
      conversationInitiationSource: 'unknown',
      environment: 'test-value',
      successCondition: 'test-value',
      successExamples: [{ response: 'test-value', type: 'success' }],
      failureExamples: [{ response: 'test-value', type: 'failure' }],
      name: 'test-value',
      parentFolderId: 'test-value',
      type: 'llm',
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(JSON.parse(init.body as string)).toEqual({
      from_conversation_metadata: {
        conversation_id: 'test-value',
        agent_id: 'test-value',
        branch_id: 'test-value',
        workflow_node_id: 'test-value',
      },
      dynamic_variables: { key: {} },
      chat_history: [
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
      conversation_initiation_source: 'unknown',
      environment: 'test-value',
      success_condition: 'test-value',
      success_examples: [{ response: 'test-value', type: 'success' }],
      failure_examples: [{ response: 'test-value', type: 'failure' }],
      name: 'test-value',
      parent_folder_id: 'test-value',
      type: 'llm',
    });
    expect(result).toEqual({ id: 'test-value' });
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

    const service = new TestsClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.create({
        fromConversationMetadata: {
          conversationId: 'test-value',
          agentId: 'test-value',
          branchId: 'test-value',
          workflowNodeId: 'test-value',
        },
        dynamicVariables: { key: {} },
        chatHistory: [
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
        conversationInitiationSource: 'unknown',
        environment: 'test-value',
        successCondition: 'test-value',
        successExamples: [{ response: 'test-value', type: 'success' }],
        failureExamples: [{ response: 'test-value', type: 'failure' }],
        name: 'test-value',
        parentFolderId: 'test-value',
        type: 'llm',
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.create({
        fromConversationMetadata: {
          conversationId: 'test-value',
          agentId: 'test-value',
          branchId: 'test-value',
          workflowNodeId: 'test-value',
        },
        dynamicVariables: { key: {} },
        chatHistory: [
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
        conversationInitiationSource: 'unknown',
        environment: 'test-value',
        successCondition: 'test-value',
        successExamples: [{ response: 'test-value', type: 'success' }],
        failureExamples: [{ response: 'test-value', type: 'failure' }],
        name: 'test-value',
        parentFolderId: 'test-value',
        type: 'llm',
      }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('move sends the real wire request and decodes the response', async () => {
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

    const service = new TestsClient({ baseUrl } as BaseClientOptions);
    const result = await service.move({ entityIds: ['test-value'], moveTo: 'test-value' });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(JSON.parse(init.body as string)).toEqual({
      entity_ids: ['test-value'],
      move_to: 'test-value',
    });
    expect(result).toEqual({});
  });

  it('move decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new TestsClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.move({ entityIds: ['test-value'], moveTo: 'test-value' }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.move({ entityIds: ['test-value'], moveTo: 'test-value' }),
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
            access_info: {
              is_creator: true,
              creator_name: 'test-value',
              creator_email: 'test-value',
              role: 'admin',
            },
            from_conversation_metadata: {
              conversation_id: 'test-value',
              agent_id: 'test-value',
              branch_id: 'test-value',
              workflow_node_id: 'test-value',
            },
            dynamic_variables: { key: {} },
            chat_history: [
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
            conversation_initiation_source: 'unknown',
            environment: 'test-value',
            success_condition: 'test-value',
            success_examples: [{ response: 'test-value', type: 'success' }],
            failure_examples: [{ response: 'test-value', type: 'failure' }],
            id: 'test-value',
            name: 'test-value',
            type: 'llm',
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new TestsClient({ baseUrl } as BaseClientOptions);
    const result = await service.get('test-value');

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(result).toEqual({
      accessInfo: {
        isCreator: true,
        creatorName: 'test-value',
        creatorEmail: 'test-value',
        role: 'admin',
      },
      fromConversationMetadata: {
        conversationId: 'test-value',
        agentId: 'test-value',
        branchId: 'test-value',
        workflowNodeId: 'test-value',
      },
      dynamicVariables: { key: {} },
      chatHistory: [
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
      conversationInitiationSource: 'unknown',
      environment: 'test-value',
      successCondition: 'test-value',
      successExamples: [{ response: 'test-value', type: 'success' }],
      failureExamples: [{ response: 'test-value', type: 'failure' }],
      id: 'test-value',
      name: 'test-value',
      type: 'llm',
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

    const service = new TestsClient({ baseUrl } as BaseClientOptions);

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
            access_info: {
              is_creator: true,
              creator_name: 'test-value',
              creator_email: 'test-value',
              role: 'admin',
            },
            from_conversation_metadata: {
              conversation_id: 'test-value',
              agent_id: 'test-value',
              branch_id: 'test-value',
              workflow_node_id: 'test-value',
            },
            dynamic_variables: { key: {} },
            chat_history: [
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
            conversation_initiation_source: 'unknown',
            environment: 'test-value',
            success_condition: 'test-value',
            success_examples: [{ response: 'test-value', type: 'success' }],
            failure_examples: [{ response: 'test-value', type: 'failure' }],
            id: 'test-value',
            name: 'test-value',
            type: 'llm',
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new TestsClient({ baseUrl } as BaseClientOptions);
    const result = await service.update('test-value', {
      fromConversationMetadata: {
        conversationId: 'test-value',
        agentId: 'test-value',
        branchId: 'test-value',
        workflowNodeId: 'test-value',
      },
      dynamicVariables: { key: {} },
      chatHistory: [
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
      conversationInitiationSource: 'unknown',
      environment: 'test-value',
      successCondition: 'test-value',
      successExamples: [{ response: 'test-value', type: 'success' }],
      failureExamples: [{ response: 'test-value', type: 'failure' }],
      name: 'test-value',
      parentFolderId: 'test-value',
      type: 'llm',
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('PUT');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(JSON.parse(init.body as string)).toEqual({
      from_conversation_metadata: {
        conversation_id: 'test-value',
        agent_id: 'test-value',
        branch_id: 'test-value',
        workflow_node_id: 'test-value',
      },
      dynamic_variables: { key: {} },
      chat_history: [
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
      conversation_initiation_source: 'unknown',
      environment: 'test-value',
      success_condition: 'test-value',
      success_examples: [{ response: 'test-value', type: 'success' }],
      failure_examples: [{ response: 'test-value', type: 'failure' }],
      name: 'test-value',
      parent_folder_id: 'test-value',
      type: 'llm',
    });
    expect(result).toEqual({
      accessInfo: {
        isCreator: true,
        creatorName: 'test-value',
        creatorEmail: 'test-value',
        role: 'admin',
      },
      fromConversationMetadata: {
        conversationId: 'test-value',
        agentId: 'test-value',
        branchId: 'test-value',
        workflowNodeId: 'test-value',
      },
      dynamicVariables: { key: {} },
      chatHistory: [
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
      conversationInitiationSource: 'unknown',
      environment: 'test-value',
      successCondition: 'test-value',
      successExamples: [{ response: 'test-value', type: 'success' }],
      failureExamples: [{ response: 'test-value', type: 'failure' }],
      id: 'test-value',
      name: 'test-value',
      type: 'llm',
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

    const service = new TestsClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.update('test-value', {
        fromConversationMetadata: {
          conversationId: 'test-value',
          agentId: 'test-value',
          branchId: 'test-value',
          workflowNodeId: 'test-value',
        },
        dynamicVariables: { key: {} },
        chatHistory: [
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
        conversationInitiationSource: 'unknown',
        environment: 'test-value',
        successCondition: 'test-value',
        successExamples: [{ response: 'test-value', type: 'success' }],
        failureExamples: [{ response: 'test-value', type: 'failure' }],
        name: 'test-value',
        parentFolderId: 'test-value',
        type: 'llm',
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.update('test-value', {
        fromConversationMetadata: {
          conversationId: 'test-value',
          agentId: 'test-value',
          branchId: 'test-value',
          workflowNodeId: 'test-value',
        },
        dynamicVariables: { key: {} },
        chatHistory: [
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
        conversationInitiationSource: 'unknown',
        environment: 'test-value',
        successCondition: 'test-value',
        successExamples: [{ response: 'test-value', type: 'success' }],
        failureExamples: [{ response: 'test-value', type: 'failure' }],
        name: 'test-value',
        parentFolderId: 'test-value',
        type: 'llm',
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
        return new Response(JSON.stringify({}), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new TestsClient({ baseUrl } as BaseClientOptions);
    const result = await service.delete('test-value');

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('DELETE');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(result).toEqual({});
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

    const service = new TestsClient({ baseUrl } as BaseClientOptions);

    await expect(service.delete('test-value')).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(service.delete('test-value')).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('summaries sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            tests: {
              key: {
                id: 'test-value',
                name: 'test-value',
                access_info: {
                  is_creator: true,
                  creator_name: 'test-value',
                  creator_email: 'test-value',
                  role: 'admin',
                },
                created_at_unix_secs: 1,
                last_updated_at_unix_secs: 1,
                type: 'llm',
                entity_type: 'test',
                folder_parent_id: 'test-value',
                folder_path: [{ id: 'test-value', name: 'test-value' }],
                children_count: 1,
                conversation_initiation_source: 'unknown',
              },
            },
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new TestsClient({ baseUrl } as BaseClientOptions);
    const result = await service.summaries({ testIds: ['test-value'] });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(JSON.parse(init.body as string)).toEqual({ test_ids: ['test-value'] });
    expect(result).toEqual({
      tests: {
        key: {
          id: 'test-value',
          name: 'test-value',
          accessInfo: {
            isCreator: true,
            creatorName: 'test-value',
            creatorEmail: 'test-value',
            role: 'admin',
          },
          createdAtUnixSecs: 1,
          lastUpdatedAtUnixSecs: 1,
          type: 'llm',
          entityType: 'test',
          folderParentId: 'test-value',
          folderPath: [{ id: 'test-value', name: 'test-value' }],
          childrenCount: 1,
          conversationInitiationSource: 'unknown',
        },
      },
    });
  });

  it('summaries decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new TestsClient({ baseUrl } as BaseClientOptions);

    await expect(service.summaries({ testIds: ['test-value'] })).rejects.toBeInstanceOf(
      UnprocessableEntityError,
    );
    await expect(service.summaries({ testIds: ['test-value'] })).rejects.toMatchObject({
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
            tests: [
              {
                id: 'test-value',
                name: 'test-value',
                access_info: {
                  is_creator: true,
                  creator_name: 'test-value',
                  creator_email: 'test-value',
                  role: 'admin',
                },
                created_at_unix_secs: 1,
                last_updated_at_unix_secs: 1,
                type: 'llm',
                entity_type: 'test',
                folder_parent_id: 'test-value',
                folder_path: [{ id: 'test-value', name: 'test-value' }],
                children_count: 1,
                conversation_initiation_source: 'unknown',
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

    const service = new TestsClient({ baseUrl } as BaseClientOptions);
    const result = await service.list({
      cursor: 'test-value',
      pageSize: 1,
      search: 'test-value',
      parentFolderId: 'test-value',
      types: [],
      includeFolders: true,
      sortMode: 'default',
      sharingMode: 'all',
      createdByUserId: 'test-value',
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.searchParams.get('cursor')).toBe('test-value');
    expect(parsedUrl.searchParams.get('page_size')).toBe('1');
    expect(parsedUrl.searchParams.get('search')).toBe('test-value');
    expect(parsedUrl.searchParams.get('parent_folder_id')).toBe('test-value');
    // 'types' is array-typed; the empty-array sample serializes to no query key.
    expect(parsedUrl.searchParams.has('types')).toBe(false);
    expect(parsedUrl.searchParams.get('include_folders')).toBe('true');
    expect(parsedUrl.searchParams.get('sort_mode')).toBe('default');
    expect(parsedUrl.searchParams.get('sharing_mode')).toBe('all');
    expect(parsedUrl.searchParams.get('created_by_user_id')).toBe('test-value');
    expect(result).toEqual({
      tests: [
        {
          id: 'test-value',
          name: 'test-value',
          accessInfo: {
            isCreator: true,
            creatorName: 'test-value',
            creatorEmail: 'test-value',
            role: 'admin',
          },
          createdAtUnixSecs: 1,
          lastUpdatedAtUnixSecs: 1,
          type: 'llm',
          entityType: 'test',
          folderParentId: 'test-value',
          folderPath: [{ id: 'test-value', name: 'test-value' }],
          childrenCount: 1,
          conversationInitiationSource: 'unknown',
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

    const service = new TestsClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.list({
        cursor: 'test-value',
        pageSize: 1,
        search: 'test-value',
        parentFolderId: 'test-value',
        types: [],
        includeFolders: true,
        sortMode: 'default',
        sharingMode: 'all',
        createdByUserId: 'test-value',
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.list({
        cursor: 'test-value',
        pageSize: 1,
        search: 'test-value',
        parentFolderId: 'test-value',
        types: [],
        includeFolders: true,
        sortMode: 'default',
        sharingMode: 'all',
        createdByUserId: 'test-value',
      }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });
});
