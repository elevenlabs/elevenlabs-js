import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { turnDetectionType } from '../../api/types/TurnDetectionType';

export const TurnDetectionType: core.serialization.Schema<
  TurnDetectionType.Raw,
  ElevenLabs.TurnDetectionType
> = turnDetectionType;

export declare namespace TurnDetectionType {
  export type Raw = 'semantic_vad' | 'server_vad';
}
