import * as core from '../../core';
import {
  WorkflowStartNodeModelInput as _WorkflowStartNodeModelInput,
  workflowStartNodeModelInput,
} from './WorkflowStartNodeModelInput';
import {
  WorkflowEndNodeModelInput as _WorkflowEndNodeModelInput,
  workflowEndNodeModelInput,
} from './WorkflowEndNodeModelInput';
import {
  WorkflowPhoneNumberNodeModelInput as _WorkflowPhoneNumberNodeModelInput,
  workflowPhoneNumberNodeModelInput,
} from './WorkflowPhoneNumberNodeModelInput';
import {
  WorkflowOverrideAgentNodeModelInput as _WorkflowOverrideAgentNodeModelInput,
  workflowOverrideAgentNodeModelInput,
} from './WorkflowOverrideAgentNodeModelInput';
import {
  WorkflowStandaloneAgentNodeModelInput as _WorkflowStandaloneAgentNodeModelInput,
  workflowStandaloneAgentNodeModelInput,
} from './WorkflowStandaloneAgentNodeModelInput';
import {
  WorkflowToolNodeModelInput as _WorkflowToolNodeModelInput,
  workflowToolNodeModelInput,
} from './WorkflowToolNodeModelInput';
import {
  WorkflowStartProcedureNodeModelInput as _WorkflowStartProcedureNodeModelInput,
  workflowStartProcedureNodeModelInput,
} from './WorkflowStartProcedureNodeModelInput';
import {
  WorkflowSayNodeModelInput as _WorkflowSayNodeModelInput,
  workflowSayNodeModelInput,
} from './WorkflowSayNodeModelInput';
import {
  WorkflowUpdateStateNodeModelInput as _WorkflowUpdateStateNodeModelInput,
  workflowUpdateStateNodeModelInput,
} from './WorkflowUpdateStateNodeModelInput';

export type AgentWorkflowRequestModelNodesValue =
  | AgentWorkflowRequestModelNodesValue.Start
  | AgentWorkflowRequestModelNodesValue.End
  | AgentWorkflowRequestModelNodesValue.PhoneNumber
  | AgentWorkflowRequestModelNodesValue.OverrideAgent
  | AgentWorkflowRequestModelNodesValue.StandaloneAgent
  | AgentWorkflowRequestModelNodesValue.Tool
  | AgentWorkflowRequestModelNodesValue.StartProcedure
  | AgentWorkflowRequestModelNodesValue.Say
  | AgentWorkflowRequestModelNodesValue.UpdateState;

export namespace AgentWorkflowRequestModelNodesValue {
  export interface Start extends _WorkflowStartNodeModelInput {
    type: 'start';
  }
  export interface End extends _WorkflowEndNodeModelInput {
    type: 'end';
  }
  export interface PhoneNumber extends _WorkflowPhoneNumberNodeModelInput {
    type: 'phone_number';
  }
  export interface OverrideAgent extends _WorkflowOverrideAgentNodeModelInput {
    type: 'override_agent';
  }
  export interface StandaloneAgent extends _WorkflowStandaloneAgentNodeModelInput {
    type: 'standalone_agent';
  }
  export interface Tool extends _WorkflowToolNodeModelInput {
    type: 'tool';
  }
  export interface StartProcedure extends _WorkflowStartProcedureNodeModelInput {
    type: 'start_procedure';
  }
  export interface Say extends _WorkflowSayNodeModelInput {
    type: 'say';
  }
  export interface UpdateState extends _WorkflowUpdateStateNodeModelInput {
    type: 'update_state';
  }
}

export const agentWorkflowRequestModelNodesValue: core.serialization.Schema<
  any,
  AgentWorkflowRequestModelNodesValue
> = core.serialization.union(core.serialization.discriminant('type', 'type'), {
  start: core.serialization.lazyObject(
    () => workflowStartNodeModelInput as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  end: core.serialization.lazyObject(
    () => workflowEndNodeModelInput as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  phone_number: core.serialization.lazyObject(
    () => workflowPhoneNumberNodeModelInput as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  override_agent: core.serialization.lazyObject(
    () =>
      workflowOverrideAgentNodeModelInput as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  standalone_agent: core.serialization.lazyObject(
    () =>
      workflowStandaloneAgentNodeModelInput as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  tool: core.serialization.lazyObject(
    () => workflowToolNodeModelInput as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  start_procedure: core.serialization.lazyObject(
    () =>
      workflowStartProcedureNodeModelInput as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  say: core.serialization.lazyObject(
    () => workflowSayNodeModelInput as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  update_state: core.serialization.lazyObject(
    () => workflowUpdateStateNodeModelInput as unknown as core.serialization.ObjectSchema<any, any>,
  ),
});
export const agentWorkflowRequestModelNodesValueResponse = agentWorkflowRequestModelNodesValue;
export const agentWorkflowRequestModelNodesValueRequest = agentWorkflowRequestModelNodesValue;
