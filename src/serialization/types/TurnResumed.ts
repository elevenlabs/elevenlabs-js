import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { turnResumedRequest, turnResumedResponse } from '../../api/types/TurnResumed';
import type { TurnResumedMessageType } from './TurnResumedMessageType';

export const TurnResumed: core.serialization.Schema<TurnResumed.Raw, ElevenLabs.TurnResumed> =
  turnResumedResponse;

export declare namespace TurnResumed {
  export interface Raw {
    message_type?: TurnResumedMessageType.Raw | null;
    channel_index?: number | null;
    text: string;
  }
}
