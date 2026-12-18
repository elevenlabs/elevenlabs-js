import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  workflowPhoneNumberNodeModelInputPostDialDigitsRequest,
  workflowPhoneNumberNodeModelInputPostDialDigitsResponse,
} from '../../api/types/WorkflowPhoneNumberNodeModelInputPostDialDigits';
import type { PostDialDigitsDynamicVariable as _PostDialDigitsDynamicVariable } from './PostDialDigitsDynamicVariable';
import type { PostDialDigitsStatic as _PostDialDigitsStatic } from './PostDialDigitsStatic';

export const WorkflowPhoneNumberNodeModelInputPostDialDigits: core.serialization.Schema<
  WorkflowPhoneNumberNodeModelInputPostDialDigits.Raw,
  ElevenLabs.WorkflowPhoneNumberNodeModelInputPostDialDigits
> = workflowPhoneNumberNodeModelInputPostDialDigitsResponse;

export declare namespace WorkflowPhoneNumberNodeModelInputPostDialDigits {
  export type Raw =
    | WorkflowPhoneNumberNodeModelInputPostDialDigits.Static
    | WorkflowPhoneNumberNodeModelInputPostDialDigits.Dynamic;

  export interface Static extends _PostDialDigitsStatic.Raw {
    type: 'static';
  }
  export interface Dynamic extends _PostDialDigitsDynamicVariable.Raw {
    type: 'dynamic';
  }
}
