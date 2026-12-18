import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  answerKnowledgeGapParamsRequest,
  answerKnowledgeGapParamsResponse,
} from '../../api/types/AnswerKnowledgeGapParams';
import type { AnswerKnowledgeGapParamsSmbToolType } from './AnswerKnowledgeGapParamsSmbToolType';

export const AnswerKnowledgeGapParams: core.serialization.Schema<
  AnswerKnowledgeGapParams.Raw,
  ElevenLabs.AnswerKnowledgeGapParams
> = answerKnowledgeGapParamsResponse;

export declare namespace AnswerKnowledgeGapParams {
  export interface Raw {
    smb_tool_type?: AnswerKnowledgeGapParamsSmbToolType.Raw | null;
  }
}
