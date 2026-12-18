import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { rulePriority } from '../../api/types/RulePriority';

export const RulePriority: core.serialization.Schema<RulePriority.Raw, ElevenLabs.RulePriority> =
  rulePriority;

export declare namespace RulePriority {
  export type Raw = 'strict' | 'suggestion';
}
