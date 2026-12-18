import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  bodyCreateOrUpdateDeploymentsV1ConvaiAgentsAgentIdDeploymentsPostRequest,
  bodyCreateOrUpdateDeploymentsV1ConvaiAgentsAgentIdDeploymentsPostResponse,
} from '../../../../../../api/resources/agents/resources/deployments/types/BodyCreateOrUpdateDeploymentsV1ConvaiAgentsAgentIdDeploymentsPost';
import type { AgentDeploymentRequest } from '../../../../../types/AgentDeploymentRequest';

export const BodyCreateOrUpdateDeploymentsV1ConvaiAgentsAgentIdDeploymentsPost: core.serialization.Schema<
  BodyCreateOrUpdateDeploymentsV1ConvaiAgentsAgentIdDeploymentsPost.Raw,
  ElevenLabs.agents.deployments.BodyCreateOrUpdateDeploymentsV1ConvaiAgentsAgentIdDeploymentsPost
> = bodyCreateOrUpdateDeploymentsV1ConvaiAgentsAgentIdDeploymentsPostResponse;

export declare namespace BodyCreateOrUpdateDeploymentsV1ConvaiAgentsAgentIdDeploymentsPost {
  export interface Raw {
    deployment_request: AgentDeploymentRequest.Raw;
  }
}
