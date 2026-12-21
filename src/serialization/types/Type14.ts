import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { type14 } from '../../api/types/Type14';

export const Type14: core.serialization.Schema<Type14.Raw, ElevenLabs.Type14> = type14;

export declare namespace Type14 {
  export type Raw = 'boolean' | 'string' | 'integer' | 'number';
}
