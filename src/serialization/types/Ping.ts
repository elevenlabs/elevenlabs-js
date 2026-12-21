import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { pingRequest, pingResponse } from '../../api/types/Ping';
import type { PingType } from './PingType';

export const Ping: core.serialization.Schema<Ping.Raw, ElevenLabs.Ping> =
  pingResponse as unknown as core.serialization.Schema<Ping.Raw, ElevenLabs.Ping>;

export declare namespace Ping {
  export interface Raw {
    type: PingType.Raw;
  }
}
