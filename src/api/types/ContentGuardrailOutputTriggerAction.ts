import * as core from '../../core';
import {
  EndCallTriggerAction as _EndCallTriggerAction,
  endCallTriggerAction,
} from './EndCallTriggerAction';
import {
  RetryTriggerAction as _RetryTriggerAction,
  retryTriggerAction,
} from './RetryTriggerAction';

export type ContentGuardrailOutputTriggerAction =
  | ContentGuardrailOutputTriggerAction.EndCall
  | ContentGuardrailOutputTriggerAction.Retry;

export namespace ContentGuardrailOutputTriggerAction {
  export interface EndCall extends _EndCallTriggerAction {
    type: 'end_call';
  }
  export interface Retry extends _RetryTriggerAction {
    type: 'retry';
  }
}

export const contentGuardrailOutputTriggerAction: core.serialization.Schema<
  any,
  ContentGuardrailOutputTriggerAction
> = core.serialization.union(core.serialization.discriminant('type', 'type'), {
  end_call: core.serialization.lazyObject(
    () => endCallTriggerAction as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  retry: core.serialization.lazyObject(
    () => retryTriggerAction as unknown as core.serialization.ObjectSchema<any, any>,
  ),
});
export const contentGuardrailOutputTriggerActionResponse = contentGuardrailOutputTriggerAction;
export const contentGuardrailOutputTriggerActionRequest = contentGuardrailOutputTriggerAction;
