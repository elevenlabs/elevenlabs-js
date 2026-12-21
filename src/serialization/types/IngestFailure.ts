import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { ingestFailure } from '../../api/types/IngestFailure';

export const IngestFailure: core.serialization.Schema<IngestFailure.Raw, ElevenLabs.IngestFailure> =
  ingestFailure;

export declare namespace IngestFailure {
  export type Raw =
    | 'blocked_url'
    | 'dns_failure'
    | 'host_unreachable'
    | 'access_refused'
    | 'crawl_timeout'
    | 'no_pages'
    | 'no_content'
    | 'upstream_timeout'
    | 'upstream_error'
    | 'unknown';
}
