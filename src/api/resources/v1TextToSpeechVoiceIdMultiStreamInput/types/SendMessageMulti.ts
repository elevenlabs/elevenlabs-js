import * as core from '../../../../core';
import {
  InitializeConnectionMulti,
  initializeConnectionMulti,
} from '../../../types/InitializeConnectionMulti';
import { InitialiseContext, initialiseContext } from '../../../types/InitialiseContext';
import { SendTextMulti, sendTextMulti } from '../../../types/SendTextMulti';
import { FlushContext, flushContext } from '../../../types/FlushContext';
import { CloseContext, closeContext } from '../../../types/CloseContext';
import { CloseSocket, closeSocket } from '../../../types/CloseSocket';
import { KeepContextAlive, keepContextAlive } from '../../../types/KeepContextAlive';

export type SendMessageMulti =
  | InitializeConnectionMulti
  | InitialiseContext
  | SendTextMulti
  | FlushContext
  | CloseContext
  | CloseSocket
  | KeepContextAlive;

export const sendMessageMulti: core.serialization.Schema<any, SendMessageMulti> =
  core.serialization.undiscriminatedUnion([
    core.serialization.lazy(() => initializeConnectionMulti),
    core.serialization.lazy(() => initialiseContext),
    core.serialization.lazy(() => sendTextMulti),
    core.serialization.lazy(() => flushContext),
    core.serialization.lazy(() => closeContext),
    core.serialization.lazy(() => closeSocket),
    core.serialization.lazy(() => keepContextAlive),
  ]);
export const sendMessageMultiResponse = sendMessageMulti;
export const sendMessageMultiRequest = sendMessageMulti;
