import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { receptionWidgetAppearanceVariant } from '../../api/types/ReceptionWidgetAppearanceVariant';

export const ReceptionWidgetAppearanceVariant: core.serialization.Schema<
  ReceptionWidgetAppearanceVariant.Raw,
  ElevenLabs.ReceptionWidgetAppearanceVariant
> = receptionWidgetAppearanceVariant;

export declare namespace ReceptionWidgetAppearanceVariant {
  export type Raw = 'tiny' | 'compact' | 'full';
}
