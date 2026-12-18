import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  multimodalMessageRequest,
  multimodalMessageResponse,
} from '../../api/types/MultimodalMessage';
import type { MultimodalMessageFile } from './MultimodalMessageFile';
import type { MultimodalMessageFilesItem } from './MultimodalMessageFilesItem';
import type { MultimodalMessageText } from './MultimodalMessageText';
import type { MultimodalMessageType } from './MultimodalMessageType';

export const MultimodalMessage: core.serialization.Schema<
  MultimodalMessage.Raw,
  ElevenLabs.MultimodalMessage
> = multimodalMessageResponse;

export declare namespace MultimodalMessage {
  export interface Raw {
    type?: MultimodalMessageType.Raw | null;
    text?: MultimodalMessageText.Raw | null;
    file?: MultimodalMessageFile.Raw | null;
    files?: MultimodalMessageFilesItem.Raw[] | null;
  }
}
