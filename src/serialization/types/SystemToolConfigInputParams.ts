import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  systemToolConfigInputParamsRequest,
  systemToolConfigInputParamsResponse,
} from '../../api/types/SystemToolConfigInputParams';
import type { EndCallToolConfig as _EndCallToolConfig } from './EndCallToolConfig';
import type { EndProcedureToolConfig as _EndProcedureToolConfig } from './EndProcedureToolConfig';
import type { KnowledgeBaseRagToolConfig as _KnowledgeBaseRagToolConfig } from './KnowledgeBaseRagToolConfig';
import type { KnowledgeBaseToolConfig as _KnowledgeBaseToolConfig } from './KnowledgeBaseToolConfig';
import type { LanguageDetectionToolConfig as _LanguageDetectionToolConfig } from './LanguageDetectionToolConfig';
import type { PlayDtmfToolConfig as _PlayDtmfToolConfig } from './PlayDtmfToolConfig';
import type { SkipTurnToolConfig as _SkipTurnToolConfig } from './SkipTurnToolConfig';
import type { StartProcedureToolConfig as _StartProcedureToolConfig } from './StartProcedureToolConfig';
import type { TransferToAgentToolConfigInput as _TransferToAgentToolConfigInput } from './TransferToAgentToolConfigInput';
import type { TransferToNumberToolConfigInput as _TransferToNumberToolConfigInput } from './TransferToNumberToolConfigInput';
import type { UpdateStateToolConfigInput as _UpdateStateToolConfigInput } from './UpdateStateToolConfigInput';
import type { VoicemailDetectionToolConfig as _VoicemailDetectionToolConfig } from './VoicemailDetectionToolConfig';

export const SystemToolConfigInputParams: core.serialization.Schema<
  SystemToolConfigInputParams.Raw,
  ElevenLabs.SystemToolConfigInputParams
> = systemToolConfigInputParamsResponse;

export declare namespace SystemToolConfigInputParams {
  export type Raw =
    | SystemToolConfigInputParams.EndCall
    | SystemToolConfigInputParams.LanguageDetection
    | SystemToolConfigInputParams.TransferToAgent
    | SystemToolConfigInputParams.TransferToNumber
    | SystemToolConfigInputParams.SkipTurn
    | SystemToolConfigInputParams.PlayKeypadTouchTone
    | SystemToolConfigInputParams.VoicemailDetection
    | SystemToolConfigInputParams.UpdateState
    | SystemToolConfigInputParams.KnowledgeBaseRag
    | SystemToolConfigInputParams.KnowledgeBase
    | SystemToolConfigInputParams.StartProcedure
    | SystemToolConfigInputParams.EndProcedure;

  export interface EndCall extends _EndCallToolConfig.Raw {
    system_tool_type: 'end_call';
  }
  export interface LanguageDetection extends _LanguageDetectionToolConfig.Raw {
    system_tool_type: 'language_detection';
  }
  export interface TransferToAgent extends _TransferToAgentToolConfigInput.Raw {
    system_tool_type: 'transfer_to_agent';
  }
  export interface TransferToNumber extends _TransferToNumberToolConfigInput.Raw {
    system_tool_type: 'transfer_to_number';
  }
  export interface SkipTurn extends _SkipTurnToolConfig.Raw {
    system_tool_type: 'skip_turn';
  }
  export interface PlayKeypadTouchTone extends _PlayDtmfToolConfig.Raw {
    system_tool_type: 'play_keypad_touch_tone';
  }
  export interface VoicemailDetection extends _VoicemailDetectionToolConfig.Raw {
    system_tool_type: 'voicemail_detection';
  }
  export interface UpdateState extends _UpdateStateToolConfigInput.Raw {
    system_tool_type: 'update_state';
  }
  export interface KnowledgeBaseRag extends _KnowledgeBaseRagToolConfig.Raw {
    system_tool_type: 'knowledge_base_rag';
  }
  export interface KnowledgeBase extends _KnowledgeBaseToolConfig.Raw {
    system_tool_type: 'knowledge_base';
  }
  export interface StartProcedure extends _StartProcedureToolConfig.Raw {
    system_tool_type: 'start_procedure';
  }
  export interface EndProcedure extends _EndProcedureToolConfig.Raw {
    system_tool_type: 'end_procedure';
  }
}
