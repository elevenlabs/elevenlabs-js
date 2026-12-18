import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { knowledgeBaseDependentType } from '../../api/types/KnowledgeBaseDependentType';

export const KnowledgeBaseDependentType: core.serialization.Schema<
  KnowledgeBaseDependentType.Raw,
  ElevenLabs.KnowledgeBaseDependentType
> = knowledgeBaseDependentType;

export declare namespace KnowledgeBaseDependentType {
  export type Raw = 'direct' | 'transitive' | 'all';
}
