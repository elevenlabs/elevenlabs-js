import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { type2 } from '../../api/types/Type2';

export const Type2: core.serialization.Schema<Type2.Raw, ElevenLabs.Type2> = type2;

export declare namespace Type2 {
  export type Raw = 'agent_chat_response_part';
}
