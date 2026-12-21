export interface AddUrlRequest {
  /** The customer workspace a reseller's API key acts on. */
  xiWorkspaceId: string;
  /** The HTTPS page or site to read. */
  url: string;
  /** Crawl the whole site instead of only the page at url. */
  crawlEntireSite?: boolean;
}
