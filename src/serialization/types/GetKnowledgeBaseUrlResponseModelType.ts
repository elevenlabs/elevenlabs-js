import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { getKnowledgeBaseUrlResponseModelType } from '../../api/types/GetKnowledgeBaseUrlResponseModelType';

export const GetKnowledgeBaseUrlResponseModelType: core.serialization.Schema<
  GetKnowledgeBaseUrlResponseModelType.Raw,
  ElevenLabs.GetKnowledgeBaseUrlResponseModelType
> = getKnowledgeBaseUrlResponseModelType;

export declare namespace GetKnowledgeBaseUrlResponseModelType {
  export type Raw = 'url';
}
