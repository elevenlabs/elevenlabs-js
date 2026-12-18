import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import {
  receiveTextToDialogueWebsocketMessageRequest,
  receiveTextToDialogueWebsocketMessageResponse,
} from '../../../../api/resources/v1TextToDialogueStreamInput/types/ReceiveTextToDialogueWebsocketMessage';
import type { AudioChunk } from '../../../types/AudioChunk';
import type { Error_ } from '../../../types/Error_';
import type { Final } from '../../../types/Final';
import type { FinalAudioForTurn } from '../../../types/FinalAudioForTurn';

export const ReceiveTextToDialogueWebsocketMessage: core.serialization.Schema<
  ReceiveTextToDialogueWebsocketMessage.Raw,
  ElevenLabs.textToDialogue.ReceiveTextToDialogueWebsocketMessage
> = receiveTextToDialogueWebsocketMessageResponse;

export declare namespace ReceiveTextToDialogueWebsocketMessage {
  export type Raw = AudioChunk.Raw | FinalAudioForTurn.Raw | Final.Raw | Error_.Raw;
}
