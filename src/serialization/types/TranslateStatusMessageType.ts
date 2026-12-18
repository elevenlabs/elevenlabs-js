import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { translateStatusMessageType } from '../../api/types/TranslateStatusMessageType';

export const TranslateStatusMessageType: core.serialization.Schema<
  TranslateStatusMessageType.Raw,
  ElevenLabs.TranslateStatusMessageType
> = translateStatusMessageType;

export declare namespace TranslateStatusMessageType {
  export type Raw = 'status';
}
