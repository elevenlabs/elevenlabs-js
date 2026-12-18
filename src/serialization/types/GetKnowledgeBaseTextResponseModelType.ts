import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { getKnowledgeBaseTextResponseModelType } from '../../api/types/GetKnowledgeBaseTextResponseModelType';

export const GetKnowledgeBaseTextResponseModelType: core.serialization.Schema<
  GetKnowledgeBaseTextResponseModelType.Raw,
  ElevenLabs.GetKnowledgeBaseTextResponseModelType
> = getKnowledgeBaseTextResponseModelType;

export declare namespace GetKnowledgeBaseTextResponseModelType {
  export type Raw = 'text';
}
