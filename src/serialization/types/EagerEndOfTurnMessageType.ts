import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { eagerEndOfTurnMessageType } from '../../api/types/EagerEndOfTurnMessageType';

export const EagerEndOfTurnMessageType: core.serialization.Schema<
  EagerEndOfTurnMessageType.Raw,
  ElevenLabs.EagerEndOfTurnMessageType
> = eagerEndOfTurnMessageType;

export declare namespace EagerEndOfTurnMessageType {
  export type Raw = 'eager_end_of_turn';
}
