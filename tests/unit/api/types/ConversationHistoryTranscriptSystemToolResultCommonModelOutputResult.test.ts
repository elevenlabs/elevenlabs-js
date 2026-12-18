import { describe, it, expect } from '@jest/globals';
import {
  conversationHistoryTranscriptSystemToolResultCommonModelOutputResult,
  conversationHistoryTranscriptSystemToolResultCommonModelOutputResultRequest,
  conversationHistoryTranscriptSystemToolResultCommonModelOutputResultResponse,
} from '../../../../src/api/types/ConversationHistoryTranscriptSystemToolResultCommonModelOutputResult';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ConversationHistoryTranscriptSystemToolResultCommonModelOutputResult', () => {
  it('accepts branch: EndCallToolResultModel', () => {
    const value = {
      status: 'success',
      reason: 'test-value',
      message: 'test-value',
      resultType: 'end_call_success',
    } as never;
    expect(() =>
      conversationHistoryTranscriptSystemToolResultCommonModelOutputResultResponse.parseOrThrow(
        conversationHistoryTranscriptSystemToolResultCommonModelOutputResultRequest.jsonOrThrow(
          value,
        ),
      ),
    ).not.toThrow();
  });
  it('accepts branch: LanguageDetectionToolResultModel', () => {
    const value = {
      status: 'success',
      reason: 'test-value',
      language: 'test-value',
      resultType: 'language_detection_success',
    } as never;
    expect(() =>
      conversationHistoryTranscriptSystemToolResultCommonModelOutputResultResponse.parseOrThrow(
        conversationHistoryTranscriptSystemToolResultCommonModelOutputResultRequest.jsonOrThrow(
          value,
        ),
      ),
    ).not.toThrow();
  });
  it('accepts branch: TransferToAgentToolResultSuccessModelOutput', () => {
    const value = {
      status: 'success',
      fromAgent: 'test-value',
      toAgent: 'test-value',
      toNode: 'test-value',
      condition: 'test-value',
      delayMs: 1,
      transferMessage: 'test-value',
      enableTransferredAgentFirstMessage: true,
      branchInfo: { branchReason: 'configured', branchId: 'test-value' },
      preserveClientTtsOverrides: true,
      preserveVoiceSettings: true,
      resultType: 'transfer_to_agent_success',
    } as never;
    expect(() =>
      conversationHistoryTranscriptSystemToolResultCommonModelOutputResultResponse.parseOrThrow(
        conversationHistoryTranscriptSystemToolResultCommonModelOutputResultRequest.jsonOrThrow(
          value,
        ),
      ),
    ).not.toThrow();
  });
  it('accepts branch: TransferToAgentToolResultErrorModel', () => {
    const value = {
      status: 'error',
      fromAgent: 'test-value',
      error: 'test-value',
      resultType: 'transfer_to_agent_error',
    } as never;
    expect(() =>
      conversationHistoryTranscriptSystemToolResultCommonModelOutputResultResponse.parseOrThrow(
        conversationHistoryTranscriptSystemToolResultCommonModelOutputResultRequest.jsonOrThrow(
          value,
        ),
      ),
    ).not.toThrow();
  });
  it('accepts branch: TransferToNumberResultTwilioSuccessModel', () => {
    const value = {
      status: 'success',
      transferNumber: 'test-value',
      reason: 'test-value',
      clientMessage: 'test-value',
      agentMessage: 'test-value',
      conferenceName: 'test-value',
      postDialDigits: 'test-value',
      note: 'test-value',
      resultType: 'transfer_to_number_twilio_success',
    } as never;
    expect(() =>
      conversationHistoryTranscriptSystemToolResultCommonModelOutputResultResponse.parseOrThrow(
        conversationHistoryTranscriptSystemToolResultCommonModelOutputResultRequest.jsonOrThrow(
          value,
        ),
      ),
    ).not.toThrow();
  });
  it('accepts branch: TransferToNumberResultSipSuccessModel', () => {
    const value = {
      status: 'success',
      transferNumber: 'test-value',
      reason: 'test-value',
      note: 'test-value',
      conferenceTransferSipCallId: 'test-value',
      resultType: 'transfer_to_number_sip_success',
    } as never;
    expect(() =>
      conversationHistoryTranscriptSystemToolResultCommonModelOutputResultResponse.parseOrThrow(
        conversationHistoryTranscriptSystemToolResultCommonModelOutputResultRequest.jsonOrThrow(
          value,
        ),
      ),
    ).not.toThrow();
  });
  it('accepts branch: TransferToNumberResultExotelSuccessModel', () => {
    const value = {
      status: 'success',
      transferNumber: 'test-value',
      reason: 'test-value',
      agentMessage: 'test-value',
      note: 'test-value',
      resultType: 'transfer_to_number_exotel_success',
    } as never;
    expect(() =>
      conversationHistoryTranscriptSystemToolResultCommonModelOutputResultResponse.parseOrThrow(
        conversationHistoryTranscriptSystemToolResultCommonModelOutputResultRequest.jsonOrThrow(
          value,
        ),
      ),
    ).not.toThrow();
  });
  it('accepts branch: TransferToNumberResultAmazonConnectSuccessModel', () => {
    const value = {
      status: 'success',
      reason: 'test-value',
      clientMessage: 'test-value',
      note: 'test-value',
      resultType: 'transfer_to_number_amazon_connect_success',
    } as never;
    expect(() =>
      conversationHistoryTranscriptSystemToolResultCommonModelOutputResultResponse.parseOrThrow(
        conversationHistoryTranscriptSystemToolResultCommonModelOutputResultRequest.jsonOrThrow(
          value,
        ),
      ),
    ).not.toThrow();
  });
  it('accepts branch: TransferToNumberResultErrorModel', () => {
    const value = {
      status: 'error',
      error: 'test-value',
      details: 'test-value',
      conferenceTransferSipCallId: 'test-value',
      resultType: 'transfer_to_number_error',
    } as never;
    expect(() =>
      conversationHistoryTranscriptSystemToolResultCommonModelOutputResultResponse.parseOrThrow(
        conversationHistoryTranscriptSystemToolResultCommonModelOutputResultRequest.jsonOrThrow(
          value,
        ),
      ),
    ).not.toThrow();
  });
  it('accepts branch: SkipTurnToolResponseModel', () => {
    const value = {
      status: 'success',
      reason: 'test-value',
      resultType: 'skip_turn_success',
    } as never;
    expect(() =>
      conversationHistoryTranscriptSystemToolResultCommonModelOutputResultResponse.parseOrThrow(
        conversationHistoryTranscriptSystemToolResultCommonModelOutputResultRequest.jsonOrThrow(
          value,
        ),
      ),
    ).not.toThrow();
  });
  it('accepts branch: PlayDtmfResultSuccessModel', () => {
    const value = {
      status: 'success',
      dtmfTones: 'test-value',
      reason: 'test-value',
      resultType: 'play_dtmf_success',
    } as never;
    expect(() =>
      conversationHistoryTranscriptSystemToolResultCommonModelOutputResultResponse.parseOrThrow(
        conversationHistoryTranscriptSystemToolResultCommonModelOutputResultRequest.jsonOrThrow(
          value,
        ),
      ),
    ).not.toThrow();
  });
  it('accepts branch: PlayDtmfResultErrorModel', () => {
    const value = {
      status: 'error',
      error: 'test-value',
      details: 'test-value',
      resultType: 'play_dtmf_error',
    } as never;
    expect(() =>
      conversationHistoryTranscriptSystemToolResultCommonModelOutputResultResponse.parseOrThrow(
        conversationHistoryTranscriptSystemToolResultCommonModelOutputResultRequest.jsonOrThrow(
          value,
        ),
      ),
    ).not.toThrow();
  });
  it('accepts branch: VoiceMailDetectionResultSuccessModel', () => {
    const value = {
      status: 'success',
      voicemailMessage: 'test-value',
      reason: 'test-value',
      resultType: 'voicemail_detection_success',
    } as never;
    expect(() =>
      conversationHistoryTranscriptSystemToolResultCommonModelOutputResultResponse.parseOrThrow(
        conversationHistoryTranscriptSystemToolResultCommonModelOutputResultRequest.jsonOrThrow(
          value,
        ),
      ),
    ).not.toThrow();
  });
  it('accepts branch: TestToolResultModel', () => {
    const value = {
      status: 'success',
      reason: 'test-value',
      toAgent: 'test-value',
      toNode: 'test-value',
      resultType: 'testing_tool_result',
    } as never;
    expect(() =>
      conversationHistoryTranscriptSystemToolResultCommonModelOutputResultResponse.parseOrThrow(
        conversationHistoryTranscriptSystemToolResultCommonModelOutputResultRequest.jsonOrThrow(
          value,
        ),
      ),
    ).not.toThrow();
  });
  it('accepts branch: UpdateStateToolSuccessModelOutput', () => {
    const value = {
      resultType: 'update_state_success',
      status: 'success',
      updates: { key: {} },
    } as never;
    expect(() =>
      conversationHistoryTranscriptSystemToolResultCommonModelOutputResultResponse.parseOrThrow(
        conversationHistoryTranscriptSystemToolResultCommonModelOutputResultRequest.jsonOrThrow(
          value,
        ),
      ),
    ).not.toThrow();
  });
  it('accepts branch: UpdateStateToolErrorModelOutput', () => {
    const value = {
      resultType: 'update_state_error',
      status: 'error',
      error: 'test-value',
    } as never;
    expect(() =>
      conversationHistoryTranscriptSystemToolResultCommonModelOutputResultResponse.parseOrThrow(
        conversationHistoryTranscriptSystemToolResultCommonModelOutputResultRequest.jsonOrThrow(
          value,
        ),
      ),
    ).not.toThrow();
  });
  it('accepts branch: KnowledgeBaseRagToolResultModel', () => {
    const value = {
      status: 'success',
      chunkCount: 1,
      message: 'test-value',
      chunks: [{ chunkId: 'test-value', documentId: 'test-value', content: 'test-value' }],
      resultType: 'knowledge_base_rag_success',
    } as never;
    expect(() =>
      conversationHistoryTranscriptSystemToolResultCommonModelOutputResultResponse.parseOrThrow(
        conversationHistoryTranscriptSystemToolResultCommonModelOutputResultRequest.jsonOrThrow(
          value,
        ),
      ),
    ).not.toThrow();
  });
  it('accepts branch: KnowledgeBaseToolResultModel', () => {
    const value = {
      status: 'success',
      chunkCount: 1,
      message: 'test-value',
      entries: [
        { type: 'document', documentId: 'test-value', content: 'test-value', truncated: true },
      ],
      resultType: 'knowledge_base_success',
    } as never;
    expect(() =>
      conversationHistoryTranscriptSystemToolResultCommonModelOutputResultResponse.parseOrThrow(
        conversationHistoryTranscriptSystemToolResultCommonModelOutputResultRequest.jsonOrThrow(
          value,
        ),
      ),
    ).not.toThrow();
  });
  it('accepts branch: StartProcedureToolResultSuccessModel', () => {
    const value = {
      status: 'success',
      procedureId: 'test-value',
      procedureName: 'test-value',
      procedureEntryWorkflowNode: 'test-value',
      procedureReturnWorkflowNode: 'test-value',
      message: 'test-value',
      resultType: 'start_procedure_success',
    } as never;
    expect(() =>
      conversationHistoryTranscriptSystemToolResultCommonModelOutputResultResponse.parseOrThrow(
        conversationHistoryTranscriptSystemToolResultCommonModelOutputResultRequest.jsonOrThrow(
          value,
        ),
      ),
    ).not.toThrow();
  });
  it('accepts branch: StartProcedureToolResultErrorModel', () => {
    const value = {
      status: 'not_found',
      procedureId: 'test-value',
      message: 'test-value',
      resultType: 'start_procedure_error',
    } as never;
    expect(() =>
      conversationHistoryTranscriptSystemToolResultCommonModelOutputResultResponse.parseOrThrow(
        conversationHistoryTranscriptSystemToolResultCommonModelOutputResultRequest.jsonOrThrow(
          value,
        ),
      ),
    ).not.toThrow();
  });
  it('accepts branch: EndProcedureToolResultSuccessModel', () => {
    const value = {
      status: 'success',
      procedureId: 'test-value',
      procedureName: 'test-value',
      completionBehavior: 'continue',
      message: 'test-value',
      resultType: 'end_procedure_success',
    } as never;
    expect(() =>
      conversationHistoryTranscriptSystemToolResultCommonModelOutputResultResponse.parseOrThrow(
        conversationHistoryTranscriptSystemToolResultCommonModelOutputResultRequest.jsonOrThrow(
          value,
        ),
      ),
    ).not.toThrow();
  });
  it('accepts branch: EndProcedureToolResultErrorModel', () => {
    const value = {
      status: 'not_found',
      procedureId: 'test-value',
      message: 'test-value',
      resultType: 'end_procedure_error',
    } as never;
    expect(() =>
      conversationHistoryTranscriptSystemToolResultCommonModelOutputResultResponse.parseOrThrow(
        conversationHistoryTranscriptSystemToolResultCommonModelOutputResultRequest.jsonOrThrow(
          value,
        ),
      ),
    ).not.toThrow();
  });
  it('accepts branch: DummyToolResultModel', () => {
    const value = { resultType: 'dummy' } as never;
    expect(() =>
      conversationHistoryTranscriptSystemToolResultCommonModelOutputResultResponse.parseOrThrow(
        conversationHistoryTranscriptSystemToolResultCommonModelOutputResultRequest.jsonOrThrow(
          value,
        ),
      ),
    ).not.toThrow();
  });
});
