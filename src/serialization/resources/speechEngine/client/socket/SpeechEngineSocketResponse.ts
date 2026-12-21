import type * as ElevenLabs from '../../../../../api';
import * as core from '../../../../../core';
import { ReceiveUpstreamMessage } from '../../../speechEngineUpstream/types/ReceiveUpstreamMessage';

export const SpeechEngineSocketResponse: core.serialization.Schema<
  SpeechEngineSocketResponse.Raw,
  ElevenLabs.speechEngine.ReceiveUpstreamMessage
> = core.serialization.undiscriminatedUnion([ReceiveUpstreamMessage]);

export declare namespace SpeechEngineSocketResponse {
  export type Raw = ReceiveUpstreamMessage.Raw;
}
