import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { crawlType } from '../../api/types/CrawlType';

export const CrawlType: core.serialization.Schema<CrawlType.Raw, ElevenLabs.CrawlType> = crawlType;

export declare namespace CrawlType {
  export type Raw = 'discovery' | 'sitemap';
}
