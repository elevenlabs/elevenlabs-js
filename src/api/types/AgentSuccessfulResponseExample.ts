import * as core from '../../core';
import {
  AgentSuccessfulResponseExampleType,
  agentSuccessfulResponseExampleType,
} from './AgentSuccessfulResponseExampleType';

export interface AgentSuccessfulResponseExample {
  response: string;
  type: AgentSuccessfulResponseExampleType;
}
/**
 * zurg schema for the AgentSuccessfulResponseExample model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const agentSuccessfulResponseExample: core.serialization.Schema<
  any,
  AgentSuccessfulResponseExample
> = core.serialization.object({
  response: core.serialization.string(),
  type: core.serialization.lazy(() => agentSuccessfulResponseExampleType),
});
export const agentSuccessfulResponseExampleResponse = agentSuccessfulResponseExample;
export const agentSuccessfulResponseExampleRequest = agentSuccessfulResponseExample;
