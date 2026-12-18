import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { getKnowledgeBaseSummaryFileResponseModelType } from '../../api/types/GetKnowledgeBaseSummaryFileResponseModelType';

export const GetKnowledgeBaseSummaryFileResponseModelType: core.serialization.Schema<
  GetKnowledgeBaseSummaryFileResponseModelType.Raw,
  ElevenLabs.GetKnowledgeBaseSummaryFileResponseModelType
> = getKnowledgeBaseSummaryFileResponseModelType;

export declare namespace GetKnowledgeBaseSummaryFileResponseModelType {
  export type Raw = 'file';
}
