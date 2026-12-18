import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  listCustomerFacingAgentsParamsRequest,
  listCustomerFacingAgentsParamsResponse,
} from '../../api/types/ListCustomerFacingAgentsParams';
import type { ListCustomerFacingAgentsParamsSmbToolType } from './ListCustomerFacingAgentsParamsSmbToolType';

export const ListCustomerFacingAgentsParams: core.serialization.Schema<
  ListCustomerFacingAgentsParams.Raw,
  ElevenLabs.ListCustomerFacingAgentsParams
> = listCustomerFacingAgentsParamsResponse;

export declare namespace ListCustomerFacingAgentsParams {
  export interface Raw {
    smb_tool_type?: ListCustomerFacingAgentsParamsSmbToolType.Raw | null;
  }
}
