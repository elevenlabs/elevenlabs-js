import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  knowledgeBaseSummaryBatchSuccessfulResponseModelDataRequest,
  knowledgeBaseSummaryBatchSuccessfulResponseModelDataResponse,
} from '../../api/types/KnowledgeBaseSummaryBatchSuccessfulResponseModelData';
import type { GetKnowledgeBaseSummaryFileResponseModel as _GetKnowledgeBaseSummaryFileResponseModel } from './GetKnowledgeBaseSummaryFileResponseModel';
import type { GetKnowledgeBaseSummaryFolderResponseModel as _GetKnowledgeBaseSummaryFolderResponseModel } from './GetKnowledgeBaseSummaryFolderResponseModel';
import type { GetKnowledgeBaseSummaryTextResponseModel as _GetKnowledgeBaseSummaryTextResponseModel } from './GetKnowledgeBaseSummaryTextResponseModel';
import type { GetKnowledgeBaseSummaryUrlResponseModel as _GetKnowledgeBaseSummaryUrlResponseModel } from './GetKnowledgeBaseSummaryUrlResponseModel';

export const KnowledgeBaseSummaryBatchSuccessfulResponseModelData: core.serialization.Schema<
  KnowledgeBaseSummaryBatchSuccessfulResponseModelData.Raw,
  ElevenLabs.KnowledgeBaseSummaryBatchSuccessfulResponseModelData
> = knowledgeBaseSummaryBatchSuccessfulResponseModelDataResponse;

export declare namespace KnowledgeBaseSummaryBatchSuccessfulResponseModelData {
  export type Raw =
    | KnowledgeBaseSummaryBatchSuccessfulResponseModelData.Url
    | KnowledgeBaseSummaryBatchSuccessfulResponseModelData.File
    | KnowledgeBaseSummaryBatchSuccessfulResponseModelData.Text
    | KnowledgeBaseSummaryBatchSuccessfulResponseModelData.Folder;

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
