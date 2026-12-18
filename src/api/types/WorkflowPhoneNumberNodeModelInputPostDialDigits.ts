import * as core from '../../core';
import {
  PostDialDigitsStatic as _PostDialDigitsStatic,
  postDialDigitsStatic,
} from './PostDialDigitsStatic';
import {
  PostDialDigitsDynamicVariable as _PostDialDigitsDynamicVariable,
  postDialDigitsDynamicVariable,
} from './PostDialDigitsDynamicVariable';

export type WorkflowPhoneNumberNodeModelInputPostDialDigits =
  | WorkflowPhoneNumberNodeModelInputPostDialDigits.Static
  | WorkflowPhoneNumberNodeModelInputPostDialDigits.Dynamic;

export namespace WorkflowPhoneNumberNodeModelInputPostDialDigits {
  export interface Static extends _PostDialDigitsStatic {
    type: 'static';
  }
  export interface Dynamic extends _PostDialDigitsDynamicVariable {
    type: 'dynamic';
  }
}

export const workflowPhoneNumberNodeModelInputPostDialDigits: core.serialization.Schema<
  any,
  WorkflowPhoneNumberNodeModelInputPostDialDigits
> = core.serialization.union(core.serialization.discriminant('type', 'type'), {
  static: core.serialization.lazyObject(
    () => postDialDigitsStatic as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  dynamic: core.serialization.lazyObject(
    () => postDialDigitsDynamicVariable as unknown as core.serialization.ObjectSchema<any, any>,
  ),
});
export const workflowPhoneNumberNodeModelInputPostDialDigitsResponse =
  workflowPhoneNumberNodeModelInputPostDialDigits;
export const workflowPhoneNumberNodeModelInputPostDialDigitsRequest =
  workflowPhoneNumberNodeModelInputPostDialDigits;
