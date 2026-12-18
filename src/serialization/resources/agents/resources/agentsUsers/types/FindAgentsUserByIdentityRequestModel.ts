import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  findAgentsUserByIdentityRequestModelRequest,
  findAgentsUserByIdentityRequestModelResponse,
} from '../../../../../../api/resources/agents/resources/agentsUsers/types/FindAgentsUserByIdentityRequestModel';

export const FindAgentsUserByIdentityRequestModel: core.serialization.Schema<
  FindAgentsUserByIdentityRequestModel.Raw,
  ElevenLabs.agents.agentsUsers.FindAgentsUserByIdentityRequestModel
> = findAgentsUserByIdentityRequestModelResponse;

export declare namespace FindAgentsUserByIdentityRequestModel {
  export interface Raw {
    namespace?: string | null;
    value: string;
  }
}
