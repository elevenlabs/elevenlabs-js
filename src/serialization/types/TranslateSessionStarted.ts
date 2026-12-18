import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  translateSessionStartedRequest,
  translateSessionStartedResponse,
} from '../../api/types/TranslateSessionStarted';
import type { TranslateSessionStartedMessageType } from './TranslateSessionStartedMessageType';

export const TranslateSessionStarted: core.serialization.Schema<
  TranslateSessionStarted.Raw,
  ElevenLabs.TranslateSessionStarted
> = translateSessionStartedResponse as unknown as core.serialization.Schema<
  TranslateSessionStarted.Raw,
  ElevenLabs.TranslateSessionStarted
>;

export declare namespace TranslateSessionStarted {
  export interface Raw {
    message_type: TranslateSessionStartedMessageType.Raw;
    session_id: string;
    client_session_id?: string | null;
  }
}
