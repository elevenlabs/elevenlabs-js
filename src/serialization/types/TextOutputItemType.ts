import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { textOutputItemType } from '../../api/types/TextOutputItemType';

export const TextOutputItemType: core.serialization.Schema<
  TextOutputItemType.Raw,
  ElevenLabs.TextOutputItemType
> = textOutputItemType;

export declare namespace TextOutputItemType {
  export type Raw = 'text';
}
