import type * as ElevenLabs from '../../../../../../../../api';
import * as core from '../../../../../../../../core';
import {
  refreshDocumentResponseRequest,
  refreshDocumentResponseResponse,
} from '../../../../../../../../api/resources/agents/resources/knowledgeBase/resources/document/types/RefreshDocumentResponse';
import type { GetKnowledgeBaseFileResponseModel as _GetKnowledgeBaseFileResponseModel } from '../../../../../../../types/GetKnowledgeBaseFileResponseModel';
import type { GetKnowledgeBaseFolderResponseModel as _GetKnowledgeBaseFolderResponseModel } from '../../../../../../../types/GetKnowledgeBaseFolderResponseModel';
import type { GetKnowledgeBaseTextResponseModel as _GetKnowledgeBaseTextResponseModel } from '../../../../../../../types/GetKnowledgeBaseTextResponseModel';
import type { GetKnowledgeBaseUrlResponseModel as _GetKnowledgeBaseUrlResponseModel } from '../../../../../../../types/GetKnowledgeBaseUrlResponseModel';

export const RefreshDocumentResponse: core.serialization.Schema<
  RefreshDocumentResponse.Raw,
  ElevenLabs.agents.knowledgeBase.document.RefreshDocumentResponse
> = refreshDocumentResponseResponse;

export declare namespace RefreshDocumentResponse {
  export type Raw =
    | RefreshDocumentResponse.Url
    | RefreshDocumentResponse.File
    | RefreshDocumentResponse.Text
    | RefreshDocumentResponse.Folder;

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
