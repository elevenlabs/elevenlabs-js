import * as core from '../../core';
import {
  AnswerKnowledgeGapParamsSmbToolType,
  answerKnowledgeGapParamsSmbToolType,
} from './AnswerKnowledgeGapParamsSmbToolType';

export interface AnswerKnowledgeGapParams {
  smbToolType?: AnswerKnowledgeGapParamsSmbToolType;
}
/**
 * zurg schema for the AnswerKnowledgeGapParams model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const answerKnowledgeGapParams: core.serialization.Schema<any, AnswerKnowledgeGapParams> =
  core.serialization.object({
    smbToolType: core.serialization.property(
      'smb_tool_type',
      core.serialization.lazy(() => answerKnowledgeGapParamsSmbToolType).optional(),
    ),
  });
export const answerKnowledgeGapParamsResponse = answerKnowledgeGapParams;
export const answerKnowledgeGapParamsRequest = answerKnowledgeGapParams;
