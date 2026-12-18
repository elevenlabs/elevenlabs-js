import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { getKnowledgeBaseListResponseModelDocumentsItem } from '../../api/types/GetKnowledgeBaseListResponseModelDocumentsItem';
import type { GetKnowledgeBaseListResponseModelDocumentsItem } from './GetKnowledgeBaseListResponseModelDocumentsItem';

export const GetKnowledgeBaseListResponseModelDocuments: core.serialization.Schema<
  GetKnowledgeBaseListResponseModelDocuments.Raw,
  ElevenLabs.GetKnowledgeBaseListResponseModelDocuments
> = core.serialization.list(
  core.serialization.lazy(() => getKnowledgeBaseListResponseModelDocumentsItem),
);

export declare namespace GetKnowledgeBaseListResponseModelDocuments {
  export type Raw = GetKnowledgeBaseListResponseModelDocumentsItem.Raw[];
}
