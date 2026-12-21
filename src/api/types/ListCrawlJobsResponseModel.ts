import * as core from '../../core';
import { GetCrawlJobResponseModel, getCrawlJobResponseModel } from './GetCrawlJobResponseModel';

export interface ListCrawlJobsResponseModel {
  crawlJobs: GetCrawlJobResponseModel[];
  nextCursor?: string;
}
/**
 * zurg schema for the ListCrawlJobsResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const listCrawlJobsResponseModel: core.serialization.Schema<
  any,
  ListCrawlJobsResponseModel
> = core.serialization.object({
  crawlJobs: core.serialization.property(
    'crawl_jobs',
    core.serialization.list(core.serialization.lazy(() => getCrawlJobResponseModel)),
  ),
  nextCursor: core.serialization.property('next_cursor', core.serialization.string().optional()),
});
export const listCrawlJobsResponseModelResponse = listCrawlJobsResponseModel;
export const listCrawlJobsResponseModelRequest = listCrawlJobsResponseModel;
