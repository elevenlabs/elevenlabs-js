import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { sortDirection } from '../../api/types/SortDirection';

export const SortDirection: core.serialization.Schema<SortDirection.Raw, ElevenLabs.SortDirection> =
  sortDirection;

export declare namespace SortDirection {
  export type Raw = 'asc' | 'desc';
}
