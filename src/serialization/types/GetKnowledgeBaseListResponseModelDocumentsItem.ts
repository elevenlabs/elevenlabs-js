import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  getKnowledgeBaseListResponseModelDocumentsItemRequest,
  getKnowledgeBaseListResponseModelDocumentsItemResponse,
} from '../../api/types/GetKnowledgeBaseListResponseModelDocumentsItem';
import type { GetKnowledgeBaseSummaryFileResponseModel as _GetKnowledgeBaseSummaryFileResponseModel } from './GetKnowledgeBaseSummaryFileResponseModel';
import type { GetKnowledgeBaseSummaryFolderResponseModel as _GetKnowledgeBaseSummaryFolderResponseModel } from './GetKnowledgeBaseSummaryFolderResponseModel';
import type { GetKnowledgeBaseSummaryTextResponseModel as _GetKnowledgeBaseSummaryTextResponseModel } from './GetKnowledgeBaseSummaryTextResponseModel';
import type { GetKnowledgeBaseSummaryUrlResponseModel as _GetKnowledgeBaseSummaryUrlResponseModel } from './GetKnowledgeBaseSummaryUrlResponseModel';

export const GetKnowledgeBaseListResponseModelDocumentsItem: core.serialization.Schema<
  GetKnowledgeBaseListResponseModelDocumentsItem.Raw,
  ElevenLabs.GetKnowledgeBaseListResponseModelDocumentsItem
> = getKnowledgeBaseListResponseModelDocumentsItemResponse;

export declare namespace GetKnowledgeBaseListResponseModelDocumentsItem {
  export type Raw =
    | GetKnowledgeBaseListResponseModelDocumentsItem.Url
    | GetKnowledgeBaseListResponseModelDocumentsItem.File
    | GetKnowledgeBaseListResponseModelDocumentsItem.Text
    | GetKnowledgeBaseListResponseModelDocumentsItem.Folder;

  export interface Url extends _GetKnowledgeBaseSummaryUrlResponseModel.Raw {
    type: 'url';
  }
  export interface File extends _GetKnowledgeBaseSummaryFileResponseModel.Raw {
    type: 'file';
  }
  export interface Text extends _GetKnowledgeBaseSummaryTextResponseModel.Raw {
    type: 'text';
  }
  export interface Folder extends _GetKnowledgeBaseSummaryFolderResponseModel.Raw {
    type: 'folder';
  }
}
