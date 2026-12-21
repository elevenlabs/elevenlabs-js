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

export type KnowledgeBaseSummaryBatchSuccessfulResponseModelData =
  | KnowledgeBaseSummaryBatchSuccessfulResponseModelData.Url
  | KnowledgeBaseSummaryBatchSuccessfulResponseModelData.File
  | KnowledgeBaseSummaryBatchSuccessfulResponseModelData.Text
  | KnowledgeBaseSummaryBatchSuccessfulResponseModelData.Folder;

export namespace KnowledgeBaseSummaryBatchSuccessfulResponseModelData {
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

export const knowledgeBaseSummaryBatchSuccessfulResponseModelData: core.serialization.Schema<
  any,
  KnowledgeBaseSummaryBatchSuccessfulResponseModelData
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
export const knowledgeBaseSummaryBatchSuccessfulResponseModelDataResponse =
  knowledgeBaseSummaryBatchSuccessfulResponseModelData;
export const knowledgeBaseSummaryBatchSuccessfulResponseModelDataRequest =
  knowledgeBaseSummaryBatchSuccessfulResponseModelData;
