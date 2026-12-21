import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { knowledgeSourceType } from '../../api/types/KnowledgeSourceType';

export const KnowledgeSourceType: core.serialization.Schema<
  KnowledgeSourceType.Raw,
  ElevenLabs.KnowledgeSourceType
> = knowledgeSourceType;

export declare namespace KnowledgeSourceType {
  export type Raw = 'file' | 'url';
}
