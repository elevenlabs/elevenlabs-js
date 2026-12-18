import * as core from '../../core';
import {
  AgentDeploymentRequestItem,
  agentDeploymentRequestItem,
} from './AgentDeploymentRequestItem';

export interface AgentDeploymentRequest {
  /** List of deployment requests */
  requests: AgentDeploymentRequestItem[];
}
/**
 * zurg schema for the AgentDeploymentRequest model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const agentDeploymentRequest: core.serialization.Schema<any, AgentDeploymentRequest> =
  core.serialization.object({
    requests: core.serialization.list(core.serialization.lazy(() => agentDeploymentRequestItem)),
  });
export const agentDeploymentRequestResponse = agentDeploymentRequest;
export const agentDeploymentRequestRequest = agentDeploymentRequest;
