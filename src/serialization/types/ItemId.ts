import type * as ElevenLabs from '../../api';
import * as core from '../../core';

export const ItemId: core.serialization.Schema<ItemId.Raw, ElevenLabs.ItemId> =
  core.serialization.string();

export declare namespace ItemId {
  export type Raw = string;
}
