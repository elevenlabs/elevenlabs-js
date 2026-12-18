import * as core from '../../core';
import { FeatureStatusCommonModel, featureStatusCommonModel } from './FeatureStatusCommonModel';
import {
  WorkflowFeaturesUsageCommonModel,
  workflowFeaturesUsageCommonModel,
} from './WorkflowFeaturesUsageCommonModel';
import {
  TestsFeatureUsageCommonModel,
  testsFeatureUsageCommonModel,
} from './TestsFeatureUsageCommonModel';

export interface FeaturesUsageCommonModel {
  languageDetection?: FeatureStatusCommonModel;
  transferToAgent?: FeatureStatusCommonModel;
  transferToNumber?: FeatureStatusCommonModel;
  multivoice?: FeatureStatusCommonModel;
  dtmfTones?: FeatureStatusCommonModel;
  externalMcpServers?: FeatureStatusCommonModel;
  piiZrmWorkspace?: boolean;
  piiZrmAgent?: boolean;
  toolDynamicVariableUpdates?: FeatureStatusCommonModel;
  isLivekit?: boolean;
  voicemailDetection?: FeatureStatusCommonModel;
  dtmfInput?: FeatureStatusCommonModel;
  workflow?: WorkflowFeaturesUsageCommonModel;
  agentTesting?: TestsFeatureUsageCommonModel;
  versioning?: FeatureStatusCommonModel;
  fileInput?: FeatureStatusCommonModel;
  freeformProcedure?: FeatureStatusCommonModel;
  structuredProcedure?: FeatureStatusCommonModel;
}
/**
 * zurg schema for the FeaturesUsageCommonModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const featuresUsageCommonModel: core.serialization.Schema<any, FeaturesUsageCommonModel> =
  core.serialization.object({
    languageDetection: core.serialization.property(
      'language_detection',
      core.serialization.lazy(() => featureStatusCommonModel).optional(),
    ),
    transferToAgent: core.serialization.property(
      'transfer_to_agent',
      core.serialization.lazy(() => featureStatusCommonModel).optional(),
    ),
    transferToNumber: core.serialization.property(
      'transfer_to_number',
      core.serialization.lazy(() => featureStatusCommonModel).optional(),
    ),
    multivoice: core.serialization.lazy(() => featureStatusCommonModel).optional(),
    dtmfTones: core.serialization.property(
      'dtmf_tones',
      core.serialization.lazy(() => featureStatusCommonModel).optional(),
    ),
    externalMcpServers: core.serialization.property(
      'external_mcp_servers',
      core.serialization.lazy(() => featureStatusCommonModel).optional(),
    ),
    piiZrmWorkspace: core.serialization.property(
      'pii_zrm_workspace',
      core.serialization.boolean().optional(),
    ),
    piiZrmAgent: core.serialization.property(
      'pii_zrm_agent',
      core.serialization.boolean().optional(),
    ),
    toolDynamicVariableUpdates: core.serialization.property(
      'tool_dynamic_variable_updates',
      core.serialization.lazy(() => featureStatusCommonModel).optional(),
    ),
    isLivekit: core.serialization.property('is_livekit', core.serialization.boolean().optional()),
    voicemailDetection: core.serialization.property(
      'voicemail_detection',
      core.serialization.lazy(() => featureStatusCommonModel).optional(),
    ),
    dtmfInput: core.serialization.property(
      'dtmf_input',
      core.serialization.lazy(() => featureStatusCommonModel).optional(),
    ),
    workflow: core.serialization.lazy(() => workflowFeaturesUsageCommonModel).optional(),
    agentTesting: core.serialization.property(
      'agent_testing',
      core.serialization.lazy(() => testsFeatureUsageCommonModel).optional(),
    ),
    versioning: core.serialization.lazy(() => featureStatusCommonModel).optional(),
    fileInput: core.serialization.property(
      'file_input',
      core.serialization.lazy(() => featureStatusCommonModel).optional(),
    ),
    freeformProcedure: core.serialization.property(
      'freeform_procedure',
      core.serialization.lazy(() => featureStatusCommonModel).optional(),
    ),
    structuredProcedure: core.serialization.property(
      'structured_procedure',
      core.serialization.lazy(() => featureStatusCommonModel).optional(),
    ),
  });
export const featuresUsageCommonModelResponse = featuresUsageCommonModel;
export const featuresUsageCommonModelRequest = featuresUsageCommonModel;
