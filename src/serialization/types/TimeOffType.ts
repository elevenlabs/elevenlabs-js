import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { timeOffType } from '../../api/types/TimeOffType';

export const TimeOffType: core.serialization.Schema<TimeOffType.Raw, ElevenLabs.TimeOffType> =
  timeOffType;

export declare namespace TimeOffType {
  export type Raw = 'staff' | 'asset' | 'location';
}
