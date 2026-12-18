import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  knowledgeBaseContentSearchResultDocumentRequest,
  knowledgeBaseContentSearchResultDocumentResponse,
} from '../../api/types/KnowledgeBaseContentSearchResultDocument';
import type { GetKnowledgeBaseSummaryFileResponseModel as _GetKnowledgeBaseSummaryFileResponseModel } from './GetKnowledgeBaseSummaryFileResponseModel';
import type { GetKnowledgeBaseSummaryFolderResponseModel as _GetKnowledgeBaseSummaryFolderResponseModel } from './GetKnowledgeBaseSummaryFolderResponseModel';
import type { GetKnowledgeBaseSummaryTextResponseModel as _GetKnowledgeBaseSummaryTextResponseModel } from './GetKnowledgeBaseSummaryTextResponseModel';
import type { GetKnowledgeBaseSummaryUrlResponseModel as _GetKnowledgeBaseSummaryUrlResponseModel } from './GetKnowledgeBaseSummaryUrlResponseModel';

export const KnowledgeBaseContentSearchResultDocument: core.serialization.Schema<
  KnowledgeBaseContentSearchResultDocument.Raw,
  ElevenLabs.KnowledgeBaseContentSearchResultDocument
> = knowledgeBaseContentSearchResultDocumentResponse;

export declare namespace KnowledgeBaseContentSearchResultDocument {
  export type Raw =
    | KnowledgeBaseContentSearchResultDocument.Url
    | KnowledgeBaseContentSearchResultDocument.File
    | KnowledgeBaseContentSearchResultDocument.Text
    | KnowledgeBaseContentSearchResultDocument.Folder;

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
