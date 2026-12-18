import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import {
  receiveMessageMultiRequest,
  receiveMessageMultiResponse,
} from '../../../../api/resources/v1TextToSpeechVoiceIdMultiStreamInput/types/ReceiveMessageMulti';
import type { AudioOutputMulti } from '../../../types/AudioOutputMulti';
import type { FinalOutputMulti } from '../../../types/FinalOutputMulti';

export const ReceiveMessageMulti: core.serialization.Schema<
  ReceiveMessageMulti.Raw,
  ElevenLabs.textToSpeechMultiContext.ReceiveMessageMulti
> = receiveMessageMultiResponse;

export declare namespace ReceiveMessageMulti {
  export type Raw = AudioOutputMulti.Raw | FinalOutputMulti.Raw;
}
