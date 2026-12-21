import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { turnResumedMessageType } from '../../api/types/TurnResumedMessageType';

export const TurnResumedMessageType: core.serialization.Schema<
  TurnResumedMessageType.Raw,
  ElevenLabs.TurnResumedMessageType
> = turnResumedMessageType;

export declare namespace TurnResumedMessageType {
  export type Raw = 'turn_resumed';
}
