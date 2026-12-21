export interface ListToolsRequest {
  /** Environment whose values are used when the MCP server URL, headers, or auth connection reference environment variables. Mirrors the environment a conversation would run in; defaults to production. */
  environment?: string;
}
