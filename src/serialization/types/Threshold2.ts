import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { threshold2 } from '../../api/types/Threshold2';

export const Threshold2: core.serialization.Schema<Threshold2.Raw, ElevenLabs.Threshold2> =
  threshold2;

export declare namespace Threshold2 {
  export type Raw = 'low' | 'medium' | 'high';
}
