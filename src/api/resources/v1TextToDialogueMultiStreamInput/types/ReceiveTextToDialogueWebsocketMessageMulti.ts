import * as core from '../../../../core';
import { AudioChunkMulti, audioChunkMulti } from '../../../types/AudioChunkMulti';
import {
  FinalAudioForTurnMulti,
  finalAudioForTurnMulti,
} from '../../../types/FinalAudioForTurnMulti';
import { FinalMulti, finalMulti } from '../../../types/FinalMulti';
import { Error_, error_ } from '../../../types/Error_';

export type ReceiveTextToDialogueWebsocketMessageMulti =
  | AudioChunkMulti
  | FinalAudioForTurnMulti
  | FinalMulti
  | Error_;

export const receiveTextToDialogueWebsocketMessageMulti: core.serialization.Schema<
  any,
  ReceiveTextToDialogueWebsocketMessageMulti
> = core.serialization.undiscriminatedUnion([
  core.serialization.lazy(() => audioChunkMulti),
  core.serialization.lazy(() => finalAudioForTurnMulti),
  core.serialization.lazy(() => finalMulti),
  core.serialization.lazy(() => error_),
]);
export const receiveTextToDialogueWebsocketMessageMultiResponse =
  receiveTextToDialogueWebsocketMessageMulti;
export const receiveTextToDialogueWebsocketMessageMultiRequest =
  receiveTextToDialogueWebsocketMessageMulti;
