import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  conversationHistoryTranscriptSystemToolResultCommonModelOutputResultRequest,
  conversationHistoryTranscriptSystemToolResultCommonModelOutputResultResponse,
} from '../../api/types/ConversationHistoryTranscriptSystemToolResultCommonModelOutputResult';
import type { DummyToolResultModel as _DummyToolResultModel } from './DummyToolResultModel';
import type { EndCallToolResultModel as _EndCallToolResultModel } from './EndCallToolResultModel';
import type { EndProcedureToolResultErrorModel as _EndProcedureToolResultErrorModel } from './EndProcedureToolResultErrorModel';
import type { EndProcedureToolResultSuccessModel as _EndProcedureToolResultSuccessModel } from './EndProcedureToolResultSuccessModel';
import type { KnowledgeBaseRagToolResultModel as _KnowledgeBaseRagToolResultModel } from './KnowledgeBaseRagToolResultModel';
import type { KnowledgeBaseToolResultModel as _KnowledgeBaseToolResultModel } from './KnowledgeBaseToolResultModel';
import type { LanguageDetectionToolResultModel as _LanguageDetectionToolResultModel } from './LanguageDetectionToolResultModel';
import type { PlayDtmfResultErrorModel as _PlayDtmfResultErrorModel } from './PlayDtmfResultErrorModel';
import type { PlayDtmfResultSuccessModel as _PlayDtmfResultSuccessModel } from './PlayDtmfResultSuccessModel';
import type { SkipTurnToolResponseModel as _SkipTurnToolResponseModel } from './SkipTurnToolResponseModel';
import type { StartProcedureToolResultErrorModel as _StartProcedureToolResultErrorModel } from './StartProcedureToolResultErrorModel';
import type { StartProcedureToolResultSuccessModel as _StartProcedureToolResultSuccessModel } from './StartProcedureToolResultSuccessModel';
import type { TestToolResultModel as _TestToolResultModel } from './TestToolResultModel';
import type { TransferToAgentToolResultErrorModel as _TransferToAgentToolResultErrorModel } from './TransferToAgentToolResultErrorModel';
import type { TransferToAgentToolResultSuccessModelOutput as _TransferToAgentToolResultSuccessModelOutput } from './TransferToAgentToolResultSuccessModelOutput';
import type { TransferToNumberResultAmazonConnectSuccessModel as _TransferToNumberResultAmazonConnectSuccessModel } from './TransferToNumberResultAmazonConnectSuccessModel';
import type { TransferToNumberResultErrorModel as _TransferToNumberResultErrorModel } from './TransferToNumberResultErrorModel';
import type { TransferToNumberResultExotelSuccessModel as _TransferToNumberResultExotelSuccessModel } from './TransferToNumberResultExotelSuccessModel';
import type { TransferToNumberResultSipSuccessModel as _TransferToNumberResultSipSuccessModel } from './TransferToNumberResultSipSuccessModel';
import type { TransferToNumberResultTwilioSuccessModel as _TransferToNumberResultTwilioSuccessModel } from './TransferToNumberResultTwilioSuccessModel';
import type { UpdateStateToolErrorModelOutput as _UpdateStateToolErrorModelOutput } from './UpdateStateToolErrorModelOutput';
import type { UpdateStateToolSuccessModelOutput as _UpdateStateToolSuccessModelOutput } from './UpdateStateToolSuccessModelOutput';
import type { VoiceMailDetectionResultSuccessModel as _VoiceMailDetectionResultSuccessModel } from './VoiceMailDetectionResultSuccessModel';

export const ConversationHistoryTranscriptSystemToolResultCommonModelOutputResult: core.serialization.Schema<
  ConversationHistoryTranscriptSystemToolResultCommonModelOutputResult.Raw,
  ElevenLabs.ConversationHistoryTranscriptSystemToolResultCommonModelOutputResult
> = conversationHistoryTranscriptSystemToolResultCommonModelOutputResultResponse;

export declare namespace ConversationHistoryTranscriptSystemToolResultCommonModelOutputResult {
  export type Raw =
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

  export type EndCallSuccess = Omit<_EndCallToolResultModel.Raw, 'result_type'> & {
    result_type: 'end_call_success';
  };
  export type LanguageDetectionSuccess = Omit<
    _LanguageDetectionToolResultModel.Raw,
    'result_type'
  > & {
    result_type: 'language_detection_success';
  };
  export type TransferToAgentSuccess = Omit<
    _TransferToAgentToolResultSuccessModelOutput.Raw,
    'result_type'
  > & {
    result_type: 'transfer_to_agent_success';
  };
  export type TransferToAgentError = Omit<
    _TransferToAgentToolResultErrorModel.Raw,
    'result_type'
  > & {
    result_type: 'transfer_to_agent_error';
  };
  export type TransferToNumberTwilioSuccess = Omit<
    _TransferToNumberResultTwilioSuccessModel.Raw,
    'result_type'
  > & {
    result_type: 'transfer_to_number_twilio_success';
  };
  export type TransferToNumberSipSuccess = Omit<
    _TransferToNumberResultSipSuccessModel.Raw,
    'result_type'
  > & {
    result_type: 'transfer_to_number_sip_success';
  };
  export type TransferToNumberExotelSuccess = Omit<
    _TransferToNumberResultExotelSuccessModel.Raw,
    'result_type'
  > & {
    result_type: 'transfer_to_number_exotel_success';
  };
  export type TransferToNumberAmazonConnectSuccess = Omit<
    _TransferToNumberResultAmazonConnectSuccessModel.Raw,
    'result_type'
  > & {
    result_type: 'transfer_to_number_amazon_connect_success';
  };
  export type TransferToNumberError = Omit<_TransferToNumberResultErrorModel.Raw, 'result_type'> & {
    result_type: 'transfer_to_number_error';
  };
  export type SkipTurnSuccess = Omit<_SkipTurnToolResponseModel.Raw, 'result_type'> & {
    result_type: 'skip_turn_success';
  };
  export type PlayDtmfSuccess = Omit<_PlayDtmfResultSuccessModel.Raw, 'result_type'> & {
    result_type: 'play_dtmf_success';
  };
  export type PlayDtmfError = Omit<_PlayDtmfResultErrorModel.Raw, 'result_type'> & {
    result_type: 'play_dtmf_error';
  };
  export type VoicemailDetectionSuccess = Omit<
    _VoiceMailDetectionResultSuccessModel.Raw,
    'result_type'
  > & {
    result_type: 'voicemail_detection_success';
  };
  export type TestingToolResult = Omit<_TestToolResultModel.Raw, 'result_type'> & {
    result_type: 'testing_tool_result';
  };
  export interface UpdateStateSuccess extends _UpdateStateToolSuccessModelOutput.Raw {
    result_type: 'update_state_success';
  }
  export interface UpdateStateError extends _UpdateStateToolErrorModelOutput.Raw {
    result_type: 'update_state_error';
  }
  export type KnowledgeBaseRagSuccess = Omit<
    _KnowledgeBaseRagToolResultModel.Raw,
    'result_type'
  > & {
    result_type: 'knowledge_base_rag_success';
  };
  export type KnowledgeBaseSuccess = Omit<_KnowledgeBaseToolResultModel.Raw, 'result_type'> & {
    result_type: 'knowledge_base_success';
  };
  export type StartProcedureSuccess = Omit<
    _StartProcedureToolResultSuccessModel.Raw,
    'result_type'
  > & {
    result_type: 'start_procedure_success';
  };
  export type StartProcedureError = Omit<_StartProcedureToolResultErrorModel.Raw, 'result_type'> & {
    result_type: 'start_procedure_error';
  };
  export type EndProcedureSuccess = Omit<_EndProcedureToolResultSuccessModel.Raw, 'result_type'> & {
    result_type: 'end_procedure_success';
  };
  export type EndProcedureError = Omit<_EndProcedureToolResultErrorModel.Raw, 'result_type'> & {
    result_type: 'end_procedure_error';
  };
  export type Dummy = Omit<_DummyToolResultModel.Raw, 'result_type'> & {
    result_type: 'dummy';
  };
}
