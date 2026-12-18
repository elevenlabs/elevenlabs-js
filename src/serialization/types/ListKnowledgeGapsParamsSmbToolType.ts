import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { listKnowledgeGapsParamsSmbToolType } from '../../api/types/ListKnowledgeGapsParamsSmbToolType';

export const ListKnowledgeGapsParamsSmbToolType: core.serialization.Schema<
  ListKnowledgeGapsParamsSmbToolType.Raw,
  ElevenLabs.ListKnowledgeGapsParamsSmbToolType
> = listKnowledgeGapsParamsSmbToolType;

export declare namespace ListKnowledgeGapsParamsSmbToolType {
  export type Raw = 'list_knowledge_gaps';
}
