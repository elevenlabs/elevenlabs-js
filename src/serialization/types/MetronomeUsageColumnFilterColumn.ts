import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { metronomeUsageColumnFilterColumn } from '../../api/types/MetronomeUsageColumnFilterColumn';

export const MetronomeUsageColumnFilterColumn: core.serialization.Schema<
  MetronomeUsageColumnFilterColumn.Raw,
  ElevenLabs.MetronomeUsageColumnFilterColumn
> = metronomeUsageColumnFilterColumn;

export declare namespace MetronomeUsageColumnFilterColumn {
  export type Raw =
    | 'model'
    | 'request_source'
    | 'fiat_charge_type'
    | 'fiat_currency'
    | 'user_id'
    | 'hashed_xi_api_key'
    | 'region'
    | 'reporting_workspace_id'
    | 'billing_group_id'
    | 'product_type'
    | 'surface'
    | 'actor';
}
