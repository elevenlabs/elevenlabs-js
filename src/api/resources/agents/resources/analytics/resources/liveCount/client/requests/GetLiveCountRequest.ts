export interface GetLiveCountRequest {
  /** The id of an agent to restrict the analytics to. */
  agentId?: string;
  /** Restrict analytics to the union of the given agents. Takes precedence over `agent_id` when both are supplied. */
  agentIds?: string | string[];
}
