import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  agentWorkflowResponseModelNodesValueRequest,
  agentWorkflowResponseModelNodesValueResponse,
} from '../../api/types/AgentWorkflowResponseModelNodesValue';
import type { WorkflowEndNodeModelOutput as _WorkflowEndNodeModelOutput } from './WorkflowEndNodeModelOutput';
import type { WorkflowOverrideAgentNodeModelOutput as _WorkflowOverrideAgentNodeModelOutput } from './WorkflowOverrideAgentNodeModelOutput';
import type { WorkflowPhoneNumberNodeModelOutput as _WorkflowPhoneNumberNodeModelOutput } from './WorkflowPhoneNumberNodeModelOutput';
import type { WorkflowSayNodeModelOutput as _WorkflowSayNodeModelOutput } from './WorkflowSayNodeModelOutput';
import type { WorkflowStandaloneAgentNodeModelOutput as _WorkflowStandaloneAgentNodeModelOutput } from './WorkflowStandaloneAgentNodeModelOutput';
import type { WorkflowStartNodeModelOutput as _WorkflowStartNodeModelOutput } from './WorkflowStartNodeModelOutput';
import type { WorkflowStartProcedureNodeModelOutput as _WorkflowStartProcedureNodeModelOutput } from './WorkflowStartProcedureNodeModelOutput';
import type { WorkflowToolNodeModelOutput as _WorkflowToolNodeModelOutput } from './WorkflowToolNodeModelOutput';
import type { WorkflowUpdateStateNodeModelOutput as _WorkflowUpdateStateNodeModelOutput } from './WorkflowUpdateStateNodeModelOutput';

export const AgentWorkflowResponseModelNodesValue: core.serialization.Schema<
  AgentWorkflowResponseModelNodesValue.Raw,
  ElevenLabs.AgentWorkflowResponseModelNodesValue
> = agentWorkflowResponseModelNodesValueResponse;

export declare namespace AgentWorkflowResponseModelNodesValue {
  export type Raw =
    | AgentWorkflowResponseModelNodesValue.Start
    | AgentWorkflowResponseModelNodesValue.End
    | AgentWorkflowResponseModelNodesValue.PhoneNumber
    | AgentWorkflowResponseModelNodesValue.OverrideAgent
    | AgentWorkflowResponseModelNodesValue.StandaloneAgent
    | AgentWorkflowResponseModelNodesValue.Tool
    | AgentWorkflowResponseModelNodesValue.StartProcedure
    | AgentWorkflowResponseModelNodesValue.Say
    | AgentWorkflowResponseModelNodesValue.UpdateState;

  export interface Start extends _WorkflowStartNodeModelOutput.Raw {
    type: 'start';
  }
  export interface End extends _WorkflowEndNodeModelOutput.Raw {
    type: 'end';
  }
  export interface PhoneNumber extends _WorkflowPhoneNumberNodeModelOutput.Raw {
    type: 'phone_number';
  }
  export interface OverrideAgent extends _WorkflowOverrideAgentNodeModelOutput.Raw {
    type: 'override_agent';
  }
  export interface StandaloneAgent extends _WorkflowStandaloneAgentNodeModelOutput.Raw {
    type: 'standalone_agent';
  }
  export interface Tool extends _WorkflowToolNodeModelOutput.Raw {
    type: 'tool';
  }
  export interface StartProcedure extends _WorkflowStartProcedureNodeModelOutput.Raw {
    type: 'start_procedure';
  }
  export interface Say extends _WorkflowSayNodeModelOutput.Raw {
    type: 'say';
  }
  export interface UpdateState extends _WorkflowUpdateStateNodeModelOutput.Raw {
    type: 'update_state';
  }
}
