import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  listCrawlJobsResponseModelRequest,
  listCrawlJobsResponseModelResponse,
} from '../../api/types/ListCrawlJobsResponseModel';
import type { GetCrawlJobResponseModel } from './GetCrawlJobResponseModel';

export const ListCrawlJobsResponseModel: core.serialization.Schema<
  ListCrawlJobsResponseModel.Raw,
  ElevenLabs.ListCrawlJobsResponseModel
> = listCrawlJobsResponseModelResponse;

export declare namespace ListCrawlJobsResponseModel {
  export interface Raw {
    crawl_jobs: GetCrawlJobResponseModel.Raw[];
    next_cursor?: string | null;
  }
}
