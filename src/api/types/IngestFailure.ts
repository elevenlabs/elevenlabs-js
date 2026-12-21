import * as core from '../../core';

export const IngestFailure = {
  BlockedUrl: 'blocked_url',
  DnsFailure: 'dns_failure',
  HostUnreachable: 'host_unreachable',
  AccessRefused: 'access_refused',
  CrawlTimeout: 'crawl_timeout',
  NoPages: 'no_pages',
  NoContent: 'no_content',
  UpstreamTimeout: 'upstream_timeout',
  UpstreamError: 'upstream_error',
  Unknown: 'unknown',
} as const;

export type IngestFailure = (typeof IngestFailure)[keyof typeof IngestFailure];

export const ingestFailure: core.serialization.Schema<any, IngestFailure> =
  core.serialization.enum_([
    'blocked_url',
    'dns_failure',
    'host_unreachable',
    'access_refused',
    'crawl_timeout',
    'no_pages',
    'no_content',
    'upstream_timeout',
    'upstream_error',
    'unknown',
  ]);
