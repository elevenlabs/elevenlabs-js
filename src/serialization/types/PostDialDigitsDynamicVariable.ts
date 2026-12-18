import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  postDialDigitsDynamicVariableRequest,
  postDialDigitsDynamicVariableResponse,
} from '../../api/types/PostDialDigitsDynamicVariable';

export const PostDialDigitsDynamicVariable: core.serialization.Schema<
  PostDialDigitsDynamicVariable.Raw,
  ElevenLabs.PostDialDigitsDynamicVariable
> = postDialDigitsDynamicVariableResponse;

export declare namespace PostDialDigitsDynamicVariable {
  export interface Raw {
    value: string;
  }
}
