import * as core from '../../core';
import {
  EndCallTriggerAction as _EndCallTriggerAction,
  endCallTriggerAction,
} from './EndCallTriggerAction';
import {
  RetryTriggerAction as _RetryTriggerAction,
  retryTriggerAction,
} from './RetryTriggerAction';

export type CustomGuardrailConfigTriggerAction =
  | CustomGuardrailConfigTriggerAction.EndCall
  | CustomGuardrailConfigTriggerAction.Retry;

export namespace CustomGuardrailConfigTriggerAction {
  export interface EndCall extends _EndCallTriggerAction {
    type: 'end_call';
  }
  export interface Retry extends _RetryTriggerAction {
    type: 'retry';
  }
}

export const customGuardrailConfigTriggerAction: core.serialization.Schema<
  any,
  CustomGuardrailConfigTriggerAction
> = core.serialization.union(core.serialization.discriminant('type', 'type'), {
  end_call: core.serialization.lazyObject(
    () => endCallTriggerAction as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  retry: core.serialization.lazyObject(
    () => retryTriggerAction as unknown as core.serialization.ObjectSchema<any, any>,
  ),
});
export const customGuardrailConfigTriggerActionResponse = customGuardrailConfigTriggerAction;
export const customGuardrailConfigTriggerActionRequest = customGuardrailConfigTriggerAction;
