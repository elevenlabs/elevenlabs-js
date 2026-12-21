import type * as ElevenLabs from '../../api';
import * as core from '../../core';

export const DayOfWeek: core.serialization.Schema<DayOfWeek.Raw, ElevenLabs.DayOfWeek> =
  core.serialization.number();

export declare namespace DayOfWeek {
  export type Raw = number;
}
