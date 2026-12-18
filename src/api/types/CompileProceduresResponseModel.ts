import * as core from '../../core';
import {
  AgentWorkflowResponseModel,
  agentWorkflowResponseModel,
} from './AgentWorkflowResponseModel';

export interface CompileProceduresResponseModel {
  workflow: AgentWorkflowResponseModel;
}
/**
 * zurg schema for the CompileProceduresResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const compileProceduresResponseModel: core.serialization.Schema<
  any,
  CompileProceduresResponseModel
> = core.serialization.object({
  workflow: core.serialization.lazy(() => agentWorkflowResponseModel),
});
export const compileProceduresResponseModelResponse = compileProceduresResponseModel;
export const compileProceduresResponseModelRequest = compileProceduresResponseModel;
