import * as core from '../../core';
import { FeatureStatusCommonModel, featureStatusCommonModel } from './FeatureStatusCommonModel';

export interface WorkflowFeaturesUsageCommonModel {
  enabled?: boolean;
  toolNode?: FeatureStatusCommonModel;
  standaloneAgentNode?: FeatureStatusCommonModel;
  phoneNumberNode?: FeatureStatusCommonModel;
  endNode?: FeatureStatusCommonModel;
  overrideAgentNode?: FeatureStatusCommonModel;
}
/**
 * zurg schema for the WorkflowFeaturesUsageCommonModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const workflowFeaturesUsageCommonModel: core.serialization.Schema<
  any,
  WorkflowFeaturesUsageCommonModel
> = core.serialization.object({
  enabled: core.serialization.boolean().optional(),
  toolNode: core.serialization.property(
    'tool_node',
    core.serialization.lazy(() => featureStatusCommonModel).optional(),
  ),
  standaloneAgentNode: core.serialization.property(
    'standalone_agent_node',
    core.serialization.lazy(() => featureStatusCommonModel).optional(),
  ),
  phoneNumberNode: core.serialization.property(
    'phone_number_node',
    core.serialization.lazy(() => featureStatusCommonModel).optional(),
  ),
  endNode: core.serialization.property(
    'end_node',
    core.serialization.lazy(() => featureStatusCommonModel).optional(),
  ),
  overrideAgentNode: core.serialization.property(
    'override_agent_node',
    core.serialization.lazy(() => featureStatusCommonModel).optional(),
  ),
});
export const workflowFeaturesUsageCommonModelResponse = workflowFeaturesUsageCommonModel;
export const workflowFeaturesUsageCommonModelRequest = workflowFeaturesUsageCommonModel;
