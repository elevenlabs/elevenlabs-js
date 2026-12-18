import type * as ElevenLabs from '../../../../../../../../api';
import * as core from '../../../../../../../../core';
import {
  bodyCreateCrawlJobV1ConvaiKnowledgeBaseCrawlPostRequest,
  bodyCreateCrawlJobV1ConvaiKnowledgeBaseCrawlPostResponse,
} from '../../../../../../../../api/resources/agents/resources/knowledgeBase/resources/crawlJobs/types/BodyCreateCrawlJobV1ConvaiKnowledgeBaseCrawlPost';

export const BodyCreateCrawlJobV1ConvaiKnowledgeBaseCrawlPost: core.serialization.Schema<
  BodyCreateCrawlJobV1ConvaiKnowledgeBaseCrawlPost.Raw,
  ElevenLabs.agents.knowledgeBase.crawlJobs.BodyCreateCrawlJobV1ConvaiKnowledgeBaseCrawlPost
> = bodyCreateCrawlJobV1ConvaiKnowledgeBaseCrawlPostResponse;

export declare namespace BodyCreateCrawlJobV1ConvaiKnowledgeBaseCrawlPost {
  export interface Raw {
    url: string;
    max_depth?: number | null;
    max_pages?: number | null;
    pattern?: string | null;
    exclude_patterns?: string[] | null;
    sitemap_urls?: string[] | null;
    parent_folder_id?: string | null;
    enable_auto_sync?: boolean | null;
    auto_remove?: boolean | null;
    auto_discover?: boolean | null;
    minimum_frequency_days?: number | null;
  }
}
