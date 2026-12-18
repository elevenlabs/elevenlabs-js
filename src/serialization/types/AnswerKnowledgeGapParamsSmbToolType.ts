import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { answerKnowledgeGapParamsSmbToolType } from '../../api/types/AnswerKnowledgeGapParamsSmbToolType';

export const AnswerKnowledgeGapParamsSmbToolType: core.serialization.Schema<
  AnswerKnowledgeGapParamsSmbToolType.Raw,
  ElevenLabs.AnswerKnowledgeGapParamsSmbToolType
> = answerKnowledgeGapParamsSmbToolType;

export declare namespace AnswerKnowledgeGapParamsSmbToolType {
  export type Raw = 'answer_knowledge_gap';
}
