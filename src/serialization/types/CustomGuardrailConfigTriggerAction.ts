import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  customGuardrailConfigTriggerActionRequest,
  customGuardrailConfigTriggerActionResponse,
} from '../../api/types/CustomGuardrailConfigTriggerAction';
import type { EndCallTriggerAction as _EndCallTriggerAction } from './EndCallTriggerAction';
import type { RetryTriggerAction as _RetryTriggerAction } from './RetryTriggerAction';

export const CustomGuardrailConfigTriggerAction: core.serialization.Schema<
  CustomGuardrailConfigTriggerAction.Raw,
  ElevenLabs.CustomGuardrailConfigTriggerAction
> = customGuardrailConfigTriggerActionResponse;

export declare namespace CustomGuardrailConfigTriggerAction {
  export type Raw =
    | CustomGuardrailConfigTriggerAction.EndCall
    | CustomGuardrailConfigTriggerAction.Retry;

  export interface EndCall extends _EndCallTriggerAction.Raw {
    type: 'end_call';
  }
  export interface Retry extends _RetryTriggerAction.Raw {
    type: 'retry';
  }
}
