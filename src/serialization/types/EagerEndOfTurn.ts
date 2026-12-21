import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { eagerEndOfTurnRequest, eagerEndOfTurnResponse } from '../../api/types/EagerEndOfTurn';
import type { EagerEndOfTurnMessageType } from './EagerEndOfTurnMessageType';

export const EagerEndOfTurn: core.serialization.Schema<
  EagerEndOfTurn.Raw,
  ElevenLabs.EagerEndOfTurn
> = eagerEndOfTurnResponse;

export declare namespace EagerEndOfTurn {
  export interface Raw {
    message_type?: EagerEndOfTurnMessageType.Raw | null;
    channel_index?: number | null;
    text: string;
    turn_probability: number;
  }
}
