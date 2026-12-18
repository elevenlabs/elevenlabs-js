import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  workflowFeaturesUsageCommonModelRequest,
  workflowFeaturesUsageCommonModelResponse,
} from '../../api/types/WorkflowFeaturesUsageCommonModel';
import type { FeatureStatusCommonModel } from './FeatureStatusCommonModel';

export const WorkflowFeaturesUsageCommonModel: core.serialization.Schema<
  WorkflowFeaturesUsageCommonModel.Raw,
  ElevenLabs.WorkflowFeaturesUsageCommonModel
> = workflowFeaturesUsageCommonModelResponse;

export declare namespace WorkflowFeaturesUsageCommonModel {
  export interface Raw {
    enabled?: boolean | null;
    tool_node?: FeatureStatusCommonModel.Raw | null;
    standalone_agent_node?: FeatureStatusCommonModel.Raw | null;
    phone_number_node?: FeatureStatusCommonModel.Raw | null;
    end_node?: FeatureStatusCommonModel.Raw | null;
    override_agent_node?: FeatureStatusCommonModel.Raw | null;
  }
}
