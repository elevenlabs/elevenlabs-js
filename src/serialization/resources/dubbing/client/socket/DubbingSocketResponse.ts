import type * as ElevenLabs from '../../../../../api';
import * as core from '../../../../../core';
import { ReceiveDubbingStreamMessage } from '../../../v1DubbingLive/types/ReceiveDubbingStreamMessage';

export const DubbingSocketResponse: core.serialization.Schema<
  DubbingSocketResponse.Raw,
  ElevenLabs.dubbing.ReceiveDubbingStreamMessage
> = core.serialization.undiscriminatedUnion([ReceiveDubbingStreamMessage]);

export declare namespace DubbingSocketResponse {
  export type Raw = ReceiveDubbingStreamMessage.Raw;
}
