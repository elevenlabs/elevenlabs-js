import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  knowledgeBaseLocatorRequest,
  knowledgeBaseLocatorResponse,
} from '../../api/types/KnowledgeBaseLocator';
import type { DocumentUsageModeEnum } from './DocumentUsageModeEnum';
import type { KnowledgeBaseDocumentType } from './KnowledgeBaseDocumentType';

export const KnowledgeBaseLocator: core.serialization.Schema<
  KnowledgeBaseLocator.Raw,
  ElevenLabs.KnowledgeBaseLocator
> = knowledgeBaseLocatorResponse;

export declare namespace KnowledgeBaseLocator {
  export interface Raw {
    type: KnowledgeBaseDocumentType.Raw;
    name: string;
    id: string;
    usage_mode?: DocumentUsageModeEnum.Raw | null;
  }
}
