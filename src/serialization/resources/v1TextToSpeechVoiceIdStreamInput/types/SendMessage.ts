import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import {
  sendMessageRequest,
  sendMessageResponse,
} from '../../../../api/resources/v1TextToSpeechVoiceIdStreamInput/types/SendMessage';
import type { CloseConnection } from '../../../types/CloseConnection';
import type { InitializeConnection } from '../../../types/InitializeConnection';
import type { SendText } from '../../../types/SendText';

export const SendMessage: core.serialization.Schema<
  SendMessage.Raw,
  ElevenLabs.textToSpeech.SendMessage
> = sendMessageResponse;

export declare namespace SendMessage {
  export type Raw = InitializeConnection.Raw | SendText.Raw | CloseConnection.Raw;
}
