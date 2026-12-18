import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { userMemoryScale } from '../../api/types/UserMemoryScale';

export const UserMemoryScale: core.serialization.Schema<
  UserMemoryScale.Raw,
  ElevenLabs.UserMemoryScale
> = userMemoryScale;

export declare namespace UserMemoryScale {
  export type Raw = 'minimal' | 'balanced' | 'maximum';
}
