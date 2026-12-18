import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { scribeInputErrorMessageType } from '../../api/types/ScribeInputErrorMessageType';

export const ScribeInputErrorMessageType: core.serialization.Schema<
  ScribeInputErrorMessageType.Raw,
  ElevenLabs.ScribeInputErrorMessageType
> = scribeInputErrorMessageType;

export declare namespace ScribeInputErrorMessageType {
  export type Raw = 'input_error';
}
