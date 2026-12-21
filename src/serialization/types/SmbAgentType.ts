import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { smbAgentType } from '../../api/types/SmbAgentType';

export const SmbAgentType: core.serialization.Schema<SmbAgentType.Raw, ElevenLabs.SmbAgentType> =
  smbAgentType;

export declare namespace SmbAgentType {
  export type Raw = 'customer_facing' | 'assistant';
}
