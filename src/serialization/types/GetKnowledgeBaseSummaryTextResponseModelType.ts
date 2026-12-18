import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { getKnowledgeBaseSummaryTextResponseModelType } from '../../api/types/GetKnowledgeBaseSummaryTextResponseModelType';

export const GetKnowledgeBaseSummaryTextResponseModelType: core.serialization.Schema<
  GetKnowledgeBaseSummaryTextResponseModelType.Raw,
  ElevenLabs.GetKnowledgeBaseSummaryTextResponseModelType
> = getKnowledgeBaseSummaryTextResponseModelType;

export declare namespace GetKnowledgeBaseSummaryTextResponseModelType {
  export type Raw = 'text';
}
