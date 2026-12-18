import * as core from '../../core';
import {
  WorkflowStartNodeModelOutput as _WorkflowStartNodeModelOutput,
  workflowStartNodeModelOutput,
} from './WorkflowStartNodeModelOutput';
import {
  WorkflowEndNodeModelOutput as _WorkflowEndNodeModelOutput,
  workflowEndNodeModelOutput,
} from './WorkflowEndNodeModelOutput';
import {
  WorkflowPhoneNumberNodeModelOutput as _WorkflowPhoneNumberNodeModelOutput,
  workflowPhoneNumberNodeModelOutput,
} from './WorkflowPhoneNumberNodeModelOutput';
import {
  WorkflowOverrideAgentNodeModelOutput as _WorkflowOverrideAgentNodeModelOutput,
  workflowOverrideAgentNodeModelOutput,
} from './WorkflowOverrideAgentNodeModelOutput';
import {
  WorkflowStandaloneAgentNodeModelOutput as _WorkflowStandaloneAgentNodeModelOutput,
  workflowStandaloneAgentNodeModelOutput,
} from './WorkflowStandaloneAgentNodeModelOutput';
import {
  WorkflowToolNodeModelOutput as _WorkflowToolNodeModelOutput,
  workflowToolNodeModelOutput,
} from './WorkflowToolNodeModelOutput';
import {
  WorkflowStartProcedureNodeModelOutput as _WorkflowStartProcedureNodeModelOutput,
  workflowStartProcedureNodeModelOutput,
} from './WorkflowStartProcedureNodeModelOutput';
import {
  WorkflowSayNodeModelOutput as _WorkflowSayNodeModelOutput,
  workflowSayNodeModelOutput,
} from './WorkflowSayNodeModelOutput';
import {
  WorkflowUpdateStateNodeModelOutput as _WorkflowUpdateStateNodeModelOutput,
  workflowUpdateStateNodeModelOutput,
} from './WorkflowUpdateStateNodeModelOutput';

export type AgentWorkflowResponseModelNodesValue =
  | AgentWorkflowResponseModelNodesValue.Start
  | AgentWorkflowResponseModelNodesValue.End
  | AgentWorkflowResponseModelNodesValue.PhoneNumber
  | AgentWorkflowResponseModelNodesValue.OverrideAgent
  | AgentWorkflowResponseModelNodesValue.StandaloneAgent
  | AgentWorkflowResponseModelNodesValue.Tool
  | AgentWorkflowResponseModelNodesValue.StartProcedure
  | AgentWorkflowResponseModelNodesValue.Say
  | AgentWorkflowResponseModelNodesValue.UpdateState;

export namespace AgentWorkflowResponseModelNodesValue {
  export interface Start extends _WorkflowStartNodeModelOutput {
    type: 'start';
  }
  export interface End extends _WorkflowEndNodeModelOutput {
    type: 'end';
  }
  export interface PhoneNumber extends _WorkflowPhoneNumberNodeModelOutput {
    type: 'phone_number';
  }
  export interface OverrideAgent extends _WorkflowOverrideAgentNodeModelOutput {
    type: 'override_agent';
  }
  export interface StandaloneAgent extends _WorkflowStandaloneAgentNodeModelOutput {
    type: 'standalone_agent';
  }
  export interface Tool extends _WorkflowToolNodeModelOutput {
    type: 'tool';
  }
  export interface StartProcedure extends _WorkflowStartProcedureNodeModelOutput {
    type: 'start_procedure';
  }
  export interface Say extends _WorkflowSayNodeModelOutput {
    type: 'say';
  }
  export interface UpdateState extends _WorkflowUpdateStateNodeModelOutput {
    type: 'update_state';
  }
}

export const agentWorkflowResponseModelNodesValue: core.serialization.Schema<
  any,
  AgentWorkflowResponseModelNodesValue
> = core.serialization.union(core.serialization.discriminant('type', 'type'), {
  start: core.serialization.lazyObject(
    () => workflowStartNodeModelOutput as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  end: core.serialization.lazyObject(
    () => workflowEndNodeModelOutput as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  phone_number: core.serialization.lazyObject(
    () =>
      workflowPhoneNumberNodeModelOutput as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  override_agent: core.serialization.lazyObject(
    () =>
      workflowOverrideAgentNodeModelOutput as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  standalone_agent: core.serialization.lazyObject(
    () =>
      workflowStandaloneAgentNodeModelOutput as unknown as core.serialization.ObjectSchema<
        any,
        any
      >,
  ),
  tool: core.serialization.lazyObject(
    () => workflowToolNodeModelOutput as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  start_procedure: core.serialization.lazyObject(
    () =>
      workflowStartProcedureNodeModelOutput as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  say: core.serialization.lazyObject(
    () => workflowSayNodeModelOutput as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  update_state: core.serialization.lazyObject(
    () =>
      workflowUpdateStateNodeModelOutput as unknown as core.serialization.ObjectSchema<any, any>,
  ),
});
export const agentWorkflowResponseModelNodesValueResponse = agentWorkflowResponseModelNodesValue;
export const agentWorkflowResponseModelNodesValueRequest = agentWorkflowResponseModelNodesValue;
