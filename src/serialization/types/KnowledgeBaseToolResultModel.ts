import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  knowledgeBaseToolResultModelRequest,
  knowledgeBaseToolResultModelResponse,
} from '../../api/types/KnowledgeBaseToolResultModel';
import type { KnowledgeBaseToolResultModelEntriesItem } from './KnowledgeBaseToolResultModelEntriesItem';
import type { KnowledgeBaseToolStatus } from './KnowledgeBaseToolStatus';

export const KnowledgeBaseToolResultModel: core.serialization.Schema<
  KnowledgeBaseToolResultModel.Raw,
  ElevenLabs.KnowledgeBaseToolResultModel
> = knowledgeBaseToolResultModelResponse;

export declare namespace KnowledgeBaseToolResultModel {
  export interface Raw {
    status?: KnowledgeBaseToolStatus.Raw | null;
    chunk_count?: number | null;
    message?: string | null;
    entries?: KnowledgeBaseToolResultModelEntriesItem.Raw[] | null;
  }
}
