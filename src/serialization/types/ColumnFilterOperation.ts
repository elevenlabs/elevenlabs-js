import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { columnFilterOperation } from '../../api/types/ColumnFilterOperation';

export const ColumnFilterOperation: core.serialization.Schema<
  ColumnFilterOperation.Raw,
  ElevenLabs.ColumnFilterOperation
> = columnFilterOperation;

export declare namespace ColumnFilterOperation {
  export type Raw = 'in' | 'not_in' | 'le' | 'ge' | 'lt' | 'gt' | 'eq' | 'neq';
}
