export interface DeleteToolsRequest {
  /** If set to true, the tool will be deleted regardless of whether it is used by any agents and it will be removed from the dependent agents and branches. */
  force?: boolean;
}
