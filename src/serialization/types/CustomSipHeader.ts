import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { customSipHeaderRequest, customSipHeaderResponse } from '../../api/types/CustomSipHeader';

export const CustomSipHeader: core.serialization.Schema<
  CustomSipHeader.Raw,
  ElevenLabs.CustomSipHeader
> = customSipHeaderResponse;

export declare namespace CustomSipHeader {
  export interface Raw {
    key: string;
    value: string;
  }
}
