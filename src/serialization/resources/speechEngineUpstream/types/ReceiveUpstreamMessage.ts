import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import {
  receiveUpstreamMessageRequest,
  receiveUpstreamMessageResponse,
} from '../../../../api/resources/speechEngineUpstream/types/ReceiveUpstreamMessage';
import type { Close as _Close } from '../../../types/Close';
import type { Init as _Init } from '../../../types/Init';
import type { Ping as _Ping } from '../../../types/Ping';
import type { SpeechEngineError as _SpeechEngineError } from '../../../types/SpeechEngineError';
import type { UserTranscript as _UserTranscript } from '../../../types/UserTranscript';

export const ReceiveUpstreamMessage: core.serialization.Schema<
  ReceiveUpstreamMessage.Raw,
  ElevenLabs.speechEngine.ReceiveUpstreamMessage
> = receiveUpstreamMessageResponse;

export declare namespace ReceiveUpstreamMessage {
  export type Raw =
    | ReceiveUpstreamMessage.Init
    | ReceiveUpstreamMessage.UserTranscript
    | ReceiveUpstreamMessage.Ping
    | ReceiveUpstreamMessage.Close
    | ReceiveUpstreamMessage.Error;

  export interface Init extends _Init.Raw {
    type: 'init';
  }
  export interface UserTranscript extends _UserTranscript.Raw {
    type: 'user_transcript';
  }
  export interface Ping extends _Ping.Raw {
    type: 'ping';
  }
  export interface Close extends _Close.Raw {
    type: 'close';
  }
  export interface Error extends _SpeechEngineError.Raw {
    type: 'error';
  }
}
