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
import { ToolConfigsClient } from '../../../../../../../../../../src/api/resources/agents/resources/mcpServers/resources/toolConfigs/client/Client';
import type { BaseClientOptions } from '../../../../../../../../../../src/http/types';
import { UnprocessableEntityError } from '../../../../../../../../../../src/api/errors/UnprocessableEntityError';

const baseUrl = 'https://wire-test.example.com';

describe('ToolConfigsClient (wire)', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('create sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            id: 'test-value',
            config: {
              approval_policy: 'auto_approve_all',
              tool_approval_hashes: [{ tool_name: 'test-value', tool_hash: 'test-value' }],
              transport: 'SSE',
              url: 'test-value',
              secret_token: { secret_id: 'test-value' },
              request_headers: { key: 'test-value' },
              request_meta: { key: 'test-value' },
              auth_connection: { auth_connection_id: 'test-value' },
              name: 'test-value',
              description: 'test-value',
              force_pre_tool_speech: true,
              pre_tool_speech: 'auto',
              disable_interruptions: true,
              interruption_mode: 'allow',
              tool_call_sound: 'typing',
              tool_call_sound_behavior: 'auto',
              execution_mode: 'immediate',
              large_result_handling: {
                enabled: true,
                max_text_result_length: 262144,
                max_voice_result_length: 262144,
              },
              response_timeout_secs: 5,
              tool_config_overrides: [
                {
                  tool_name: 'test-value',
                  force_pre_tool_speech: true,
                  disable_interruptions: true,
                  response_timeout_secs: 5,
                },
              ],
              disable_compression: true,
            },
            access_info: {
              is_creator: true,
              creator_name: 'test-value',
              creator_email: 'test-value',
              role: 'admin',
              anonymous_access_level_override: 'admin',
              access_source: 'creator',
            },
            dependent_agents: [
              {
                referenced_resource_ids: ['test-value'],
                id: 'test-value',
                name: 'test-value',
                created_at_unix_secs: 1,
                access_level: 'admin',
                type: 'available',
              },
            ],
            metadata: { created_at: 1, owner_user_id: 'test-value' },
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new ToolConfigsClient({ baseUrl } as BaseClientOptions);
    const result = await service.create('test-value', {
      ...{
        forcePreToolSpeech: true,
        preToolSpeech: 'auto',
        disableInterruptions: true,
        interruptionMode: 'allow',
        toolCallSound: 'typing',
        toolCallSoundBehavior: 'auto',
        executionMode: 'immediate',
        largeResultHandling: {
          enabled: true,
          maxTextResultLength: 262144,
          maxVoiceResultLength: 262144,
        },
        responseTimeoutSecs: 5,
        assignments: [
          {
            source: 'response',
            dynamicVariable: 'test-value',
            valuePath: 'test-value',
            sanitize: true,
            preserveNativeType: true,
          },
        ],
        inputOverrides: { key: { constantValue: 'test-value', source: 'constant' } },
        responseMocks: [
          {
            parameterConditions: [
              { eval: { type: 'llm', description: 'test-value' }, path: 'test-value' },
            ],
            mockResult: 'test-value',
            isError: true,
          },
        ],
        toolName: 'test-value',
      },
      environment: 'test-value',
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(parsedUrl.searchParams.get('environment')).toBe('test-value');
    expect(JSON.parse(init.body as string)).toEqual({
      force_pre_tool_speech: true,
      pre_tool_speech: 'auto',
      disable_interruptions: true,
      interruption_mode: 'allow',
      tool_call_sound: 'typing',
      tool_call_sound_behavior: 'auto',
      execution_mode: 'immediate',
      large_result_handling: {
        enabled: true,
        max_text_result_length: 262144,
        max_voice_result_length: 262144,
      },
      response_timeout_secs: 5,
      assignments: [
        {
          source: 'response',
          dynamic_variable: 'test-value',
          value_path: 'test-value',
          sanitize: true,
          preserve_native_type: true,
        },
      ],
      input_overrides: { key: { constant_value: 'test-value', source: 'constant' } },
      response_mocks: [
        {
          parameter_conditions: [
            { eval: { type: 'llm', description: 'test-value' }, path: 'test-value' },
          ],
          mock_result: 'test-value',
          is_error: true,
        },
      ],
      tool_name: 'test-value',
    });
    expect(result).toEqual({
      id: 'test-value',
      config: {
        approvalPolicy: 'auto_approve_all',
        toolApprovalHashes: [{ toolName: 'test-value', toolHash: 'test-value' }],
        transport: 'SSE',
        url: 'test-value',
        secretToken: { secretId: 'test-value' },
        requestHeaders: { key: 'test-value' },
        requestMeta: { key: 'test-value' },
        authConnection: { authConnectionId: 'test-value' },
        name: 'test-value',
        description: 'test-value',
        forcePreToolSpeech: true,
        preToolSpeech: 'auto',
        disableInterruptions: true,
        interruptionMode: 'allow',
        toolCallSound: 'typing',
        toolCallSoundBehavior: 'auto',
        executionMode: 'immediate',
        largeResultHandling: {
          enabled: true,
          maxTextResultLength: 262144,
          maxVoiceResultLength: 262144,
        },
        responseTimeoutSecs: 5,
        toolConfigOverrides: [
          {
            toolName: 'test-value',
            forcePreToolSpeech: true,
            disableInterruptions: true,
            responseTimeoutSecs: 5,
          },
        ],
        disableCompression: true,
      },
      accessInfo: {
        isCreator: true,
        creatorName: 'test-value',
        creatorEmail: 'test-value',
        role: 'admin',
        anonymousAccessLevelOverride: 'admin',
        accessSource: 'creator',
      },
      dependentAgents: [
        {
          referencedResourceIds: ['test-value'],
          id: 'test-value',
          name: 'test-value',
          createdAtUnixSecs: 1,
          accessLevel: 'admin',
          type: 'available',
        },
      ],
      metadata: { createdAt: 1, ownerUserId: 'test-value' },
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

    const service = new ToolConfigsClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.create('test-value', {
        ...{
          forcePreToolSpeech: true,
          preToolSpeech: 'auto',
          disableInterruptions: true,
          interruptionMode: 'allow',
          toolCallSound: 'typing',
          toolCallSoundBehavior: 'auto',
          executionMode: 'immediate',
          largeResultHandling: {
            enabled: true,
            maxTextResultLength: 262144,
            maxVoiceResultLength: 262144,
          },
          responseTimeoutSecs: 5,
          assignments: [
            {
              source: 'response',
              dynamicVariable: 'test-value',
              valuePath: 'test-value',
              sanitize: true,
              preserveNativeType: true,
            },
          ],
          inputOverrides: { key: { constantValue: 'test-value', source: 'constant' } },
          responseMocks: [
            {
              parameterConditions: [
                { eval: { type: 'llm', description: 'test-value' }, path: 'test-value' },
              ],
              mockResult: 'test-value',
              isError: true,
            },
          ],
          toolName: 'test-value',
        },
        environment: 'test-value',
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.create('test-value', {
        ...{
          forcePreToolSpeech: true,
          preToolSpeech: 'auto',
          disableInterruptions: true,
          interruptionMode: 'allow',
          toolCallSound: 'typing',
          toolCallSoundBehavior: 'auto',
          executionMode: 'immediate',
          largeResultHandling: {
            enabled: true,
            maxTextResultLength: 262144,
            maxVoiceResultLength: 262144,
          },
          responseTimeoutSecs: 5,
          assignments: [
            {
              source: 'response',
              dynamicVariable: 'test-value',
              valuePath: 'test-value',
              sanitize: true,
              preserveNativeType: true,
            },
          ],
          inputOverrides: { key: { constantValue: 'test-value', source: 'constant' } },
          responseMocks: [
            {
              parameterConditions: [
                { eval: { type: 'llm', description: 'test-value' }, path: 'test-value' },
              ],
              mockResult: 'test-value',
              isError: true,
            },
          ],
          toolName: 'test-value',
        },
        environment: 'test-value',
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
            tool_name: 'test-value',
            force_pre_tool_speech: true,
            pre_tool_speech: 'auto',
            disable_interruptions: true,
            interruption_mode: 'allow',
            tool_call_sound: 'typing',
            tool_call_sound_behavior: 'auto',
            execution_mode: 'immediate',
            large_result_handling: {
              enabled: true,
              max_text_result_length: 262144,
              max_voice_result_length: 262144,
            },
            response_timeout_secs: 5,
            assignments: [
              {
                source: 'response',
                dynamic_variable: 'test-value',
                value_path: 'test-value',
                sanitize: true,
                preserve_native_type: true,
              },
            ],
            input_overrides: { key: { constant_value: 'test-value', source: 'constant' } },
            response_mocks: [
              {
                parameter_conditions: [
                  { eval: { type: 'llm', description: 'test-value' }, path: 'test-value' },
                ],
                mock_result: 'test-value',
                is_error: true,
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

    const service = new ToolConfigsClient({ baseUrl } as BaseClientOptions);
    const result = await service.get('test-value', 'test-value');

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(result).toEqual({
      toolName: 'test-value',
      forcePreToolSpeech: true,
      preToolSpeech: 'auto',
      disableInterruptions: true,
      interruptionMode: 'allow',
      toolCallSound: 'typing',
      toolCallSoundBehavior: 'auto',
      executionMode: 'immediate',
      largeResultHandling: {
        enabled: true,
        maxTextResultLength: 262144,
        maxVoiceResultLength: 262144,
      },
      responseTimeoutSecs: 5,
      assignments: [
        {
          source: 'response',
          dynamicVariable: 'test-value',
          valuePath: 'test-value',
          sanitize: true,
          preserveNativeType: true,
        },
      ],
      inputOverrides: { key: { constantValue: 'test-value', source: 'constant' } },
      responseMocks: [
        {
          parameterConditions: [
            { eval: { type: 'llm', description: 'test-value' }, path: 'test-value' },
          ],
          mockResult: 'test-value',
          isError: true,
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

    const service = new ToolConfigsClient({ baseUrl } as BaseClientOptions);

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
            config: {
              approval_policy: 'auto_approve_all',
              tool_approval_hashes: [{ tool_name: 'test-value', tool_hash: 'test-value' }],
              transport: 'SSE',
              url: 'test-value',
              secret_token: { secret_id: 'test-value' },
              request_headers: { key: 'test-value' },
              request_meta: { key: 'test-value' },
              auth_connection: { auth_connection_id: 'test-value' },
              name: 'test-value',
              description: 'test-value',
              force_pre_tool_speech: true,
              pre_tool_speech: 'auto',
              disable_interruptions: true,
              interruption_mode: 'allow',
              tool_call_sound: 'typing',
              tool_call_sound_behavior: 'auto',
              execution_mode: 'immediate',
              large_result_handling: {
                enabled: true,
                max_text_result_length: 262144,
                max_voice_result_length: 262144,
              },
              response_timeout_secs: 5,
              tool_config_overrides: [
                {
                  tool_name: 'test-value',
                  force_pre_tool_speech: true,
                  disable_interruptions: true,
                  response_timeout_secs: 5,
                },
              ],
              disable_compression: true,
            },
            access_info: {
              is_creator: true,
              creator_name: 'test-value',
              creator_email: 'test-value',
              role: 'admin',
              anonymous_access_level_override: 'admin',
              access_source: 'creator',
            },
            dependent_agents: [
              {
                referenced_resource_ids: ['test-value'],
                id: 'test-value',
                name: 'test-value',
                created_at_unix_secs: 1,
                access_level: 'admin',
                type: 'available',
              },
            ],
            metadata: { created_at: 1, owner_user_id: 'test-value' },
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new ToolConfigsClient({ baseUrl } as BaseClientOptions);
    const result = await service.update('test-value', 'test-value', {
      ...{
        forcePreToolSpeech: true,
        preToolSpeech: 'auto',
        disableInterruptions: true,
        interruptionMode: 'allow',
        toolCallSound: 'typing',
        toolCallSoundBehavior: 'auto',
        executionMode: 'immediate',
        largeResultHandling: {
          enabled: true,
          maxTextResultLength: 262144,
          maxVoiceResultLength: 262144,
        },
        responseTimeoutSecs: 5,
        assignments: [
          {
            source: 'response',
            dynamicVariable: 'test-value',
            valuePath: 'test-value',
            sanitize: true,
            preserveNativeType: true,
          },
        ],
        inputOverrides: { key: { constantValue: 'test-value', source: 'constant' } },
        responseMocks: [
          {
            parameterConditions: [
              { eval: { type: 'llm', description: 'test-value' }, path: 'test-value' },
            ],
            mockResult: 'test-value',
            isError: true,
          },
        ],
      },
      environment: 'test-value',
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('PATCH');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(parsedUrl.searchParams.get('environment')).toBe('test-value');
    expect(JSON.parse(init.body as string)).toEqual({
      force_pre_tool_speech: true,
      pre_tool_speech: 'auto',
      disable_interruptions: true,
      interruption_mode: 'allow',
      tool_call_sound: 'typing',
      tool_call_sound_behavior: 'auto',
      execution_mode: 'immediate',
      large_result_handling: {
        enabled: true,
        max_text_result_length: 262144,
        max_voice_result_length: 262144,
      },
      response_timeout_secs: 5,
      assignments: [
        {
          source: 'response',
          dynamic_variable: 'test-value',
          value_path: 'test-value',
          sanitize: true,
          preserve_native_type: true,
        },
      ],
      input_overrides: { key: { constant_value: 'test-value', source: 'constant' } },
      response_mocks: [
        {
          parameter_conditions: [
            { eval: { type: 'llm', description: 'test-value' }, path: 'test-value' },
          ],
          mock_result: 'test-value',
          is_error: true,
        },
      ],
    });
    expect(result).toEqual({
      id: 'test-value',
      config: {
        approvalPolicy: 'auto_approve_all',
        toolApprovalHashes: [{ toolName: 'test-value', toolHash: 'test-value' }],
        transport: 'SSE',
        url: 'test-value',
        secretToken: { secretId: 'test-value' },
        requestHeaders: { key: 'test-value' },
        requestMeta: { key: 'test-value' },
        authConnection: { authConnectionId: 'test-value' },
        name: 'test-value',
        description: 'test-value',
        forcePreToolSpeech: true,
        preToolSpeech: 'auto',
        disableInterruptions: true,
        interruptionMode: 'allow',
        toolCallSound: 'typing',
        toolCallSoundBehavior: 'auto',
        executionMode: 'immediate',
        largeResultHandling: {
          enabled: true,
          maxTextResultLength: 262144,
          maxVoiceResultLength: 262144,
        },
        responseTimeoutSecs: 5,
        toolConfigOverrides: [
          {
            toolName: 'test-value',
            forcePreToolSpeech: true,
            disableInterruptions: true,
            responseTimeoutSecs: 5,
          },
        ],
        disableCompression: true,
      },
      accessInfo: {
        isCreator: true,
        creatorName: 'test-value',
        creatorEmail: 'test-value',
        role: 'admin',
        anonymousAccessLevelOverride: 'admin',
        accessSource: 'creator',
      },
      dependentAgents: [
        {
          referencedResourceIds: ['test-value'],
          id: 'test-value',
          name: 'test-value',
          createdAtUnixSecs: 1,
          accessLevel: 'admin',
          type: 'available',
        },
      ],
      metadata: { createdAt: 1, ownerUserId: 'test-value' },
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

    const service = new ToolConfigsClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.update('test-value', 'test-value', {
        ...{
          forcePreToolSpeech: true,
          preToolSpeech: 'auto',
          disableInterruptions: true,
          interruptionMode: 'allow',
          toolCallSound: 'typing',
          toolCallSoundBehavior: 'auto',
          executionMode: 'immediate',
          largeResultHandling: {
            enabled: true,
            maxTextResultLength: 262144,
            maxVoiceResultLength: 262144,
          },
          responseTimeoutSecs: 5,
          assignments: [
            {
              source: 'response',
              dynamicVariable: 'test-value',
              valuePath: 'test-value',
              sanitize: true,
              preserveNativeType: true,
            },
          ],
          inputOverrides: { key: { constantValue: 'test-value', source: 'constant' } },
          responseMocks: [
            {
              parameterConditions: [
                { eval: { type: 'llm', description: 'test-value' }, path: 'test-value' },
              ],
              mockResult: 'test-value',
              isError: true,
            },
          ],
        },
        environment: 'test-value',
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.update('test-value', 'test-value', {
        ...{
          forcePreToolSpeech: true,
          preToolSpeech: 'auto',
          disableInterruptions: true,
          interruptionMode: 'allow',
          toolCallSound: 'typing',
          toolCallSoundBehavior: 'auto',
          executionMode: 'immediate',
          largeResultHandling: {
            enabled: true,
            maxTextResultLength: 262144,
            maxVoiceResultLength: 262144,
          },
          responseTimeoutSecs: 5,
          assignments: [
            {
              source: 'response',
              dynamicVariable: 'test-value',
              valuePath: 'test-value',
              sanitize: true,
              preserveNativeType: true,
            },
          ],
          inputOverrides: { key: { constantValue: 'test-value', source: 'constant' } },
          responseMocks: [
            {
              parameterConditions: [
                { eval: { type: 'llm', description: 'test-value' }, path: 'test-value' },
              ],
              mockResult: 'test-value',
              isError: true,
            },
          ],
        },
        environment: 'test-value',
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
        return new Response(
          JSON.stringify({
            id: 'test-value',
            config: {
              approval_policy: 'auto_approve_all',
              tool_approval_hashes: [{ tool_name: 'test-value', tool_hash: 'test-value' }],
              transport: 'SSE',
              url: 'test-value',
              secret_token: { secret_id: 'test-value' },
              request_headers: { key: 'test-value' },
              request_meta: { key: 'test-value' },
              auth_connection: { auth_connection_id: 'test-value' },
              name: 'test-value',
              description: 'test-value',
              force_pre_tool_speech: true,
              pre_tool_speech: 'auto',
              disable_interruptions: true,
              interruption_mode: 'allow',
              tool_call_sound: 'typing',
              tool_call_sound_behavior: 'auto',
              execution_mode: 'immediate',
              large_result_handling: {
                enabled: true,
                max_text_result_length: 262144,
                max_voice_result_length: 262144,
              },
              response_timeout_secs: 5,
              tool_config_overrides: [
                {
                  tool_name: 'test-value',
                  force_pre_tool_speech: true,
                  disable_interruptions: true,
                  response_timeout_secs: 5,
                },
              ],
              disable_compression: true,
            },
            access_info: {
              is_creator: true,
              creator_name: 'test-value',
              creator_email: 'test-value',
              role: 'admin',
              anonymous_access_level_override: 'admin',
              access_source: 'creator',
            },
            dependent_agents: [
              {
                referenced_resource_ids: ['test-value'],
                id: 'test-value',
                name: 'test-value',
                created_at_unix_secs: 1,
                access_level: 'admin',
                type: 'available',
              },
            ],
            metadata: { created_at: 1, owner_user_id: 'test-value' },
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new ToolConfigsClient({ baseUrl } as BaseClientOptions);
    const result = await service.delete('test-value', 'test-value');

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('DELETE');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(result).toEqual({
      id: 'test-value',
      config: {
        approvalPolicy: 'auto_approve_all',
        toolApprovalHashes: [{ toolName: 'test-value', toolHash: 'test-value' }],
        transport: 'SSE',
        url: 'test-value',
        secretToken: { secretId: 'test-value' },
        requestHeaders: { key: 'test-value' },
        requestMeta: { key: 'test-value' },
        authConnection: { authConnectionId: 'test-value' },
        name: 'test-value',
        description: 'test-value',
        forcePreToolSpeech: true,
        preToolSpeech: 'auto',
        disableInterruptions: true,
        interruptionMode: 'allow',
        toolCallSound: 'typing',
        toolCallSoundBehavior: 'auto',
        executionMode: 'immediate',
        largeResultHandling: {
          enabled: true,
          maxTextResultLength: 262144,
          maxVoiceResultLength: 262144,
        },
        responseTimeoutSecs: 5,
        toolConfigOverrides: [
          {
            toolName: 'test-value',
            forcePreToolSpeech: true,
            disableInterruptions: true,
            responseTimeoutSecs: 5,
          },
        ],
        disableCompression: true,
      },
      accessInfo: {
        isCreator: true,
        creatorName: 'test-value',
        creatorEmail: 'test-value',
        role: 'admin',
        anonymousAccessLevelOverride: 'admin',
        accessSource: 'creator',
      },
      dependentAgents: [
        {
          referencedResourceIds: ['test-value'],
          id: 'test-value',
          name: 'test-value',
          createdAtUnixSecs: 1,
          accessLevel: 'admin',
          type: 'available',
        },
      ],
      metadata: { createdAt: 1, ownerUserId: 'test-value' },
    });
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

    const service = new ToolConfigsClient({ baseUrl } as BaseClientOptions);

    await expect(service.delete('test-value', 'test-value')).rejects.toBeInstanceOf(
      UnprocessableEntityError,
    );
    await expect(service.delete('test-value', 'test-value')).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });
});
