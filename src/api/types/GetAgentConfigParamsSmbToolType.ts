import * as core from '../../core';

export const GetAgentConfigParamsSmbToolType = {
  GetAgentConfig: 'get_agent_config',
} as const;

export type GetAgentConfigParamsSmbToolType =
  (typeof GetAgentConfigParamsSmbToolType)[keyof typeof GetAgentConfigParamsSmbToolType];

export const getAgentConfigParamsSmbToolType: core.serialization.Schema<
  any,
  GetAgentConfigParamsSmbToolType
> = core.serialization.stringLiteral('get_agent_config');
