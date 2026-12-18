import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  knowledgeBaseToolConfigRequest,
  knowledgeBaseToolConfigResponse,
} from '../../api/types/KnowledgeBaseToolConfig';
import type { SearchStrategy } from './SearchStrategy';

export const KnowledgeBaseToolConfig: core.serialization.Schema<
  KnowledgeBaseToolConfig.Raw,
  ElevenLabs.KnowledgeBaseToolConfig
> = knowledgeBaseToolConfigResponse;

export declare namespace KnowledgeBaseToolConfig {
  export interface Raw {
    enabled_strategies?: SearchStrategy.Raw[] | null;
  }
}
