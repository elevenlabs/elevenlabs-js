import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { asrQuality } from '../../api/types/AsrQuality';

export const AsrQuality: core.serialization.Schema<AsrQuality.Raw, ElevenLabs.AsrQuality> =
  asrQuality;

export declare namespace AsrQuality {
  export type Raw = 'high';
}
