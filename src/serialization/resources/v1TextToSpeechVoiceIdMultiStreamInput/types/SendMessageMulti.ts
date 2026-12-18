import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import {
  sendMessageMultiRequest,
  sendMessageMultiResponse,
} from '../../../../api/resources/v1TextToSpeechVoiceIdMultiStreamInput/types/SendMessageMulti';
import type { CloseContext } from '../../../types/CloseContext';
import type { CloseSocket } from '../../../types/CloseSocket';
import type { FlushContext } from '../../../types/FlushContext';
import type { InitialiseContext } from '../../../types/InitialiseContext';
import type { InitializeConnectionMulti } from '../../../types/InitializeConnectionMulti';
import type { KeepContextAlive } from '../../../types/KeepContextAlive';
import type { SendTextMulti } from '../../../types/SendTextMulti';

export const SendMessageMulti: core.serialization.Schema<
  SendMessageMulti.Raw,
  ElevenLabs.textToSpeechMultiContext.SendMessageMulti
> = sendMessageMultiResponse;

export declare namespace SendMessageMulti {
  export type Raw =
    | InitializeConnectionMulti.Raw
    | InitialiseContext.Raw
    | SendTextMulti.Raw
    | FlushContext.Raw
    | CloseContext.Raw
    | CloseSocket.Raw
    | KeepContextAlive.Raw;
}
