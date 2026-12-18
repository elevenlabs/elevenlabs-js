import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  contentGuardrailInputTriggerActionRequest,
  contentGuardrailInputTriggerActionResponse,
} from '../../api/types/ContentGuardrailInputTriggerAction';
import type { EndCallTriggerAction as _EndCallTriggerAction } from './EndCallTriggerAction';
import type { RetryTriggerAction as _RetryTriggerAction } from './RetryTriggerAction';

export const ContentGuardrailInputTriggerAction: core.serialization.Schema<
  ContentGuardrailInputTriggerAction.Raw,
  ElevenLabs.ContentGuardrailInputTriggerAction
> = contentGuardrailInputTriggerActionResponse;

export declare namespace ContentGuardrailInputTriggerAction {
  export type Raw =
    | ContentGuardrailInputTriggerAction.EndCall
    | ContentGuardrailInputTriggerAction.Retry;

  export interface EndCall extends _EndCallTriggerAction.Raw {
    type: 'end_call';
  }
  export interface Retry extends _RetryTriggerAction.Raw {
    type: 'retry';
  }
}
