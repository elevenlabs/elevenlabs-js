import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { allowlistItemRequest, allowlistItemResponse } from '../../api/types/AllowlistItem';

export const AllowlistItem: core.serialization.Schema<AllowlistItem.Raw, ElevenLabs.AllowlistItem> =
  allowlistItemResponse;

export declare namespace AllowlistItem {
  export interface Raw {
    hostname: string;
  }
}
