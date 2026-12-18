import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { pingType } from '../../api/types/PingType';

export const PingType: core.serialization.Schema<PingType.Raw, ElevenLabs.PingType> = pingType;

export declare namespace PingType {
  export type Raw = 'ping';
}
