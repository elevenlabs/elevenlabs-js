import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  featuresUsageCommonModelRequest,
  featuresUsageCommonModelResponse,
} from '../../api/types/FeaturesUsageCommonModel';
import type { FeatureStatusCommonModel } from './FeatureStatusCommonModel';
import type { TestsFeatureUsageCommonModel } from './TestsFeatureUsageCommonModel';
import type { WorkflowFeaturesUsageCommonModel } from './WorkflowFeaturesUsageCommonModel';

export const FeaturesUsageCommonModel: core.serialization.Schema<
  FeaturesUsageCommonModel.Raw,
  ElevenLabs.FeaturesUsageCommonModel
> = featuresUsageCommonModelResponse;

export declare namespace FeaturesUsageCommonModel {
  export interface Raw {
    language_detection?: FeatureStatusCommonModel.Raw | null;
    transfer_to_agent?: FeatureStatusCommonModel.Raw | null;
    transfer_to_number?: FeatureStatusCommonModel.Raw | null;
    multivoice?: FeatureStatusCommonModel.Raw | null;
    dtmf_tones?: FeatureStatusCommonModel.Raw | null;
    external_mcp_servers?: FeatureStatusCommonModel.Raw | null;
    pii_zrm_workspace?: boolean | null;
    pii_zrm_agent?: boolean | null;
    tool_dynamic_variable_updates?: FeatureStatusCommonModel.Raw | null;
    is_livekit?: boolean | null;
    voicemail_detection?: FeatureStatusCommonModel.Raw | null;
    dtmf_input?: FeatureStatusCommonModel.Raw | null;
    workflow?: WorkflowFeaturesUsageCommonModel.Raw | null;
    agent_testing?: TestsFeatureUsageCommonModel.Raw | null;
    versioning?: FeatureStatusCommonModel.Raw | null;
    file_input?: FeatureStatusCommonModel.Raw | null;
    freeform_procedure?: FeatureStatusCommonModel.Raw | null;
    structured_procedure?: FeatureStatusCommonModel.Raw | null;
  }
}
