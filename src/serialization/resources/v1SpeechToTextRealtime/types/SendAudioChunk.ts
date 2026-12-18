import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import {
  sendAudioChunkRequest,
  sendAudioChunkResponse,
} from '../../../../api/resources/v1SpeechToTextRealtime/types/SendAudioChunk';
import type { InputAudioChunk } from '../../../types/InputAudioChunk';
import type { UpdateKeyterms } from '../../../types/UpdateKeyterms';

export const SendAudioChunk: core.serialization.Schema<
  SendAudioChunk.Raw,
  ElevenLabs.speechToText.SendAudioChunk
> = sendAudioChunkResponse;

export declare namespace SendAudioChunk {
  export type Raw = InputAudioChunk.Raw | UpdateKeyterms.Raw;
}
