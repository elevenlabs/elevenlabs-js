import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { workflowOverrideAgentNodeModelOutputType } from '../../api/types/WorkflowOverrideAgentNodeModelOutputType';

export const WorkflowOverrideAgentNodeModelOutputType: core.serialization.Schema<
  WorkflowOverrideAgentNodeModelOutputType.Raw,
  ElevenLabs.WorkflowOverrideAgentNodeModelOutputType
> = workflowOverrideAgentNodeModelOutputType;

export declare namespace WorkflowOverrideAgentNodeModelOutputType {
  export type Raw = 'override_agent';
}
