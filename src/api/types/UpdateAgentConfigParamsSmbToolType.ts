import * as core from '../../core';

export const UpdateAgentConfigParamsSmbToolType = {
  UpdateAgentConfig: 'update_agent_config',
} as const;

export type UpdateAgentConfigParamsSmbToolType =
  (typeof UpdateAgentConfigParamsSmbToolType)[keyof typeof UpdateAgentConfigParamsSmbToolType];

export const updateAgentConfigParamsSmbToolType: core.serialization.Schema<
  any,
  UpdateAgentConfigParamsSmbToolType
> = core.serialization.stringLiteral('update_agent_config');
