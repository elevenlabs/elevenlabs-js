export interface ListTemplatesRequest {
  /** Pagination cursor: the `next_cursor` value of the previous page's response. Omit it for the first page. */
  cursor?: string;
  /** How many templates to return per page. Lower than the run list's ceiling because each row expands its versions' input and output schemas. */
  pageSize?: number;
  /** How many of each template's published versions to return, newest first. `has_more_versions` tells you when a template has more. */
  versionsPerTemplate?: number;
  /** Only return templates whose name or description contains this text. */
  search?: string;
}
