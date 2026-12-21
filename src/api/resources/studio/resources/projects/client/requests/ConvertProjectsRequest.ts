export interface ConvertProjectsRequest {
  /** Whether to also regenerate the converted paragraphs whose audio no longer matches the current settings. */
  regenerateOutdated?: boolean;
}
