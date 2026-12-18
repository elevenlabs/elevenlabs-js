export interface DeleteAnalysisItemsRequest {
  /** If set to true, the analysis item will be deleted regardless of whether it is used by any agents and it will be removed from the dependent agents and branches. */
  force?: boolean;
}
