import * as core from '../../core';
import {
  AgentFailureResponseExampleType,
  agentFailureResponseExampleType,
} from './AgentFailureResponseExampleType';

export interface AgentFailureResponseExample {
  response: string;
  type: AgentFailureResponseExampleType;
}
/**
 * zurg schema for the AgentFailureResponseExample model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const agentFailureResponseExample: core.serialization.Schema<
  any,
  AgentFailureResponseExample
> = core.serialization.object({
  response: core.serialization.string(),
  type: core.serialization.lazy(() => agentFailureResponseExampleType),
});
export const agentFailureResponseExampleResponse = agentFailureResponseExample;
export const agentFailureResponseExampleRequest = agentFailureResponseExample;
