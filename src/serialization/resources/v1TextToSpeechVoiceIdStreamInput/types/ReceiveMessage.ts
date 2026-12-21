import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import {
  receiveMessageRequest,
  receiveMessageResponse,
} from '../../../../api/resources/v1TextToSpeechVoiceIdStreamInput/types/ReceiveMessage';
import type { AudioOutput } from '../../../types/AudioOutput';
import type { FinalOutput } from '../../../types/FinalOutput';

export const ReceiveMessage: core.serialization.Schema<
  ReceiveMessage.Raw,
  ElevenLabs.textToSpeech.ReceiveMessage
> = receiveMessageResponse;

export declare namespace ReceiveMessage {
  export type Raw = AudioOutput.Raw | FinalOutput.Raw;
}
