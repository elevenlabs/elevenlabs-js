import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { priorityIntent } from '../../api/types/PriorityIntent';

export const PriorityIntent: core.serialization.Schema<
  PriorityIntent.Raw,
  ElevenLabs.PriorityIntent
> = priorityIntent;

export declare namespace PriorityIntent {
  export type Raw = 'emergency' | 'urgent' | 'normal';
}
