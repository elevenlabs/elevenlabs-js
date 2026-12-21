import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { getKnowledgeBaseFileResponseModelType } from '../../api/types/GetKnowledgeBaseFileResponseModelType';

export const GetKnowledgeBaseFileResponseModelType: core.serialization.Schema<
  GetKnowledgeBaseFileResponseModelType.Raw,
  ElevenLabs.GetKnowledgeBaseFileResponseModelType
> = getKnowledgeBaseFileResponseModelType;

export declare namespace GetKnowledgeBaseFileResponseModelType {
  export type Raw = 'file';
}
