import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import {
  receiveTextToDialogueWebsocketMessageMultiRequest,
  receiveTextToDialogueWebsocketMessageMultiResponse,
} from '../../../../api/resources/v1TextToDialogueMultiStreamInput/types/ReceiveTextToDialogueWebsocketMessageMulti';
import type { AudioChunkMulti } from '../../../types/AudioChunkMulti';
import type { Error_ } from '../../../types/Error_';
import type { FinalAudioForTurnMulti } from '../../../types/FinalAudioForTurnMulti';
import type { FinalMulti } from '../../../types/FinalMulti';

export const ReceiveTextToDialogueWebsocketMessageMulti: core.serialization.Schema<
  ReceiveTextToDialogueWebsocketMessageMulti.Raw,
  ElevenLabs.textToDialogueMultiContext.ReceiveTextToDialogueWebsocketMessageMulti
> = receiveTextToDialogueWebsocketMessageMultiResponse;

export declare namespace ReceiveTextToDialogueWebsocketMessageMulti {
  export type Raw = AudioChunkMulti.Raw | FinalAudioForTurnMulti.Raw | FinalMulti.Raw | Error_.Raw;
}
