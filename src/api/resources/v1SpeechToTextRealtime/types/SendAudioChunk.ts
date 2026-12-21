import * as core from '../../../../core';
import { InputAudioChunk, inputAudioChunk } from '../../../types/InputAudioChunk';
import { UpdateKeyterms, updateKeyterms } from '../../../types/UpdateKeyterms';

export type SendAudioChunk = InputAudioChunk | UpdateKeyterms;

export const sendAudioChunk: core.serialization.Schema<any, SendAudioChunk> =
  core.serialization.undiscriminatedUnion([
    core.serialization.lazy(() => inputAudioChunk),
    core.serialization.lazy(() => updateKeyterms),
  ]);
export const sendAudioChunkResponse = sendAudioChunk;
export const sendAudioChunkRequest = sendAudioChunk;
