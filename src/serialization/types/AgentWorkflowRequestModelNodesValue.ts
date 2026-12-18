import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  agentWorkflowRequestModelNodesValueRequest,
  agentWorkflowRequestModelNodesValueResponse,
} from '../../api/types/AgentWorkflowRequestModelNodesValue';
import type { WorkflowEndNodeModelInput as _WorkflowEndNodeModelInput } from './WorkflowEndNodeModelInput';
import type { WorkflowOverrideAgentNodeModelInput as _WorkflowOverrideAgentNodeModelInput } from './WorkflowOverrideAgentNodeModelInput';
import type { WorkflowPhoneNumberNodeModelInput as _WorkflowPhoneNumberNodeModelInput } from './WorkflowPhoneNumberNodeModelInput';
import type { WorkflowSayNodeModelInput as _WorkflowSayNodeModelInput } from './WorkflowSayNodeModelInput';
import type { WorkflowStandaloneAgentNodeModelInput as _WorkflowStandaloneAgentNodeModelInput } from './WorkflowStandaloneAgentNodeModelInput';
import type { WorkflowStartNodeModelInput as _WorkflowStartNodeModelInput } from './WorkflowStartNodeModelInput';
import type { WorkflowStartProcedureNodeModelInput as _WorkflowStartProcedureNodeModelInput } from './WorkflowStartProcedureNodeModelInput';
import type { WorkflowToolNodeModelInput as _WorkflowToolNodeModelInput } from './WorkflowToolNodeModelInput';
import type { WorkflowUpdateStateNodeModelInput as _WorkflowUpdateStateNodeModelInput } from './WorkflowUpdateStateNodeModelInput';

export const AgentWorkflowRequestModelNodesValue: core.serialization.Schema<
  AgentWorkflowRequestModelNodesValue.Raw,
  ElevenLabs.AgentWorkflowRequestModelNodesValue
> = agentWorkflowRequestModelNodesValueResponse;

export declare namespace AgentWorkflowRequestModelNodesValue {
  export type Raw =
    | AgentWorkflowRequestModelNodesValue.Start
    | AgentWorkflowRequestModelNodesValue.End
    | AgentWorkflowRequestModelNodesValue.PhoneNumber
    | AgentWorkflowRequestModelNodesValue.OverrideAgent
    | AgentWorkflowRequestModelNodesValue.StandaloneAgent
    | AgentWorkflowRequestModelNodesValue.Tool
    | AgentWorkflowRequestModelNodesValue.StartProcedure
    | AgentWorkflowRequestModelNodesValue.Say
    | AgentWorkflowRequestModelNodesValue.UpdateState;

  export interface Start extends _WorkflowStartNodeModelInput.Raw {
    type: 'start';
  }
  export interface End extends _WorkflowEndNodeModelInput.Raw {
    type: 'end';
  }
  export interface PhoneNumber extends _WorkflowPhoneNumberNodeModelInput.Raw {
    type: 'phone_number';
  }
  export interface OverrideAgent extends _WorkflowOverrideAgentNodeModelInput.Raw {
    type: 'override_agent';
  }
  export interface StandaloneAgent extends _WorkflowStandaloneAgentNodeModelInput.Raw {
    type: 'standalone_agent';
  }
  export interface Tool extends _WorkflowToolNodeModelInput.Raw {
    type: 'tool';
  }
  export interface StartProcedure extends _WorkflowStartProcedureNodeModelInput.Raw {
    type: 'start_procedure';
  }
  export interface Say extends _WorkflowSayNodeModelInput.Raw {
    type: 'say';
  }
  export interface UpdateState extends _WorkflowUpdateStateNodeModelInput.Raw {
    type: 'update_state';
  }
}
