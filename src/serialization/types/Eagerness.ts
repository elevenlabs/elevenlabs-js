import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { eagerness } from '../../api/types/Eagerness';

export const Eagerness: core.serialization.Schema<Eagerness.Raw, ElevenLabs.Eagerness> = eagerness;

export declare namespace Eagerness {
  export type Raw = 'low' | 'medium' | 'high';
}
