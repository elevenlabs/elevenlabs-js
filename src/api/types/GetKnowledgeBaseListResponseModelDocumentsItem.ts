import * as core from '../../core';
import {
  GetKnowledgeBaseSummaryUrlResponseModel as _GetKnowledgeBaseSummaryUrlResponseModel,
  getKnowledgeBaseSummaryUrlResponseModel,
} from './GetKnowledgeBaseSummaryUrlResponseModel';
import {
  GetKnowledgeBaseSummaryFileResponseModel as _GetKnowledgeBaseSummaryFileResponseModel,
  getKnowledgeBaseSummaryFileResponseModel,
} from './GetKnowledgeBaseSummaryFileResponseModel';
import {
  GetKnowledgeBaseSummaryTextResponseModel as _GetKnowledgeBaseSummaryTextResponseModel,
  getKnowledgeBaseSummaryTextResponseModel,
} from './GetKnowledgeBaseSummaryTextResponseModel';
import {
  GetKnowledgeBaseSummaryFolderResponseModel as _GetKnowledgeBaseSummaryFolderResponseModel,
  getKnowledgeBaseSummaryFolderResponseModel,
} from './GetKnowledgeBaseSummaryFolderResponseModel';

export type GetKnowledgeBaseListResponseModelDocumentsItem =
  | GetKnowledgeBaseListResponseModelDocumentsItem.Url
  | GetKnowledgeBaseListResponseModelDocumentsItem.File
  | GetKnowledgeBaseListResponseModelDocumentsItem.Text
  | GetKnowledgeBaseListResponseModelDocumentsItem.Folder;

export namespace GetKnowledgeBaseListResponseModelDocumentsItem {
  export interface Url extends _GetKnowledgeBaseSummaryUrlResponseModel {
    type: 'url';
  }
  export interface File extends _GetKnowledgeBaseSummaryFileResponseModel {
    type: 'file';
  }
  export interface Text extends _GetKnowledgeBaseSummaryTextResponseModel {
    type: 'text';
  }
  export interface Folder extends _GetKnowledgeBaseSummaryFolderResponseModel {
    type: 'folder';
  }
}

export const getKnowledgeBaseListResponseModelDocumentsItem: core.serialization.Schema<
  any,
  GetKnowledgeBaseListResponseModelDocumentsItem
> = core.serialization.union(core.serialization.discriminant('type', 'type'), {
  url: core.serialization.lazyObject(
    () =>
      getKnowledgeBaseSummaryUrlResponseModel as unknown as core.serialization.ObjectSchema<
        any,
        any
      >,
  ),
  file: core.serialization.lazyObject(
    () =>
      getKnowledgeBaseSummaryFileResponseModel as unknown as core.serialization.ObjectSchema<
        any,
        any
      >,
  ),
  text: core.serialization.lazyObject(
    () =>
      getKnowledgeBaseSummaryTextResponseModel as unknown as core.serialization.ObjectSchema<
        any,
        any
      >,
  ),
  folder: core.serialization.lazyObject(
    () =>
      getKnowledgeBaseSummaryFolderResponseModel as unknown as core.serialization.ObjectSchema<
        any,
        any
      >,
  ),
});
export const getKnowledgeBaseListResponseModelDocumentsItemResponse =
  getKnowledgeBaseListResponseModelDocumentsItem;
export const getKnowledgeBaseListResponseModelDocumentsItemRequest =
  getKnowledgeBaseListResponseModelDocumentsItem;
