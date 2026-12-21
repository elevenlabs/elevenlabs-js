import type * as ElevenLabs from '../../../../../../../../api';
import * as core from '../../../../../../../../core';
import {
  updateFileDocumentResponseRequest,
  updateFileDocumentResponseResponse,
} from '../../../../../../../../api/resources/agents/resources/knowledgeBase/resources/document/types/UpdateFileDocumentResponse';
import type { GetKnowledgeBaseFileResponseModel as _GetKnowledgeBaseFileResponseModel } from '../../../../../../../types/GetKnowledgeBaseFileResponseModel';
import type { GetKnowledgeBaseFolderResponseModel as _GetKnowledgeBaseFolderResponseModel } from '../../../../../../../types/GetKnowledgeBaseFolderResponseModel';
import type { GetKnowledgeBaseTextResponseModel as _GetKnowledgeBaseTextResponseModel } from '../../../../../../../types/GetKnowledgeBaseTextResponseModel';
import type { GetKnowledgeBaseUrlResponseModel as _GetKnowledgeBaseUrlResponseModel } from '../../../../../../../types/GetKnowledgeBaseUrlResponseModel';

export const UpdateFileDocumentResponse: core.serialization.Schema<
  UpdateFileDocumentResponse.Raw,
  ElevenLabs.agents.knowledgeBase.document.UpdateFileDocumentResponse
> = updateFileDocumentResponseResponse;

export declare namespace UpdateFileDocumentResponse {
  export type Raw =
    | UpdateFileDocumentResponse.Url
    | UpdateFileDocumentResponse.File
    | UpdateFileDocumentResponse.Text
    | UpdateFileDocumentResponse.Folder;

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
