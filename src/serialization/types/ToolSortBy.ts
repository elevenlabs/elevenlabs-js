import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { toolSortBy } from '../../api/types/ToolSortBy';

export const ToolSortBy: core.serialization.Schema<ToolSortBy.Raw, ElevenLabs.ToolSortBy> =
  toolSortBy;

export declare namespace ToolSortBy {
  export type Raw = 'name' | 'created_at';
}
