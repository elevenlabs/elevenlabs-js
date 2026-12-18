import * as core from '../../../../core';
import { AudioOutputMulti, audioOutputMulti } from '../../../types/AudioOutputMulti';
import { FinalOutputMulti, finalOutputMulti } from '../../../types/FinalOutputMulti';

export type ReceiveMessageMulti = AudioOutputMulti | FinalOutputMulti;

export const receiveMessageMulti: core.serialization.Schema<any, ReceiveMessageMulti> =
  core.serialization.undiscriminatedUnion([
    core.serialization.lazy(() => audioOutputMulti),
    core.serialization.lazy(() => finalOutputMulti),
  ]);
export const receiveMessageMultiResponse = receiveMessageMulti;
export const receiveMessageMultiRequest = receiveMessageMulti;
