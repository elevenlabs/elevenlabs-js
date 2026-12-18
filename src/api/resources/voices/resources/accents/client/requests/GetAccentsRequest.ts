export interface GetAccentsRequest {
  /** If provided, only accents for this language code are returned. */
  language?: string;
  /** If provided, returns the accents available for this model. Defaults to the most complete accent list when omitted. */
  modelId?: string;
}
