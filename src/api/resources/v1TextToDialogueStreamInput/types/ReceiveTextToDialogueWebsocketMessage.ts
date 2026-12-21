import * as core from '../../../../core';
import { AudioChunk, audioChunk } from '../../../types/AudioChunk';
import { FinalAudioForTurn, finalAudioForTurn } from '../../../types/FinalAudioForTurn';
import { Final, final } from '../../../types/Final';
import { Error_, error_ } from '../../../types/Error_';

export type ReceiveTextToDialogueWebsocketMessage = AudioChunk | FinalAudioForTurn | Final | Error_;

export const receiveTextToDialogueWebsocketMessage: core.serialization.Schema<
  any,
  ReceiveTextToDialogueWebsocketMessage
> = core.serialization.undiscriminatedUnion([
  core.serialization.lazy(() => audioChunk),
  core.serialization.lazy(() => finalAudioForTurn),
  core.serialization.lazy(() => final),
  core.serialization.lazy(() => error_),
]);
export const receiveTextToDialogueWebsocketMessageResponse = receiveTextToDialogueWebsocketMessage;
export const receiveTextToDialogueWebsocketMessageRequest = receiveTextToDialogueWebsocketMessage;
