import * as core from '../../../../../../../../core';
import {
  GetKnowledgeBaseUrlResponseModel as _GetKnowledgeBaseUrlResponseModel,
  getKnowledgeBaseUrlResponseModel,
} from '../../../../../../../types/GetKnowledgeBaseUrlResponseModel';
import {
  GetKnowledgeBaseFileResponseModel as _GetKnowledgeBaseFileResponseModel,
  getKnowledgeBaseFileResponseModel,
} from '../../../../../../../types/GetKnowledgeBaseFileResponseModel';
import {
  GetKnowledgeBaseTextResponseModel as _GetKnowledgeBaseTextResponseModel,
  getKnowledgeBaseTextResponseModel,
} from '../../../../../../../types/GetKnowledgeBaseTextResponseModel';
import {
  GetKnowledgeBaseFolderResponseModel as _GetKnowledgeBaseFolderResponseModel,
  getKnowledgeBaseFolderResponseModel,
} from '../../../../../../../types/GetKnowledgeBaseFolderResponseModel';

export type RefreshDocumentResponse =
  | RefreshDocumentResponse.Url
  | RefreshDocumentResponse.File
  | RefreshDocumentResponse.Text
  | RefreshDocumentResponse.Folder;

export namespace RefreshDocumentResponse {
  export interface Url extends _GetKnowledgeBaseUrlResponseModel {
    type: 'url';
  }
  export interface File extends _GetKnowledgeBaseFileResponseModel {
    type: 'file';
  }
  export interface Text extends _GetKnowledgeBaseTextResponseModel {
    type: 'text';
  }
  export interface Folder extends _GetKnowledgeBaseFolderResponseModel {
    type: 'folder';
  }
}

export const refreshDocumentResponse: core.serialization.Schema<any, RefreshDocumentResponse> =
  core.serialization.union(core.serialization.discriminant('type', 'type'), {
    url: core.serialization.lazyObject(
      () =>
        getKnowledgeBaseUrlResponseModel as unknown as core.serialization.ObjectSchema<any, any>,
    ),
    file: core.serialization.lazyObject(
      () =>
        getKnowledgeBaseFileResponseModel as unknown as core.serialization.ObjectSchema<any, any>,
    ),
    text: core.serialization.lazyObject(
      () =>
        getKnowledgeBaseTextResponseModel as unknown as core.serialization.ObjectSchema<any, any>,
    ),
    folder: core.serialization.lazyObject(
      () =>
        getKnowledgeBaseFolderResponseModel as unknown as core.serialization.ObjectSchema<any, any>,
    ),
  });
export const refreshDocumentResponseResponse = refreshDocumentResponse;
export const refreshDocumentResponseRequest = refreshDocumentResponse;
