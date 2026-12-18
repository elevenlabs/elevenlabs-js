import * as core from '../../../../core';
import { Init as _Init, init } from '../../../types/Init';
import { UserTranscript as _UserTranscript, userTranscript } from '../../../types/UserTranscript';
import { Ping as _Ping, ping } from '../../../types/Ping';
import { Close as _Close, close } from '../../../types/Close';
import {
  SpeechEngineError as _SpeechEngineError,
  speechEngineError,
} from '../../../types/SpeechEngineError';

export type ReceiveUpstreamMessage =
  | ReceiveUpstreamMessage.Init
  | ReceiveUpstreamMessage.UserTranscript
  | ReceiveUpstreamMessage.Ping
  | ReceiveUpstreamMessage.Close
  | ReceiveUpstreamMessage.Error;

export namespace ReceiveUpstreamMessage {
  export interface Init extends _Init {
    type: 'init';
  }
  export interface UserTranscript extends _UserTranscript {
    type: 'user_transcript';
  }
  export interface Ping extends _Ping {
    type: 'ping';
  }
  export interface Close extends _Close {
    type: 'close';
  }
  export interface Error extends _SpeechEngineError {
    type: 'error';
  }
}

export const receiveUpstreamMessage: core.serialization.Schema<any, ReceiveUpstreamMessage> =
  core.serialization.union(core.serialization.discriminant('type', 'type'), {
    init: core.serialization.lazyObject(
      () => init as unknown as core.serialization.ObjectSchema<any, any>,
    ),
    user_transcript: core.serialization.lazyObject(
      () => userTranscript as unknown as core.serialization.ObjectSchema<any, any>,
    ),
    ping: core.serialization.lazyObject(
      () => ping as unknown as core.serialization.ObjectSchema<any, any>,
    ),
    close: core.serialization.lazyObject(
      () => close as unknown as core.serialization.ObjectSchema<any, any>,
    ),
    error: core.serialization.lazyObject(
      () => speechEngineError as unknown as core.serialization.ObjectSchema<any, any>,
    ),
  });
export const receiveUpstreamMessageResponse = receiveUpstreamMessage;
export const receiveUpstreamMessageRequest = receiveUpstreamMessage;
