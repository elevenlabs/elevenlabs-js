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
import { ReceptionistsClient } from '../../../../../../../../src/api/resources/reception/resources/receptionists/client/Client';
import type { BaseClientOptions } from '../../../../../../../../src/http/types';
import { UnprocessableEntityError } from '../../../../../../../../src/api/errors/UnprocessableEntityError';

const baseUrl = 'https://wire-test.example.com';

describe('ReceptionistsClient (wire)', () => {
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
          JSON.stringify([
            {
              agent_id: 'test-value',
              config: {
                additional_instructions: 'test-value',
                tone_traits: ['test-value'],
                details_to_collect: ['test-value'],
                llm: 'gpt-4o-mini',
                reasoning_effort: 'none',
                disable_rag: true,
                background_voice_detection: true,
                turn_eagerness: 'patient',
                voice_id: 'test-value',
                language: 'test-value',
                additional_languages: ['test-value'],
                first_message: 'test-value',
                first_message_mode: 'interruptible',
                enable_end_call_tool: true,
                enable_skip_turn_tool: true,
                enable_play_keypad_touch_tone_tool: true,
                agent_rules: [
                  {
                    title: 'test-value',
                    description: 'test-value',
                    id: 'test-value',
                    created_at_unix: 1,
                    updated_at_unix: 1,
                  },
                ],
                transfer_rules: [
                  {
                    label: 'test-value',
                    phone_number: 'test-value',
                    condition: 'test-value',
                    post_dial_digits: 'test-value',
                    id: 'test-value',
                    created_at_unix: 1,
                    updated_at_unix: 1,
                  },
                ],
                hide_caller_number_on_transfers: true,
                record_after_transfers: true,
                procedures: [
                  {
                    name: 'test-value',
                    trigger: 'test-value',
                    body: 'test-value',
                    id: 'test-value',
                    created_at_unix: 1,
                    updated_at_unix: 1,
                    source_key: 'test-value',
                  },
                ],
                enable_secure_mode: true,
                enable_spam_protection: true,
              },
              deactivated_at_unix: 1,
              deactivation_reason: 'tier_downgrade',
              name: 'test-value',
              agent_exists: true,
              is_transfer_allowed: true,
              widget: {
                orb_color_1: 'test-value',
                orb_color_2: 'test-value',
                variant: 'tiny',
                placement: 'top-left',
                dismissible: true,
                main_label: 'test-value',
                start_call: 'test-value',
              },
              is_active: true,
            },
          ]),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new ReceptionistsClient({ baseUrl } as BaseClientOptions);
    const result = await service.list({ xiWorkspaceId: 'test-value' });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    const headers = init.headers as Record<string, string>;
    expect(headers['xi-workspace-id']).toBe('test-value');
    expect(result).toEqual([
      {
        agentId: 'test-value',
        config: {
          additionalInstructions: 'test-value',
          toneTraits: ['test-value'],
          detailsToCollect: ['test-value'],
          llm: 'gpt-4o-mini',
          reasoningEffort: 'none',
          disableRag: true,
          backgroundVoiceDetection: true,
          turnEagerness: 'patient',
          voiceId: 'test-value',
          language: 'test-value',
          additionalLanguages: ['test-value'],
          firstMessage: 'test-value',
          firstMessageMode: 'interruptible',
          enableEndCallTool: true,
          enableSkipTurnTool: true,
          enablePlayKeypadTouchToneTool: true,
          agentRules: [
            {
              title: 'test-value',
              description: 'test-value',
              id: 'test-value',
              createdAtUnix: 1,
              updatedAtUnix: 1,
            },
          ],
          transferRules: [
            {
              label: 'test-value',
              phoneNumber: 'test-value',
              condition: 'test-value',
              postDialDigits: 'test-value',
              id: 'test-value',
              createdAtUnix: 1,
              updatedAtUnix: 1,
            },
          ],
          hideCallerNumberOnTransfers: true,
          recordAfterTransfers: true,
          procedures: [
            {
              name: 'test-value',
              trigger: 'test-value',
              body: 'test-value',
              id: 'test-value',
              createdAtUnix: 1,
              updatedAtUnix: 1,
              sourceKey: 'test-value',
            },
          ],
          enableSecureMode: true,
          enableSpamProtection: true,
        },
        deactivatedAtUnix: 1,
        deactivationReason: 'tier_downgrade',
        name: 'test-value',
        agentExists: true,
        isTransferAllowed: true,
        widget: {
          orbColor1: 'test-value',
          orbColor2: 'test-value',
          variant: 'tiny',
          placement: 'top-left',
          dismissible: true,
          mainLabel: 'test-value',
          startCall: 'test-value',
        },
        isActive: true,
      },
    ]);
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

    const service = new ReceptionistsClient({ baseUrl } as BaseClientOptions);

    await expect(service.list({ xiWorkspaceId: 'test-value' })).rejects.toBeInstanceOf(
      UnprocessableEntityError,
    );
    await expect(service.list({ xiWorkspaceId: 'test-value' })).rejects.toMatchObject({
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
            config: {
              additional_instructions: 'test-value',
              tone_traits: ['test-value'],
              details_to_collect: ['test-value'],
              llm: 'gpt-4o-mini',
              reasoning_effort: 'none',
              disable_rag: true,
              background_voice_detection: true,
              turn_eagerness: 'patient',
              voice_id: 'test-value',
              language: 'test-value',
              additional_languages: ['test-value'],
              first_message: 'test-value',
              first_message_mode: 'interruptible',
              enable_end_call_tool: true,
              enable_skip_turn_tool: true,
              enable_play_keypad_touch_tone_tool: true,
              agent_rules: [
                {
                  title: 'test-value',
                  description: 'test-value',
                  id: 'test-value',
                  created_at_unix: 1,
                  updated_at_unix: 1,
                },
              ],
              transfer_rules: [
                {
                  label: 'test-value',
                  phone_number: 'test-value',
                  condition: 'test-value',
                  post_dial_digits: 'test-value',
                  id: 'test-value',
                  created_at_unix: 1,
                  updated_at_unix: 1,
                },
              ],
              hide_caller_number_on_transfers: true,
              record_after_transfers: true,
              procedures: [
                {
                  name: 'test-value',
                  trigger: 'test-value',
                  body: 'test-value',
                  id: 'test-value',
                  created_at_unix: 1,
                  updated_at_unix: 1,
                  source_key: 'test-value',
                },
              ],
              enable_secure_mode: true,
              enable_spam_protection: true,
            },
            deactivated_at_unix: 1,
            deactivation_reason: 'tier_downgrade',
            name: 'test-value',
            agent_exists: true,
            is_transfer_allowed: true,
            widget: {
              orb_color_1: 'test-value',
              orb_color_2: 'test-value',
              variant: 'tiny',
              placement: 'top-left',
              dismissible: true,
              main_label: 'test-value',
              start_call: 'test-value',
            },
            is_active: true,
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new ReceptionistsClient({ baseUrl } as BaseClientOptions);
    const result = await service.update('test-value', {
      ...{
        config: {
          additionalInstructions: 'test-value',
          toneTraits: ['test-value'],
          detailsToCollect: ['test-value'],
          llm: 'gpt-4o-mini',
          reasoningEffort: 'none',
          disableRag: true,
          backgroundVoiceDetection: true,
          turnEagerness: 'patient',
          voiceId: 'test-value',
          language: 'test-value',
          additionalLanguages: ['test-value'],
          firstMessage: 'test-value',
          firstMessageMode: 'interruptible',
          enableEndCallTool: true,
          enableSkipTurnTool: true,
          enablePlayKeypadTouchToneTool: true,
          hideCallerNumberOnTransfers: true,
          recordAfterTransfers: true,
          enableSecureMode: true,
          enableSpamProtection: true,
        },
        name: 'test-value',
        widget: {
          orbColor1: 'test-value',
          orbColor2: 'test-value',
          variant: 'tiny',
          placement: 'top-left',
          dismissible: true,
          mainLabel: 'test-value',
          startCall: 'test-value',
        },
      },
      xiWorkspaceId: 'test-value',
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('PATCH');
    expect(parsedUrl.pathname).toContain('test-value');
    const headers = init.headers as Record<string, string>;
    expect(headers['xi-workspace-id']).toBe('test-value');
    expect(JSON.parse(init.body as string)).toEqual({
      config: {
        additional_instructions: 'test-value',
        tone_traits: ['test-value'],
        details_to_collect: ['test-value'],
        llm: 'gpt-4o-mini',
        reasoning_effort: 'none',
        disable_rag: true,
        background_voice_detection: true,
        turn_eagerness: 'patient',
        voice_id: 'test-value',
        language: 'test-value',
        additional_languages: ['test-value'],
        first_message: 'test-value',
        first_message_mode: 'interruptible',
        enable_end_call_tool: true,
        enable_skip_turn_tool: true,
        enable_play_keypad_touch_tone_tool: true,
        hide_caller_number_on_transfers: true,
        record_after_transfers: true,
        enable_secure_mode: true,
        enable_spam_protection: true,
      },
      name: 'test-value',
      widget: {
        orb_color_1: 'test-value',
        orb_color_2: 'test-value',
        variant: 'tiny',
        placement: 'top-left',
        dismissible: true,
        main_label: 'test-value',
        start_call: 'test-value',
      },
    });
    expect(result).toEqual({
      agentId: 'test-value',
      config: {
        additionalInstructions: 'test-value',
        toneTraits: ['test-value'],
        detailsToCollect: ['test-value'],
        llm: 'gpt-4o-mini',
        reasoningEffort: 'none',
        disableRag: true,
        backgroundVoiceDetection: true,
        turnEagerness: 'patient',
        voiceId: 'test-value',
        language: 'test-value',
        additionalLanguages: ['test-value'],
        firstMessage: 'test-value',
        firstMessageMode: 'interruptible',
        enableEndCallTool: true,
        enableSkipTurnTool: true,
        enablePlayKeypadTouchToneTool: true,
        agentRules: [
          {
            title: 'test-value',
            description: 'test-value',
            id: 'test-value',
            createdAtUnix: 1,
            updatedAtUnix: 1,
          },
        ],
        transferRules: [
          {
            label: 'test-value',
            phoneNumber: 'test-value',
            condition: 'test-value',
            postDialDigits: 'test-value',
            id: 'test-value',
            createdAtUnix: 1,
            updatedAtUnix: 1,
          },
        ],
        hideCallerNumberOnTransfers: true,
        recordAfterTransfers: true,
        procedures: [
          {
            name: 'test-value',
            trigger: 'test-value',
            body: 'test-value',
            id: 'test-value',
            createdAtUnix: 1,
            updatedAtUnix: 1,
            sourceKey: 'test-value',
          },
        ],
        enableSecureMode: true,
        enableSpamProtection: true,
      },
      deactivatedAtUnix: 1,
      deactivationReason: 'tier_downgrade',
      name: 'test-value',
      agentExists: true,
      isTransferAllowed: true,
      widget: {
        orbColor1: 'test-value',
        orbColor2: 'test-value',
        variant: 'tiny',
        placement: 'top-left',
        dismissible: true,
        mainLabel: 'test-value',
        startCall: 'test-value',
      },
      isActive: true,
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

    const service = new ReceptionistsClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.update('test-value', {
        ...{
          config: {
            additionalInstructions: 'test-value',
            toneTraits: ['test-value'],
            detailsToCollect: ['test-value'],
            llm: 'gpt-4o-mini',
            reasoningEffort: 'none',
            disableRag: true,
            backgroundVoiceDetection: true,
            turnEagerness: 'patient',
            voiceId: 'test-value',
            language: 'test-value',
            additionalLanguages: ['test-value'],
            firstMessage: 'test-value',
            firstMessageMode: 'interruptible',
            enableEndCallTool: true,
            enableSkipTurnTool: true,
            enablePlayKeypadTouchToneTool: true,
            hideCallerNumberOnTransfers: true,
            recordAfterTransfers: true,
            enableSecureMode: true,
            enableSpamProtection: true,
          },
          name: 'test-value',
          widget: {
            orbColor1: 'test-value',
            orbColor2: 'test-value',
            variant: 'tiny',
            placement: 'top-left',
            dismissible: true,
            mainLabel: 'test-value',
            startCall: 'test-value',
          },
        },
        xiWorkspaceId: 'test-value',
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.update('test-value', {
        ...{
          config: {
            additionalInstructions: 'test-value',
            toneTraits: ['test-value'],
            detailsToCollect: ['test-value'],
            llm: 'gpt-4o-mini',
            reasoningEffort: 'none',
            disableRag: true,
            backgroundVoiceDetection: true,
            turnEagerness: 'patient',
            voiceId: 'test-value',
            language: 'test-value',
            additionalLanguages: ['test-value'],
            firstMessage: 'test-value',
            firstMessageMode: 'interruptible',
            enableEndCallTool: true,
            enableSkipTurnTool: true,
            enablePlayKeypadTouchToneTool: true,
            hideCallerNumberOnTransfers: true,
            recordAfterTransfers: true,
            enableSecureMode: true,
            enableSpamProtection: true,
          },
          name: 'test-value',
          widget: {
            orbColor1: 'test-value',
            orbColor2: 'test-value',
            variant: 'tiny',
            placement: 'top-left',
            dismissible: true,
            mainLabel: 'test-value',
            startCall: 'test-value',
          },
        },
        xiWorkspaceId: 'test-value',
      }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('activate sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            agent_id: 'test-value',
            config: {
              additional_instructions: 'test-value',
              tone_traits: ['test-value'],
              details_to_collect: ['test-value'],
              llm: 'gpt-4o-mini',
              reasoning_effort: 'none',
              disable_rag: true,
              background_voice_detection: true,
              turn_eagerness: 'patient',
              voice_id: 'test-value',
              language: 'test-value',
              additional_languages: ['test-value'],
              first_message: 'test-value',
              first_message_mode: 'interruptible',
              enable_end_call_tool: true,
              enable_skip_turn_tool: true,
              enable_play_keypad_touch_tone_tool: true,
              agent_rules: [
                {
                  title: 'test-value',
                  description: 'test-value',
                  id: 'test-value',
                  created_at_unix: 1,
                  updated_at_unix: 1,
                },
              ],
              transfer_rules: [
                {
                  label: 'test-value',
                  phone_number: 'test-value',
                  condition: 'test-value',
                  post_dial_digits: 'test-value',
                  id: 'test-value',
                  created_at_unix: 1,
                  updated_at_unix: 1,
                },
              ],
              hide_caller_number_on_transfers: true,
              record_after_transfers: true,
              procedures: [
                {
                  name: 'test-value',
                  trigger: 'test-value',
                  body: 'test-value',
                  id: 'test-value',
                  created_at_unix: 1,
                  updated_at_unix: 1,
                  source_key: 'test-value',
                },
              ],
              enable_secure_mode: true,
              enable_spam_protection: true,
            },
            deactivated_at_unix: 1,
            deactivation_reason: 'tier_downgrade',
            name: 'test-value',
            agent_exists: true,
            is_transfer_allowed: true,
            widget: {
              orb_color_1: 'test-value',
              orb_color_2: 'test-value',
              variant: 'tiny',
              placement: 'top-left',
              dismissible: true,
              main_label: 'test-value',
              start_call: 'test-value',
            },
            is_active: true,
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new ReceptionistsClient({ baseUrl } as BaseClientOptions);
    const result = await service.activate('test-value', { xiWorkspaceId: 'test-value' });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(parsedUrl.pathname).toContain('test-value');
    const headers = init.headers as Record<string, string>;
    expect(headers['xi-workspace-id']).toBe('test-value');
    expect(result).toEqual({
      agentId: 'test-value',
      config: {
        additionalInstructions: 'test-value',
        toneTraits: ['test-value'],
        detailsToCollect: ['test-value'],
        llm: 'gpt-4o-mini',
        reasoningEffort: 'none',
        disableRag: true,
        backgroundVoiceDetection: true,
        turnEagerness: 'patient',
        voiceId: 'test-value',
        language: 'test-value',
        additionalLanguages: ['test-value'],
        firstMessage: 'test-value',
        firstMessageMode: 'interruptible',
        enableEndCallTool: true,
        enableSkipTurnTool: true,
        enablePlayKeypadTouchToneTool: true,
        agentRules: [
          {
            title: 'test-value',
            description: 'test-value',
            id: 'test-value',
            createdAtUnix: 1,
            updatedAtUnix: 1,
          },
        ],
        transferRules: [
          {
            label: 'test-value',
            phoneNumber: 'test-value',
            condition: 'test-value',
            postDialDigits: 'test-value',
            id: 'test-value',
            createdAtUnix: 1,
            updatedAtUnix: 1,
          },
        ],
        hideCallerNumberOnTransfers: true,
        recordAfterTransfers: true,
        procedures: [
          {
            name: 'test-value',
            trigger: 'test-value',
            body: 'test-value',
            id: 'test-value',
            createdAtUnix: 1,
            updatedAtUnix: 1,
            sourceKey: 'test-value',
          },
        ],
        enableSecureMode: true,
        enableSpamProtection: true,
      },
      deactivatedAtUnix: 1,
      deactivationReason: 'tier_downgrade',
      name: 'test-value',
      agentExists: true,
      isTransferAllowed: true,
      widget: {
        orbColor1: 'test-value',
        orbColor2: 'test-value',
        variant: 'tiny',
        placement: 'top-left',
        dismissible: true,
        mainLabel: 'test-value',
        startCall: 'test-value',
      },
      isActive: true,
    });
  });

  it('activate decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new ReceptionistsClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.activate('test-value', { xiWorkspaceId: 'test-value' }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.activate('test-value', { xiWorkspaceId: 'test-value' }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });
});
