import { describe, it, expect } from '@jest/globals';
import {
  systemToolConfigInputParams,
  systemToolConfigInputParamsRequest,
  systemToolConfigInputParamsResponse,
} from '../../../../src/api/types/SystemToolConfigInputParams';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('SystemToolConfigInputParams', () => {
  it('accepts branch: EndCallToolConfig', () => {
    const value = { systemToolType: 'end_call' } as never;
    expect(() =>
      systemToolConfigInputParamsResponse.parseOrThrow(
        systemToolConfigInputParamsRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: LanguageDetectionToolConfig', () => {
    const value = { onlyAtConversationStart: true, systemToolType: 'language_detection' } as never;
    expect(() =>
      systemToolConfigInputParamsResponse.parseOrThrow(
        systemToolConfigInputParamsRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: TransferToAgentToolConfigInput', () => {
    const value = {
      transfers: [
        {
          agentId: 'test-value',
          branchId: 'test-value',
          nodeId: 'test-value',
          condition: 'test-value',
          delayMs: 1,
          transferMessage: 'test-value',
          enableTransferredAgentFirstMessage: true,
          isWorkflowNodeTransfer: true,
          preserveClientTtsOverrides: true,
          preserveVoiceSettings: true,
        },
      ],
      systemToolType: 'transfer_to_agent',
    } as never;
    expect(() =>
      systemToolConfigInputParamsResponse.parseOrThrow(
        systemToolConfigInputParamsRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: TransferToNumberToolConfigInput', () => {
    const value = {
      transfers: [
        {
          transferDestination: { phoneNumber: 'test-value', type: 'phone' },
          sipReferPlayDialtone: true,
          phoneNumber: 'test-value',
          condition: 'test-value',
        },
      ],
      transferRules: [
        {
          providerConfigs: [
            {
              config: {
                transferDestination: { destination: 'test-value', type: 'phone' },
                type: 'twilio_warm_conference_transfer',
              },
              type: 'twilio',
            },
          ],
          condition: 'test-value',
        },
      ],
      enableClientMessage: true,
      systemToolType: 'transfer_to_number',
    } as never;
    expect(() =>
      systemToolConfigInputParamsResponse.parseOrThrow(
        systemToolConfigInputParamsRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: SkipTurnToolConfig', () => {
    const value = { waitTimeoutSecs: 1, systemToolType: 'skip_turn' } as never;
    expect(() =>
      systemToolConfigInputParamsResponse.parseOrThrow(
        systemToolConfigInputParamsRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: PlayDtmfToolConfig', () => {
    const value = {
      useOutOfBandDtmf: true,
      suppressTurnAfterDtmf: true,
      systemToolType: 'play_keypad_touch_tone',
    } as never;
    expect(() =>
      systemToolConfigInputParamsResponse.parseOrThrow(
        systemToolConfigInputParamsRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: VoicemailDetectionToolConfig', () => {
    const value = {
      voicemailMessage: 'test-value',
      followUpToolId: 'test-value',
      systemToolType: 'voicemail_detection',
    } as never;
    expect(() =>
      systemToolConfigInputParamsResponse.parseOrThrow(
        systemToolConfigInputParamsRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: UpdateStateToolConfigInput', () => {
    const value = {
      updates: [
        {
          variableName: 'test-value',
          expression: { value: 'test-value', type: 'string_literal' },
          required: true,
        },
      ],
      systemToolType: 'update_state',
    } as never;
    expect(() =>
      systemToolConfigInputParamsResponse.parseOrThrow(
        systemToolConfigInputParamsRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: KnowledgeBaseRagToolConfig', () => {
    const value = { systemToolType: 'knowledge_base_rag' } as never;
    expect(() =>
      systemToolConfigInputParamsResponse.parseOrThrow(
        systemToolConfigInputParamsRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: KnowledgeBaseToolConfig', () => {
    const value = { enabledStrategies: ['cat'], systemToolType: 'knowledge_base' } as never;
    expect(() =>
      systemToolConfigInputParamsResponse.parseOrThrow(
        systemToolConfigInputParamsRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: StartProcedureToolConfig', () => {
    const value = {
      procedures: { key: { procedureId: 'test-value', versionId: 'test-value' } },
      systemToolType: 'start_procedure',
    } as never;
    expect(() =>
      systemToolConfigInputParamsResponse.parseOrThrow(
        systemToolConfigInputParamsRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: EndProcedureToolConfig', () => {
    const value = {
      procedures: { key: { procedureId: 'test-value', versionId: 'test-value' } },
      completionBehavior: 'continue',
      systemToolType: 'end_procedure',
    } as never;
    expect(() =>
      systemToolConfigInputParamsResponse.parseOrThrow(
        systemToolConfigInputParamsRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
});
