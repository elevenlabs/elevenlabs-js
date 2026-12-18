import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  createCrawlJobResponseModelRequest,
  createCrawlJobResponseModelResponse,
} from '../../api/types/CreateCrawlJobResponseModel';
import type { CrawlType } from './CrawlType';
import type { KnowledgeBaseFolderPathSegmentSummaryResponseModel } from './KnowledgeBaseFolderPathSegmentSummaryResponseModel';

export const CreateCrawlJobResponseModel: core.serialization.Schema<
  CreateCrawlJobResponseModel.Raw,
  ElevenLabs.CreateCrawlJobResponseModel
> = createCrawlJobResponseModelResponse;

export declare namespace CreateCrawlJobResponseModel {
  export interface Raw {
    id: string;
    type: CrawlType.Raw;
    root_folder_id: string;
    status: string;
    created_at: number;
    folder_path?: KnowledgeBaseFolderPathSegmentSummaryResponseModel.Raw[] | null;
  }
}
