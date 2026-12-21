import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { resellerWorkspaceSort } from '../../api/types/ResellerWorkspaceSort';

export const ResellerWorkspaceSort: core.serialization.Schema<
  ResellerWorkspaceSort.Raw,
  ElevenLabs.ResellerWorkspaceSort
> = resellerWorkspaceSort;

export declare namespace ResellerWorkspaceSort {
  export type Raw = 'newest' | 'oldest' | 'name';
}
