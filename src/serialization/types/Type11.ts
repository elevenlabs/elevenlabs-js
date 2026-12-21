import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { type11 } from '../../api/types/Type11';

export const Type11: core.serialization.Schema<Type11.Raw, ElevenLabs.Type11> = type11;

export declare namespace Type11 {
  export type Raw = 'boolean' | 'string' | 'integer' | 'number';
}
