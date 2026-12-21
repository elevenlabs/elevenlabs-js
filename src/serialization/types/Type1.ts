import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { type1 } from '../../api/types/Type1';

export const Type1: core.serialization.Schema<Type1.Raw, ElevenLabs.Type1> = type1;

export declare namespace Type1 {
  export type Raw = 'agent_response';
}
