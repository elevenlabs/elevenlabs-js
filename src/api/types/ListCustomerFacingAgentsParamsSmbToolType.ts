import * as core from '../../core';

export const ListCustomerFacingAgentsParamsSmbToolType = {
  ListCustomerFacingAgents: 'list_customer_facing_agents',
} as const;

export type ListCustomerFacingAgentsParamsSmbToolType =
  (typeof ListCustomerFacingAgentsParamsSmbToolType)[keyof typeof ListCustomerFacingAgentsParamsSmbToolType];

export const listCustomerFacingAgentsParamsSmbToolType: core.serialization.Schema<
  any,
  ListCustomerFacingAgentsParamsSmbToolType
> = core.serialization.stringLiteral('list_customer_facing_agents');
