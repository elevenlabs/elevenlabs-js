import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { pongRequest, pongResponse } from '../../api/types/Pong';
import type { PongType } from './PongType';

export const Pong: core.serialization.Schema<Pong.Raw, ElevenLabs.Pong> =
  pongResponse as unknown as core.serialization.Schema<Pong.Raw, ElevenLabs.Pong>;

export declare namespace Pong {
  export interface Raw {
    type: PongType.Raw;
  }
}
