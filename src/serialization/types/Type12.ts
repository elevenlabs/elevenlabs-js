import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { type12 } from '../../api/types/Type12';

export const Type12: core.serialization.Schema<Type12.Raw, ElevenLabs.Type12> = type12;

export declare namespace Type12 {
  export type Raw = 'boolean' | 'string' | 'integer' | 'number';
}
