import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { listCustomerFacingAgentsParamsSmbToolType } from '../../api/types/ListCustomerFacingAgentsParamsSmbToolType';

export const ListCustomerFacingAgentsParamsSmbToolType: core.serialization.Schema<
  ListCustomerFacingAgentsParamsSmbToolType.Raw,
  ElevenLabs.ListCustomerFacingAgentsParamsSmbToolType
> = listCustomerFacingAgentsParamsSmbToolType;

export declare namespace ListCustomerFacingAgentsParamsSmbToolType {
  export type Raw = 'list_customer_facing_agents';
}
