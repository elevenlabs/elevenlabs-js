import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { breakdownTypes } from '../../api/types/BreakdownTypes';

export const BreakdownTypes: core.serialization.Schema<
  BreakdownTypes.Raw,
  ElevenLabs.BreakdownTypes
> = breakdownTypes;

export declare namespace BreakdownTypes {
  export type Raw =
    | 'none'
    | 'voice'
    | 'voice_multiplier'
    | 'user'
    | 'groups'
    | 'api_keys'
    | 'all_api_keys'
    | 'product_type'
    | 'model'
    | 'resource'
    | 'request_queue'
    | 'region'
    | 'subresource_id'
    | 'reporting_workspace_id'
    | 'has_api_key'
    | 'request_source';
}
