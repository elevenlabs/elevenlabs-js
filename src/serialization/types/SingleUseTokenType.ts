import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { singleUseTokenType } from '../../api/types/SingleUseTokenType';

export const SingleUseTokenType: core.serialization.Schema<
  SingleUseTokenType.Raw,
  ElevenLabs.SingleUseTokenType
> = singleUseTokenType;

export declare namespace SingleUseTokenType {
  export type Raw = 'realtime_scribe' | 'batch_scribe' | 'tts_websocket';
}
