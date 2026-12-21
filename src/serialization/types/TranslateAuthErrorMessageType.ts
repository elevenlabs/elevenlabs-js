import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { translateAuthErrorMessageType } from '../../api/types/TranslateAuthErrorMessageType';

export const TranslateAuthErrorMessageType: core.serialization.Schema<
  TranslateAuthErrorMessageType.Raw,
  ElevenLabs.TranslateAuthErrorMessageType
> = translateAuthErrorMessageType;

export declare namespace TranslateAuthErrorMessageType {
  export type Raw = 'auth_error';
}
