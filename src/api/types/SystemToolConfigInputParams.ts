import * as core from '../../core';
import { EndCallToolConfig as _EndCallToolConfig, endCallToolConfig } from './EndCallToolConfig';
import {
  LanguageDetectionToolConfig as _LanguageDetectionToolConfig,
  languageDetectionToolConfig,
} from './LanguageDetectionToolConfig';
import {
  TransferToAgentToolConfigInput as _TransferToAgentToolConfigInput,
  transferToAgentToolConfigInput,
} from './TransferToAgentToolConfigInput';
import {
  TransferToNumberToolConfigInput as _TransferToNumberToolConfigInput,
  transferToNumberToolConfigInput,
} from './TransferToNumberToolConfigInput';
import {
  SkipTurnToolConfig as _SkipTurnToolConfig,
  skipTurnToolConfig,
} from './SkipTurnToolConfig';
import {
  PlayDtmfToolConfig as _PlayDtmfToolConfig,
  playDtmfToolConfig,
} from './PlayDtmfToolConfig';
import {
  VoicemailDetectionToolConfig as _VoicemailDetectionToolConfig,
  voicemailDetectionToolConfig,
} from './VoicemailDetectionToolConfig';
import {
  UpdateStateToolConfigInput as _UpdateStateToolConfigInput,
  updateStateToolConfigInput,
} from './UpdateStateToolConfigInput';
import {
  KnowledgeBaseRagToolConfig as _KnowledgeBaseRagToolConfig,
  knowledgeBaseRagToolConfig,
} from './KnowledgeBaseRagToolConfig';
import {
  KnowledgeBaseToolConfig as _KnowledgeBaseToolConfig,
  knowledgeBaseToolConfig,
} from './KnowledgeBaseToolConfig';
import {
  StartProcedureToolConfig as _StartProcedureToolConfig,
  startProcedureToolConfig,
} from './StartProcedureToolConfig';
import {
  EndProcedureToolConfig as _EndProcedureToolConfig,
  endProcedureToolConfig,
} from './EndProcedureToolConfig';

export type SystemToolConfigInputParams =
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

export namespace SystemToolConfigInputParams {
  export interface EndCall extends _EndCallToolConfig {
    systemToolType: 'end_call';
  }
  export interface LanguageDetection extends _LanguageDetectionToolConfig {
    systemToolType: 'language_detection';
  }
  export interface TransferToAgent extends _TransferToAgentToolConfigInput {
    systemToolType: 'transfer_to_agent';
  }
  export interface TransferToNumber extends _TransferToNumberToolConfigInput {
    systemToolType: 'transfer_to_number';
  }
  export interface SkipTurn extends _SkipTurnToolConfig {
    systemToolType: 'skip_turn';
  }
  export interface PlayKeypadTouchTone extends _PlayDtmfToolConfig {
    systemToolType: 'play_keypad_touch_tone';
  }
  export interface VoicemailDetection extends _VoicemailDetectionToolConfig {
    systemToolType: 'voicemail_detection';
  }
  export interface UpdateState extends _UpdateStateToolConfigInput {
    systemToolType: 'update_state';
  }
  export interface KnowledgeBaseRag extends _KnowledgeBaseRagToolConfig {
    systemToolType: 'knowledge_base_rag';
  }
  export interface KnowledgeBase extends _KnowledgeBaseToolConfig {
    systemToolType: 'knowledge_base';
  }
  export interface StartProcedure extends _StartProcedureToolConfig {
    systemToolType: 'start_procedure';
  }
  export interface EndProcedure extends _EndProcedureToolConfig {
    systemToolType: 'end_procedure';
  }
}

export const systemToolConfigInputParams: core.serialization.Schema<
  any,
  SystemToolConfigInputParams
> = core.serialization.union(
  core.serialization.discriminant('systemToolType', 'system_tool_type'),
  {
    end_call: core.serialization.lazyObject(
      () => endCallToolConfig as unknown as core.serialization.ObjectSchema<any, any>,
    ),
    language_detection: core.serialization.lazyObject(
      () => languageDetectionToolConfig as unknown as core.serialization.ObjectSchema<any, any>,
    ),
    transfer_to_agent: core.serialization.lazyObject(
      () => transferToAgentToolConfigInput as unknown as core.serialization.ObjectSchema<any, any>,
    ),
    transfer_to_number: core.serialization.lazyObject(
      () => transferToNumberToolConfigInput as unknown as core.serialization.ObjectSchema<any, any>,
    ),
    skip_turn: core.serialization.lazyObject(
      () => skipTurnToolConfig as unknown as core.serialization.ObjectSchema<any, any>,
    ),
    play_keypad_touch_tone: core.serialization.lazyObject(
      () => playDtmfToolConfig as unknown as core.serialization.ObjectSchema<any, any>,
    ),
    voicemail_detection: core.serialization.lazyObject(
      () => voicemailDetectionToolConfig as unknown as core.serialization.ObjectSchema<any, any>,
    ),
    update_state: core.serialization.lazyObject(
      () => updateStateToolConfigInput as unknown as core.serialization.ObjectSchema<any, any>,
    ),
    knowledge_base_rag: core.serialization.lazyObject(
      () => knowledgeBaseRagToolConfig as unknown as core.serialization.ObjectSchema<any, any>,
    ),
    knowledge_base: core.serialization.lazyObject(
      () => knowledgeBaseToolConfig as unknown as core.serialization.ObjectSchema<any, any>,
    ),
    start_procedure: core.serialization.lazyObject(
      () => startProcedureToolConfig as unknown as core.serialization.ObjectSchema<any, any>,
    ),
    end_procedure: core.serialization.lazyObject(
      () => endProcedureToolConfig as unknown as core.serialization.ObjectSchema<any, any>,
    ),
  },
);
export const systemToolConfigInputParamsResponse = systemToolConfigInputParams;
export const systemToolConfigInputParamsRequest = systemToolConfigInputParams;
