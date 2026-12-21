import * as core from '../../../../core';
import { InitializeConnection, initializeConnection } from '../../../types/InitializeConnection';
import { SendText, sendText } from '../../../types/SendText';
import { CloseConnection, closeConnection } from '../../../types/CloseConnection';

export type SendMessage = InitializeConnection | SendText | CloseConnection;

export const sendMessage: core.serialization.Schema<any, SendMessage> =
  core.serialization.undiscriminatedUnion([
    core.serialization.lazy(() => initializeConnection),
    core.serialization.lazy(() => sendText),
    core.serialization.lazy(() => closeConnection),
  ]);
export const sendMessageResponse = sendMessage;
export const sendMessageRequest = sendMessage;
