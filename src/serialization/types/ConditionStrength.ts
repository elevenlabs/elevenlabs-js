import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { conditionStrength } from '../../api/types/ConditionStrength';

export const ConditionStrength: core.serialization.Schema<
  ConditionStrength.Raw,
  ElevenLabs.ConditionStrength
> = conditionStrength;

export declare namespace ConditionStrength {
  export type Raw = 'low' | 'medium' | 'high' | 'xhigh';
}
