import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { crawlStatus } from '../../api/types/CrawlStatus';

export const CrawlStatus: core.serialization.Schema<CrawlStatus.Raw, ElevenLabs.CrawlStatus> =
  crawlStatus;

export declare namespace CrawlStatus {
  export type Raw = 'queued' | 'processing' | 'succeeded' | 'failed' | 'skipped' | 'cancelled';
}
