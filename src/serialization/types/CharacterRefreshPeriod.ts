import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { characterRefreshPeriod } from '../../api/types/CharacterRefreshPeriod';

export const CharacterRefreshPeriod: core.serialization.Schema<
  CharacterRefreshPeriod.Raw,
  ElevenLabs.CharacterRefreshPeriod
> = characterRefreshPeriod;

export declare namespace CharacterRefreshPeriod {
  export type Raw = 'monthly_period' | '3_month_period' | '6_month_period' | 'annual_period';
}
