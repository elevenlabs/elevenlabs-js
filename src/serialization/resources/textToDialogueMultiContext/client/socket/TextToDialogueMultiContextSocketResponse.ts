import type * as ElevenLabs from '../../../../../api';
import * as core from '../../../../../core';
import { ReceiveTextToDialogueWebsocketMessageMulti } from '../../../v1TextToDialogueMultiStreamInput/types/ReceiveTextToDialogueWebsocketMessageMulti';

export const TextToDialogueMultiContextSocketResponse: core.serialization.Schema<
  TextToDialogueMultiContextSocketResponse.Raw,
  ElevenLabs.textToDialogueMultiContext.ReceiveTextToDialogueWebsocketMessageMulti
> = core.serialization.undiscriminatedUnion([ReceiveTextToDialogueWebsocketMessageMulti]);

export declare namespace TextToDialogueMultiContextSocketResponse {
  export type Raw = ReceiveTextToDialogueWebsocketMessageMulti.Raw;
}
