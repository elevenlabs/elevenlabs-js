import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { translateSessionStartedMessageType } from '../../api/types/TranslateSessionStartedMessageType';

export const TranslateSessionStartedMessageType: core.serialization.Schema<
  TranslateSessionStartedMessageType.Raw,
  ElevenLabs.TranslateSessionStartedMessageType
> = translateSessionStartedMessageType;

export declare namespace TranslateSessionStartedMessageType {
  export type Raw = 'session_started';
}
