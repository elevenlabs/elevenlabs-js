import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  getCrawlJobResponseModelRequest,
  getCrawlJobResponseModelResponse,
} from '../../api/types/GetCrawlJobResponseModel';
import type { CrawlStatus } from './CrawlStatus';
import type { CrawlType } from './CrawlType';

export const GetCrawlJobResponseModel: core.serialization.Schema<
  GetCrawlJobResponseModel.Raw,
  ElevenLabs.GetCrawlJobResponseModel
> = getCrawlJobResponseModelResponse;

export declare namespace GetCrawlJobResponseModel {
  export interface Raw {
    type?: CrawlType.Raw | null;
    seed_url: string;
    pattern?: string | null;
    exclude_patterns?: string[] | null;
    max_pages: number;
    auto_discover?: boolean | null;
    status?: CrawlStatus.Raw | null;
    pages_identified?: number | null;
    pages_scraped?: number | null;
    pages_skipped?: number | null;
    pages_failed?: number | null;
    root_folder_id: string;
    updated_at: number;
    id: string;
    created_at: number;
  }
}
