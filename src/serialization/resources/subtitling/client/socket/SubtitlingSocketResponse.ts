import type * as ElevenLabs from '../../../../../api';
import * as core from '../../../../../core';
import { ReceiveSubtitlingStreamMessage } from '../../../v1SubtitlingRealtime/types/ReceiveSubtitlingStreamMessage';

export const SubtitlingSocketResponse: core.serialization.Schema<
  SubtitlingSocketResponse.Raw,
  ElevenLabs.subtitling.ReceiveSubtitlingStreamMessage
> = core.serialization.undiscriminatedUnion([ReceiveSubtitlingStreamMessage]);

export declare namespace SubtitlingSocketResponse {
  export type Raw = ReceiveSubtitlingStreamMessage.Raw;
}
