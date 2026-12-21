import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { getKnowledgeBaseSummaryFolderResponseModelType } from '../../api/types/GetKnowledgeBaseSummaryFolderResponseModelType';

export const GetKnowledgeBaseSummaryFolderResponseModelType: core.serialization.Schema<
  GetKnowledgeBaseSummaryFolderResponseModelType.Raw,
  ElevenLabs.GetKnowledgeBaseSummaryFolderResponseModelType
> = getKnowledgeBaseSummaryFolderResponseModelType;

export declare namespace GetKnowledgeBaseSummaryFolderResponseModelType {
  export type Raw = 'folder';
}
