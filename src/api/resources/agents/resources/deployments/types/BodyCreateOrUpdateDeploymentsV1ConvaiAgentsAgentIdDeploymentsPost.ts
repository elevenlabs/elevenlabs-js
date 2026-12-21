import * as core from '../../../../../../core';
import {
  AgentDeploymentRequest,
  agentDeploymentRequest,
} from '../../../../../types/AgentDeploymentRequest';

export interface BodyCreateOrUpdateDeploymentsV1ConvaiAgentsAgentIdDeploymentsPost {
  deploymentRequest: AgentDeploymentRequest;
}
/**
 * zurg schema for the BodyCreateOrUpdateDeploymentsV1ConvaiAgentsAgentIdDeploymentsPost model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bodyCreateOrUpdateDeploymentsV1ConvaiAgentsAgentIdDeploymentsPost: core.serialization.Schema<
  any,
  BodyCreateOrUpdateDeploymentsV1ConvaiAgentsAgentIdDeploymentsPost
> = core.serialization.object({
  deploymentRequest: core.serialization.property(
    'deployment_request',
    core.serialization.lazy(() => agentDeploymentRequest),
  ),
});
export const bodyCreateOrUpdateDeploymentsV1ConvaiAgentsAgentIdDeploymentsPostResponse =
  bodyCreateOrUpdateDeploymentsV1ConvaiAgentsAgentIdDeploymentsPost;
export const bodyCreateOrUpdateDeploymentsV1ConvaiAgentsAgentIdDeploymentsPostRequest =
  bodyCreateOrUpdateDeploymentsV1ConvaiAgentsAgentIdDeploymentsPost;
