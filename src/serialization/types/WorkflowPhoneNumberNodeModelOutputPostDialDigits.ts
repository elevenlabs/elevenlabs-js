import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  workflowPhoneNumberNodeModelOutputPostDialDigitsRequest,
  workflowPhoneNumberNodeModelOutputPostDialDigitsResponse,
} from '../../api/types/WorkflowPhoneNumberNodeModelOutputPostDialDigits';
import type { PostDialDigitsDynamicVariable as _PostDialDigitsDynamicVariable } from './PostDialDigitsDynamicVariable';
import type { PostDialDigitsStatic as _PostDialDigitsStatic } from './PostDialDigitsStatic';

export const WorkflowPhoneNumberNodeModelOutputPostDialDigits: core.serialization.Schema<
  WorkflowPhoneNumberNodeModelOutputPostDialDigits.Raw,
  ElevenLabs.WorkflowPhoneNumberNodeModelOutputPostDialDigits
> = workflowPhoneNumberNodeModelOutputPostDialDigitsResponse;

export declare namespace WorkflowPhoneNumberNodeModelOutputPostDialDigits {
  export type Raw =
    | WorkflowPhoneNumberNodeModelOutputPostDialDigits.Static
    | WorkflowPhoneNumberNodeModelOutputPostDialDigits.Dynamic;

  export interface Static extends _PostDialDigitsStatic.Raw {
    type: 'static';
  }
  export interface Dynamic extends _PostDialDigitsDynamicVariable.Raw {
    type: 'dynamic';
  }
}
