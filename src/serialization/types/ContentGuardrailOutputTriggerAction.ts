import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  contentGuardrailOutputTriggerActionRequest,
  contentGuardrailOutputTriggerActionResponse,
} from '../../api/types/ContentGuardrailOutputTriggerAction';
import type { EndCallTriggerAction as _EndCallTriggerAction } from './EndCallTriggerAction';
import type { RetryTriggerAction as _RetryTriggerAction } from './RetryTriggerAction';

export const ContentGuardrailOutputTriggerAction: core.serialization.Schema<
  ContentGuardrailOutputTriggerAction.Raw,
  ElevenLabs.ContentGuardrailOutputTriggerAction
> = contentGuardrailOutputTriggerActionResponse;

export declare namespace ContentGuardrailOutputTriggerAction {
  export type Raw =
    | ContentGuardrailOutputTriggerAction.EndCall
    | ContentGuardrailOutputTriggerAction.Retry;

  export interface EndCall extends _EndCallTriggerAction.Raw {
    type: 'end_call';
  }
  export interface Retry extends _RetryTriggerAction.Raw {
    type: 'retry';
  }
}
