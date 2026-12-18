import { describe, it, expect } from '@jest/globals';
import {
  conversationInitiationClientData,
  conversationInitiationClientDataRequest,
  conversationInitiationClientDataResponse,
} from '../../../../src/api/types/ConversationInitiationClientData';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ConversationInitiationClientData', () => {
  it('round-trips fully populated', () => {
    const value = {
      conversationConfigOverride: {
        asr: { keywords: ['test-value'] },
        turn: { noisyEnvironmentMessage: 'test-value' },
        tts: {
          voiceId: 'test-value',
          stability: 1,
          speed: 1,
          similarityBoost: 1,
          cloneStrength: 1,
          gainDb: 1,
        },
        conversation: { textOnly: true, maxDurationSeconds: 1 },
        agent: {
          firstMessage: 'test-value',
          language: 'test-value',
          maxConversationDurationMessage: 'test-value',
        },
      },
      customLlmExtraBody: { key: {} },
      userId: 'test-value',
      sourceInfo: { source: 'unknown', version: 'test-value' },
      branchId: 'test-value',
      environment: 'test-value',
      startingWorkflowNodeId: 'test-value',
      procedureIds: ['test-value'],
      startProcedureIds: ['test-value'],
      dynamicVariables: { key: {} },
      type: 'conversation_initiation_client_data',
    } as never;
    const wire = conversationInitiationClientDataRequest.jsonOrThrow(value);
    const roundTripped = conversationInitiationClientDataResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit conversationConfigOverride', () => {
    const value = {
      customLlmExtraBody: { key: {} },
      userId: 'test-value',
      sourceInfo: { source: 'unknown', version: 'test-value' },
      branchId: 'test-value',
      environment: 'test-value',
      startingWorkflowNodeId: 'test-value',
      procedureIds: ['test-value'],
      startProcedureIds: ['test-value'],
      dynamicVariables: { key: {} },
      type: 'conversation_initiation_client_data',
    } as never;
    const wire = conversationInitiationClientDataRequest.jsonOrThrow(value);
    const roundTripped = conversationInitiationClientDataResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit customLlmExtraBody', () => {
    const value = {
      conversationConfigOverride: {
        asr: { keywords: ['test-value'] },
        turn: { noisyEnvironmentMessage: 'test-value' },
        tts: {
          voiceId: 'test-value',
          stability: 1,
          speed: 1,
          similarityBoost: 1,
          cloneStrength: 1,
          gainDb: 1,
        },
        conversation: { textOnly: true, maxDurationSeconds: 1 },
        agent: {
          firstMessage: 'test-value',
          language: 'test-value',
          maxConversationDurationMessage: 'test-value',
        },
      },
      userId: 'test-value',
      sourceInfo: { source: 'unknown', version: 'test-value' },
      branchId: 'test-value',
      environment: 'test-value',
      startingWorkflowNodeId: 'test-value',
      procedureIds: ['test-value'],
      startProcedureIds: ['test-value'],
      dynamicVariables: { key: {} },
      type: 'conversation_initiation_client_data',
    } as never;
    const wire = conversationInitiationClientDataRequest.jsonOrThrow(value);
    const roundTripped = conversationInitiationClientDataResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit userId', () => {
    const value = {
      conversationConfigOverride: {
        asr: { keywords: ['test-value'] },
        turn: { noisyEnvironmentMessage: 'test-value' },
        tts: {
          voiceId: 'test-value',
          stability: 1,
          speed: 1,
          similarityBoost: 1,
          cloneStrength: 1,
          gainDb: 1,
        },
        conversation: { textOnly: true, maxDurationSeconds: 1 },
        agent: {
          firstMessage: 'test-value',
          language: 'test-value',
          maxConversationDurationMessage: 'test-value',
        },
      },
      customLlmExtraBody: { key: {} },
      sourceInfo: { source: 'unknown', version: 'test-value' },
      branchId: 'test-value',
      environment: 'test-value',
      startingWorkflowNodeId: 'test-value',
      procedureIds: ['test-value'],
      startProcedureIds: ['test-value'],
      dynamicVariables: { key: {} },
      type: 'conversation_initiation_client_data',
    } as never;
    const wire = conversationInitiationClientDataRequest.jsonOrThrow(value);
    const roundTripped = conversationInitiationClientDataResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit sourceInfo', () => {
    const value = {
      conversationConfigOverride: {
        asr: { keywords: ['test-value'] },
        turn: { noisyEnvironmentMessage: 'test-value' },
        tts: {
          voiceId: 'test-value',
          stability: 1,
          speed: 1,
          similarityBoost: 1,
          cloneStrength: 1,
          gainDb: 1,
        },
        conversation: { textOnly: true, maxDurationSeconds: 1 },
        agent: {
          firstMessage: 'test-value',
          language: 'test-value',
          maxConversationDurationMessage: 'test-value',
        },
      },
      customLlmExtraBody: { key: {} },
      userId: 'test-value',
      branchId: 'test-value',
      environment: 'test-value',
      startingWorkflowNodeId: 'test-value',
      procedureIds: ['test-value'],
      startProcedureIds: ['test-value'],
      dynamicVariables: { key: {} },
      type: 'conversation_initiation_client_data',
    } as never;
    const wire = conversationInitiationClientDataRequest.jsonOrThrow(value);
    const roundTripped = conversationInitiationClientDataResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit branchId', () => {
    const value = {
      conversationConfigOverride: {
        asr: { keywords: ['test-value'] },
        turn: { noisyEnvironmentMessage: 'test-value' },
        tts: {
          voiceId: 'test-value',
          stability: 1,
          speed: 1,
          similarityBoost: 1,
          cloneStrength: 1,
          gainDb: 1,
        },
        conversation: { textOnly: true, maxDurationSeconds: 1 },
        agent: {
          firstMessage: 'test-value',
          language: 'test-value',
          maxConversationDurationMessage: 'test-value',
        },
      },
      customLlmExtraBody: { key: {} },
      userId: 'test-value',
      sourceInfo: { source: 'unknown', version: 'test-value' },
      environment: 'test-value',
      startingWorkflowNodeId: 'test-value',
      procedureIds: ['test-value'],
      startProcedureIds: ['test-value'],
      dynamicVariables: { key: {} },
      type: 'conversation_initiation_client_data',
    } as never;
    const wire = conversationInitiationClientDataRequest.jsonOrThrow(value);
    const roundTripped = conversationInitiationClientDataResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit environment', () => {
    const value = {
      conversationConfigOverride: {
        asr: { keywords: ['test-value'] },
        turn: { noisyEnvironmentMessage: 'test-value' },
        tts: {
          voiceId: 'test-value',
          stability: 1,
          speed: 1,
          similarityBoost: 1,
          cloneStrength: 1,
          gainDb: 1,
        },
        conversation: { textOnly: true, maxDurationSeconds: 1 },
        agent: {
          firstMessage: 'test-value',
          language: 'test-value',
          maxConversationDurationMessage: 'test-value',
        },
      },
      customLlmExtraBody: { key: {} },
      userId: 'test-value',
      sourceInfo: { source: 'unknown', version: 'test-value' },
      branchId: 'test-value',
      startingWorkflowNodeId: 'test-value',
      procedureIds: ['test-value'],
      startProcedureIds: ['test-value'],
      dynamicVariables: { key: {} },
      type: 'conversation_initiation_client_data',
    } as never;
    const wire = conversationInitiationClientDataRequest.jsonOrThrow(value);
    const roundTripped = conversationInitiationClientDataResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit startingWorkflowNodeId', () => {
    const value = {
      conversationConfigOverride: {
        asr: { keywords: ['test-value'] },
        turn: { noisyEnvironmentMessage: 'test-value' },
        tts: {
          voiceId: 'test-value',
          stability: 1,
          speed: 1,
          similarityBoost: 1,
          cloneStrength: 1,
          gainDb: 1,
        },
        conversation: { textOnly: true, maxDurationSeconds: 1 },
        agent: {
          firstMessage: 'test-value',
          language: 'test-value',
          maxConversationDurationMessage: 'test-value',
        },
      },
      customLlmExtraBody: { key: {} },
      userId: 'test-value',
      sourceInfo: { source: 'unknown', version: 'test-value' },
      branchId: 'test-value',
      environment: 'test-value',
      procedureIds: ['test-value'],
      startProcedureIds: ['test-value'],
      dynamicVariables: { key: {} },
      type: 'conversation_initiation_client_data',
    } as never;
    const wire = conversationInitiationClientDataRequest.jsonOrThrow(value);
    const roundTripped = conversationInitiationClientDataResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit procedureIds', () => {
    const value = {
      conversationConfigOverride: {
        asr: { keywords: ['test-value'] },
        turn: { noisyEnvironmentMessage: 'test-value' },
        tts: {
          voiceId: 'test-value',
          stability: 1,
          speed: 1,
          similarityBoost: 1,
          cloneStrength: 1,
          gainDb: 1,
        },
        conversation: { textOnly: true, maxDurationSeconds: 1 },
        agent: {
          firstMessage: 'test-value',
          language: 'test-value',
          maxConversationDurationMessage: 'test-value',
        },
      },
      customLlmExtraBody: { key: {} },
      userId: 'test-value',
      sourceInfo: { source: 'unknown', version: 'test-value' },
      branchId: 'test-value',
      environment: 'test-value',
      startingWorkflowNodeId: 'test-value',
      startProcedureIds: ['test-value'],
      dynamicVariables: { key: {} },
      type: 'conversation_initiation_client_data',
    } as never;
    const wire = conversationInitiationClientDataRequest.jsonOrThrow(value);
    const roundTripped = conversationInitiationClientDataResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit startProcedureIds', () => {
    const value = {
      conversationConfigOverride: {
        asr: { keywords: ['test-value'] },
        turn: { noisyEnvironmentMessage: 'test-value' },
        tts: {
          voiceId: 'test-value',
          stability: 1,
          speed: 1,
          similarityBoost: 1,
          cloneStrength: 1,
          gainDb: 1,
        },
        conversation: { textOnly: true, maxDurationSeconds: 1 },
        agent: {
          firstMessage: 'test-value',
          language: 'test-value',
          maxConversationDurationMessage: 'test-value',
        },
      },
      customLlmExtraBody: { key: {} },
      userId: 'test-value',
      sourceInfo: { source: 'unknown', version: 'test-value' },
      branchId: 'test-value',
      environment: 'test-value',
      startingWorkflowNodeId: 'test-value',
      procedureIds: ['test-value'],
      dynamicVariables: { key: {} },
      type: 'conversation_initiation_client_data',
    } as never;
    const wire = conversationInitiationClientDataRequest.jsonOrThrow(value);
    const roundTripped = conversationInitiationClientDataResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit dynamicVariables', () => {
    const value = {
      conversationConfigOverride: {
        asr: { keywords: ['test-value'] },
        turn: { noisyEnvironmentMessage: 'test-value' },
        tts: {
          voiceId: 'test-value',
          stability: 1,
          speed: 1,
          similarityBoost: 1,
          cloneStrength: 1,
          gainDb: 1,
        },
        conversation: { textOnly: true, maxDurationSeconds: 1 },
        agent: {
          firstMessage: 'test-value',
          language: 'test-value',
          maxConversationDurationMessage: 'test-value',
        },
      },
      customLlmExtraBody: { key: {} },
      userId: 'test-value',
      sourceInfo: { source: 'unknown', version: 'test-value' },
      branchId: 'test-value',
      environment: 'test-value',
      startingWorkflowNodeId: 'test-value',
      procedureIds: ['test-value'],
      startProcedureIds: ['test-value'],
      type: 'conversation_initiation_client_data',
    } as never;
    const wire = conversationInitiationClientDataRequest.jsonOrThrow(value);
    const roundTripped = conversationInitiationClientDataResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit type', () => {
    const value = {
      conversationConfigOverride: {
        asr: { keywords: ['test-value'] },
        turn: { noisyEnvironmentMessage: 'test-value' },
        tts: {
          voiceId: 'test-value',
          stability: 1,
          speed: 1,
          similarityBoost: 1,
          cloneStrength: 1,
          gainDb: 1,
        },
        conversation: { textOnly: true, maxDurationSeconds: 1 },
        agent: {
          firstMessage: 'test-value',
          language: 'test-value',
          maxConversationDurationMessage: 'test-value',
        },
      },
      customLlmExtraBody: { key: {} },
      userId: 'test-value',
      sourceInfo: { source: 'unknown', version: 'test-value' },
      branchId: 'test-value',
      environment: 'test-value',
      startingWorkflowNodeId: 'test-value',
      procedureIds: ['test-value'],
      startProcedureIds: ['test-value'],
      dynamicVariables: { key: {} },
    } as never;
    const wire = conversationInitiationClientDataRequest.jsonOrThrow(value);
    const roundTripped = conversationInitiationClientDataResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
