export interface GetTemplatesRequest {
  /** How many of each template's published versions to return, newest first. `has_more_versions` tells you when a template has more. */
  versionsPerTemplate?: number;
}
