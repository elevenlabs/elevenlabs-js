import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { columnUnit } from '../../api/types/ColumnUnit';

export const ColumnUnit: core.serialization.Schema<ColumnUnit.Raw, ElevenLabs.ColumnUnit> =
  columnUnit;

export declare namespace ColumnUnit {
  export type Raw =
    | 'ms'
    | 's'
    | 'min'
    | 'duration'
    | 'credits'
    | 'usd'
    | 'eur'
    | 'inr'
    | 'pln'
    | 'gbp'
    | 'ratio'
    | 'rating';
}
