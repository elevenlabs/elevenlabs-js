import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { getKnowledgeBaseSummaryUrlResponseModelType } from '../../api/types/GetKnowledgeBaseSummaryUrlResponseModelType';

export const GetKnowledgeBaseSummaryUrlResponseModelType: core.serialization.Schema<
  GetKnowledgeBaseSummaryUrlResponseModelType.Raw,
  ElevenLabs.GetKnowledgeBaseSummaryUrlResponseModelType
> = getKnowledgeBaseSummaryUrlResponseModelType;

export declare namespace GetKnowledgeBaseSummaryUrlResponseModelType {
  export type Raw = 'url';
}
