import * as core from '../../core';
import {
  EndCallToolResultModel as _EndCallToolResultModel,
  endCallToolResultModel,
} from './EndCallToolResultModel';
import {
  LanguageDetectionToolResultModel as _LanguageDetectionToolResultModel,
  languageDetectionToolResultModel,
} from './LanguageDetectionToolResultModel';
import {
  TransferToAgentToolResultSuccessModelOutput as _TransferToAgentToolResultSuccessModelOutput,
  transferToAgentToolResultSuccessModelOutput,
} from './TransferToAgentToolResultSuccessModelOutput';
import {
  TransferToAgentToolResultErrorModel as _TransferToAgentToolResultErrorModel,
  transferToAgentToolResultErrorModel,
} from './TransferToAgentToolResultErrorModel';
import {
  TransferToNumberResultTwilioSuccessModel as _TransferToNumberResultTwilioSuccessModel,
  transferToNumberResultTwilioSuccessModel,
} from './TransferToNumberResultTwilioSuccessModel';
import {
  TransferToNumberResultSipSuccessModel as _TransferToNumberResultSipSuccessModel,
  transferToNumberResultSipSuccessModel,
} from './TransferToNumberResultSipSuccessModel';
import {
  TransferToNumberResultExotelSuccessModel as _TransferToNumberResultExotelSuccessModel,
  transferToNumberResultExotelSuccessModel,
} from './TransferToNumberResultExotelSuccessModel';
import {
  TransferToNumberResultAmazonConnectSuccessModel as _TransferToNumberResultAmazonConnectSuccessModel,
  transferToNumberResultAmazonConnectSuccessModel,
} from './TransferToNumberResultAmazonConnectSuccessModel';
import {
  TransferToNumberResultErrorModel as _TransferToNumberResultErrorModel,
  transferToNumberResultErrorModel,
} from './TransferToNumberResultErrorModel';
import {
  SkipTurnToolResponseModel as _SkipTurnToolResponseModel,
  skipTurnToolResponseModel,
} from './SkipTurnToolResponseModel';
import {
  PlayDtmfResultSuccessModel as _PlayDtmfResultSuccessModel,
  playDtmfResultSuccessModel,
} from './PlayDtmfResultSuccessModel';
import {
  PlayDtmfResultErrorModel as _PlayDtmfResultErrorModel,
  playDtmfResultErrorModel,
} from './PlayDtmfResultErrorModel';
import {
  VoiceMailDetectionResultSuccessModel as _VoiceMailDetectionResultSuccessModel,
  voiceMailDetectionResultSuccessModel,
} from './VoiceMailDetectionResultSuccessModel';
import {
  TestToolResultModel as _TestToolResultModel,
  testToolResultModel,
} from './TestToolResultModel';
import {
  UpdateStateToolSuccessModelOutput as _UpdateStateToolSuccessModelOutput,
  updateStateToolSuccessModelOutput,
} from './UpdateStateToolSuccessModelOutput';
import {
  UpdateStateToolErrorModelOutput as _UpdateStateToolErrorModelOutput,
  updateStateToolErrorModelOutput,
} from './UpdateStateToolErrorModelOutput';
import {
  KnowledgeBaseRagToolResultModel as _KnowledgeBaseRagToolResultModel,
  knowledgeBaseRagToolResultModel,
} from './KnowledgeBaseRagToolResultModel';
import {
  KnowledgeBaseToolResultModel as _KnowledgeBaseToolResultModel,
  knowledgeBaseToolResultModel,
} from './KnowledgeBaseToolResultModel';
import {
  StartProcedureToolResultSuccessModel as _StartProcedureToolResultSuccessModel,
  startProcedureToolResultSuccessModel,
} from './StartProcedureToolResultSuccessModel';
import {
  StartProcedureToolResultErrorModel as _StartProcedureToolResultErrorModel,
  startProcedureToolResultErrorModel,
} from './StartProcedureToolResultErrorModel';
import {
  EndProcedureToolResultSuccessModel as _EndProcedureToolResultSuccessModel,
  endProcedureToolResultSuccessModel,
} from './EndProcedureToolResultSuccessModel';
import {
  EndProcedureToolResultErrorModel as _EndProcedureToolResultErrorModel,
  endProcedureToolResultErrorModel,
} from './EndProcedureToolResultErrorModel';
import {
  DummyToolResultModel as _DummyToolResultModel,
  dummyToolResultModel,
} from './DummyToolResultModel';

export type ConversationHistoryTranscriptSystemToolResultCommonModelOutputResult =
  | ConversationHistoryTranscriptSystemToolResultCommonModelOutputResult.EndCallSuccess
  | ConversationHistoryTranscriptSystemToolResultCommonModelOutputResult.LanguageDetectionSuccess
  | ConversationHistoryTranscriptSystemToolResultCommonModelOutputResult.TransferToAgentSuccess
  | ConversationHistoryTranscriptSystemToolResultCommonModelOutputResult.TransferToAgentError
  | ConversationHistoryTranscriptSystemToolResultCommonModelOutputResult.TransferToNumberTwilioSuccess
  | ConversationHistoryTranscriptSystemToolResultCommonModelOutputResult.TransferToNumberSipSuccess
  | ConversationHistoryTranscriptSystemToolResultCommonModelOutputResult.TransferToNumberExotelSuccess
  | ConversationHistoryTranscriptSystemToolResultCommonModelOutputResult.TransferToNumberAmazonConnectSuccess
  | ConversationHistoryTranscriptSystemToolResultCommonModelOutputResult.TransferToNumberError
  | ConversationHistoryTranscriptSystemToolResultCommonModelOutputResult.SkipTurnSuccess
  | ConversationHistoryTranscriptSystemToolResultCommonModelOutputResult.PlayDtmfSuccess
  | ConversationHistoryTranscriptSystemToolResultCommonModelOutputResult.PlayDtmfError
  | ConversationHistoryTranscriptSystemToolResultCommonModelOutputResult.VoicemailDetectionSuccess
  | ConversationHistoryTranscriptSystemToolResultCommonModelOutputResult.TestingToolResult
  | ConversationHistoryTranscriptSystemToolResultCommonModelOutputResult.UpdateStateSuccess
  | ConversationHistoryTranscriptSystemToolResultCommonModelOutputResult.UpdateStateError
  | ConversationHistoryTranscriptSystemToolResultCommonModelOutputResult.KnowledgeBaseRagSuccess
  | ConversationHistoryTranscriptSystemToolResultCommonModelOutputResult.KnowledgeBaseSuccess
  | ConversationHistoryTranscriptSystemToolResultCommonModelOutputResult.StartProcedureSuccess
  | ConversationHistoryTranscriptSystemToolResultCommonModelOutputResult.StartProcedureError
  | ConversationHistoryTranscriptSystemToolResultCommonModelOutputResult.EndProcedureSuccess
  | ConversationHistoryTranscriptSystemToolResultCommonModelOutputResult.EndProcedureError
  | ConversationHistoryTranscriptSystemToolResultCommonModelOutputResult.Dummy;

export namespace ConversationHistoryTranscriptSystemToolResultCommonModelOutputResult {
  export interface EndCallSuccess extends _EndCallToolResultModel {
    resultType: 'end_call_success';
  }
  export interface LanguageDetectionSuccess extends _LanguageDetectionToolResultModel {
    resultType: 'language_detection_success';
  }
  export interface TransferToAgentSuccess extends _TransferToAgentToolResultSuccessModelOutput {
    resultType: 'transfer_to_agent_success';
  }
  export interface TransferToAgentError extends _TransferToAgentToolResultErrorModel {
    resultType: 'transfer_to_agent_error';
  }
  export interface TransferToNumberTwilioSuccess extends _TransferToNumberResultTwilioSuccessModel {
    resultType: 'transfer_to_number_twilio_success';
  }
  export interface TransferToNumberSipSuccess extends _TransferToNumberResultSipSuccessModel {
    resultType: 'transfer_to_number_sip_success';
  }
  export interface TransferToNumberExotelSuccess extends _TransferToNumberResultExotelSuccessModel {
    resultType: 'transfer_to_number_exotel_success';
  }
  export interface TransferToNumberAmazonConnectSuccess
    extends _TransferToNumberResultAmazonConnectSuccessModel {
    resultType: 'transfer_to_number_amazon_connect_success';
  }
  export interface TransferToNumberError extends _TransferToNumberResultErrorModel {
    resultType: 'transfer_to_number_error';
  }
  export interface SkipTurnSuccess extends _SkipTurnToolResponseModel {
    resultType: 'skip_turn_success';
  }
  export interface PlayDtmfSuccess extends _PlayDtmfResultSuccessModel {
    resultType: 'play_dtmf_success';
  }
  export interface PlayDtmfError extends _PlayDtmfResultErrorModel {
    resultType: 'play_dtmf_error';
  }
  export interface VoicemailDetectionSuccess extends _VoiceMailDetectionResultSuccessModel {
    resultType: 'voicemail_detection_success';
  }
  export interface TestingToolResult extends _TestToolResultModel {
    resultType: 'testing_tool_result';
  }
  export interface UpdateStateSuccess extends _UpdateStateToolSuccessModelOutput {
    resultType: 'update_state_success';
  }
  export interface UpdateStateError extends _UpdateStateToolErrorModelOutput {
    resultType: 'update_state_error';
  }
  export interface KnowledgeBaseRagSuccess extends _KnowledgeBaseRagToolResultModel {
    resultType: 'knowledge_base_rag_success';
  }
  export interface KnowledgeBaseSuccess extends _KnowledgeBaseToolResultModel {
    resultType: 'knowledge_base_success';
  }
  export interface StartProcedureSuccess extends _StartProcedureToolResultSuccessModel {
    resultType: 'start_procedure_success';
  }
  export interface StartProcedureError extends _StartProcedureToolResultErrorModel {
    resultType: 'start_procedure_error';
  }
  export interface EndProcedureSuccess extends _EndProcedureToolResultSuccessModel {
    resultType: 'end_procedure_success';
  }
  export interface EndProcedureError extends _EndProcedureToolResultErrorModel {
    resultType: 'end_procedure_error';
  }
  export interface Dummy extends _DummyToolResultModel {
    resultType: 'dummy';
  }
}

export const conversationHistoryTranscriptSystemToolResultCommonModelOutputResult: core.serialization.Schema<
  any,
  ConversationHistoryTranscriptSystemToolResultCommonModelOutputResult
> = core.serialization.union(core.serialization.discriminant('resultType', 'result_type'), {
  end_call_success: core.serialization.lazyObject(
    () => endCallToolResultModel as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  language_detection_success: core.serialization.lazyObject(
    () => languageDetectionToolResultModel as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  transfer_to_agent_success: core.serialization.lazyObject(
    () =>
      transferToAgentToolResultSuccessModelOutput as unknown as core.serialization.ObjectSchema<
        any,
        any
      >,
  ),
  transfer_to_agent_error: core.serialization.lazyObject(
    () =>
      transferToAgentToolResultErrorModel as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  transfer_to_number_twilio_success: core.serialization.lazyObject(
    () =>
      transferToNumberResultTwilioSuccessModel as unknown as core.serialization.ObjectSchema<
        any,
        any
      >,
  ),
  transfer_to_number_sip_success: core.serialization.lazyObject(
    () =>
      transferToNumberResultSipSuccessModel as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  transfer_to_number_exotel_success: core.serialization.lazyObject(
    () =>
      transferToNumberResultExotelSuccessModel as unknown as core.serialization.ObjectSchema<
        any,
        any
      >,
  ),
  transfer_to_number_amazon_connect_success: core.serialization.lazyObject(
    () =>
      transferToNumberResultAmazonConnectSuccessModel as unknown as core.serialization.ObjectSchema<
        any,
        any
      >,
  ),
  transfer_to_number_error: core.serialization.lazyObject(
    () => transferToNumberResultErrorModel as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  skip_turn_success: core.serialization.lazyObject(
    () => skipTurnToolResponseModel as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  play_dtmf_success: core.serialization.lazyObject(
    () => playDtmfResultSuccessModel as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  play_dtmf_error: core.serialization.lazyObject(
    () => playDtmfResultErrorModel as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  voicemail_detection_success: core.serialization.lazyObject(
    () =>
      voiceMailDetectionResultSuccessModel as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  testing_tool_result: core.serialization.lazyObject(
    () => testToolResultModel as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  update_state_success: core.serialization.lazyObject(
    () => updateStateToolSuccessModelOutput as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  update_state_error: core.serialization.lazyObject(
    () => updateStateToolErrorModelOutput as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  knowledge_base_rag_success: core.serialization.lazyObject(
    () => knowledgeBaseRagToolResultModel as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  knowledge_base_success: core.serialization.lazyObject(
    () => knowledgeBaseToolResultModel as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  start_procedure_success: core.serialization.lazyObject(
    () =>
      startProcedureToolResultSuccessModel as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  start_procedure_error: core.serialization.lazyObject(
    () =>
      startProcedureToolResultErrorModel as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  end_procedure_success: core.serialization.lazyObject(
    () =>
      endProcedureToolResultSuccessModel as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  end_procedure_error: core.serialization.lazyObject(
    () => endProcedureToolResultErrorModel as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  dummy: core.serialization.lazyObject(
    () => dummyToolResultModel as unknown as core.serialization.ObjectSchema<any, any>,
  ),
});
export const conversationHistoryTranscriptSystemToolResultCommonModelOutputResultResponse =
  conversationHistoryTranscriptSystemToolResultCommonModelOutputResult;
export const conversationHistoryTranscriptSystemToolResultCommonModelOutputResultRequest =
  conversationHistoryTranscriptSystemToolResultCommonModelOutputResult;
