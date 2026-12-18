export interface DeleteAgentsRequest {
  /** If set to true, the agent is deleted even if other agents use it as a subagent, and it is removed from those agents and their branches. */
  force?: boolean;
}
