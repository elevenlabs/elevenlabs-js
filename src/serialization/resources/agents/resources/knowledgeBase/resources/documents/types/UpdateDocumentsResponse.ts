import type * as ElevenLabs from '../../../../../../../../api';
import * as core from '../../../../../../../../core';
import {
  updateDocumentsResponseRequest,
  updateDocumentsResponseResponse,
} from '../../../../../../../../api/resources/agents/resources/knowledgeBase/resources/documents/types/UpdateDocumentsResponse';
import type { GetKnowledgeBaseFileResponseModel as _GetKnowledgeBaseFileResponseModel } from '../../../../../../../types/GetKnowledgeBaseFileResponseModel';
import type { GetKnowledgeBaseFolderResponseModel as _GetKnowledgeBaseFolderResponseModel } from '../../../../../../../types/GetKnowledgeBaseFolderResponseModel';
import type { GetKnowledgeBaseTextResponseModel as _GetKnowledgeBaseTextResponseModel } from '../../../../../../../types/GetKnowledgeBaseTextResponseModel';
import type { GetKnowledgeBaseUrlResponseModel as _GetKnowledgeBaseUrlResponseModel } from '../../../../../../../types/GetKnowledgeBaseUrlResponseModel';

export const UpdateDocumentsResponse: core.serialization.Schema<
  UpdateDocumentsResponse.Raw,
  ElevenLabs.agents.knowledgeBase.documents.UpdateDocumentsResponse
> = updateDocumentsResponseResponse;

export declare namespace UpdateDocumentsResponse {
  export type Raw =
    | UpdateDocumentsResponse.Url
    | UpdateDocumentsResponse.File
    | UpdateDocumentsResponse.Text
    | UpdateDocumentsResponse.Folder;

  export interface Url extends _GetKnowledgeBaseUrlResponseModel.Raw {
    type: 'url';
  }
  export interface File extends _GetKnowledgeBaseFileResponseModel.Raw {
    type: 'file';
  }
  export interface Text extends _GetKnowledgeBaseTextResponseModel.Raw {
    type: 'text';
  }
  export interface Folder extends _GetKnowledgeBaseFolderResponseModel.Raw {
    type: 'folder';
  }
}
