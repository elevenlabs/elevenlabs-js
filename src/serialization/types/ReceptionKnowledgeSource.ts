import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  receptionKnowledgeSourceRequest,
  receptionKnowledgeSourceResponse,
} from '../../api/types/ReceptionKnowledgeSource';
import type { IngestFailure } from './IngestFailure';
import type { KnowledgeSourceStatus } from './KnowledgeSourceStatus';
import type { KnowledgeSourceType } from './KnowledgeSourceType';
import type { UnixTimestamp } from '../../api/types/UnixTimestamp';

export const ReceptionKnowledgeSource: core.serialization.Schema<
  ReceptionKnowledgeSource.Raw,
  ElevenLabs.ReceptionKnowledgeSource
> = receptionKnowledgeSourceResponse;

export declare namespace ReceptionKnowledgeSource {
  export interface Raw {
    source_type?: KnowledgeSourceType.Raw | null;
    source_url?: string | null;
    last_scraped_at_unix?: number | null;
    original_filename?: string | null;
    content_type?: string | null;
    file_size_bytes?: number | null;
    status?: KnowledgeSourceStatus.Raw | null;
    error_message?: string | null;
    failure_reason?: IngestFailure.Raw | null;
    crawl_entire_site?: boolean | null;
    scraped_pages_count?: number | null;
    content_preview?: string | null;
    processing_started_at_unix?: number | null;
    id: string;
    created_at_unix?: UnixTimestamp | null;
    updated_at_unix?: UnixTimestamp | null;
  }
}
