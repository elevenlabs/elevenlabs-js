import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { allowedValuesRequest, allowedValuesResponse } from '../../api/types/AllowedValues';

export const AllowedValues: core.serialization.Schema<AllowedValues.Raw, ElevenLabs.AllowedValues> =
  allowedValuesResponse;

export declare namespace AllowedValues {
  export interface Raw {
    dynamic_variable: string;
    skip_if_missing?: boolean | null;
  }
}
