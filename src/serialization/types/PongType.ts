import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { pongType } from '../../api/types/PongType';

export const PongType: core.serialization.Schema<PongType.Raw, ElevenLabs.PongType> = pongType;

export declare namespace PongType {
  export type Raw = 'pong';
}
