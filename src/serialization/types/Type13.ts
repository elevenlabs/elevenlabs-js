import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { type13 } from '../../api/types/Type13';

export const Type13: core.serialization.Schema<Type13.Raw, ElevenLabs.Type13> = type13;

export declare namespace Type13 {
  export type Raw = 'boolean' | 'string' | 'integer' | 'number';
}
