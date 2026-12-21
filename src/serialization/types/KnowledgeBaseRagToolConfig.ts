import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  knowledgeBaseRagToolConfigRequest,
  knowledgeBaseRagToolConfigResponse,
} from '../../api/types/KnowledgeBaseRagToolConfig';

export const KnowledgeBaseRagToolConfig: core.serialization.Schema<
  KnowledgeBaseRagToolConfig.Raw,
  ElevenLabs.KnowledgeBaseRagToolConfig
> = knowledgeBaseRagToolConfigResponse;

export declare namespace KnowledgeBaseRagToolConfig {
  export interface Raw {}
}
