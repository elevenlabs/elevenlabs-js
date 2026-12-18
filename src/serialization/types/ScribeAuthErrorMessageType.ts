import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { scribeAuthErrorMessageType } from '../../api/types/ScribeAuthErrorMessageType';

export const ScribeAuthErrorMessageType: core.serialization.Schema<
  ScribeAuthErrorMessageType.Raw,
  ElevenLabs.ScribeAuthErrorMessageType
> = scribeAuthErrorMessageType;

export declare namespace ScribeAuthErrorMessageType {
  export type Raw = 'auth_error';
}
