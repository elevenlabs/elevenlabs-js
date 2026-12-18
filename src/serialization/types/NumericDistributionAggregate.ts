import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  numericDistributionAggregateRequest,
  numericDistributionAggregateResponse,
} from '../../api/types/NumericDistributionAggregate';

export const NumericDistributionAggregate: core.serialization.Schema<
  NumericDistributionAggregate.Raw,
  ElevenLabs.NumericDistributionAggregate
> = numericDistributionAggregateResponse;

export declare namespace NumericDistributionAggregate {
  export interface Raw {
    count?: number | null;
    sum?: number | null;
    min?: number | null;
    max?: number | null;
  }
}
