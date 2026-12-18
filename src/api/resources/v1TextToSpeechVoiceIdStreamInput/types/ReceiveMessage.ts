import * as core from '../../../../core';
import { AudioOutput, audioOutput } from '../../../types/AudioOutput';
import { FinalOutput, finalOutput } from '../../../types/FinalOutput';

export type ReceiveMessage = AudioOutput | FinalOutput;

export const receiveMessage: core.serialization.Schema<any, ReceiveMessage> =
  core.serialization.undiscriminatedUnion([
    core.serialization.lazy(() => audioOutput),
    core.serialization.lazy(() => finalOutput),
  ]);
export const receiveMessageResponse = receiveMessage;
export const receiveMessageRequest = receiveMessage;
