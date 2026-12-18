import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  knowledgeBaseToolInfoRequest,
  knowledgeBaseToolInfoResponse,
} from '../../api/types/KnowledgeBaseToolInfo';
import type { SearchStrategy } from './SearchStrategy';

export const KnowledgeBaseToolInfo: core.serialization.Schema<
  KnowledgeBaseToolInfo.Raw,
  ElevenLabs.KnowledgeBaseToolInfo
> = knowledgeBaseToolInfoResponse;

export declare namespace KnowledgeBaseToolInfo {
  export interface Raw {
    enabled_strategies?: SearchStrategy.Raw[] | null;
  }
}
