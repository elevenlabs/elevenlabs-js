import type * as ElevenLabs from '../../../../../api';
import * as core from '../../../../../core';
import { ReceiveTextToDialogueWebsocketMessage } from '../../../v1TextToDialogueStreamInput/types/ReceiveTextToDialogueWebsocketMessage';

export const TextToDialogueSocketResponse: core.serialization.Schema<
  TextToDialogueSocketResponse.Raw,
  ElevenLabs.textToDialogue.ReceiveTextToDialogueWebsocketMessage
> = core.serialization.undiscriminatedUnion([ReceiveTextToDialogueWebsocketMessage]);

export declare namespace TextToDialogueSocketResponse {
  export type Raw = ReceiveTextToDialogueWebsocketMessage.Raw;
}
