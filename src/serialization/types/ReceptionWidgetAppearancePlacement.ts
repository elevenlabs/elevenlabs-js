import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { receptionWidgetAppearancePlacement } from '../../api/types/ReceptionWidgetAppearancePlacement';

export const ReceptionWidgetAppearancePlacement: core.serialization.Schema<
  ReceptionWidgetAppearancePlacement.Raw,
  ElevenLabs.ReceptionWidgetAppearancePlacement
> = receptionWidgetAppearancePlacement;

export declare namespace ReceptionWidgetAppearancePlacement {
  export type Raw = 'top-left' | 'top' | 'top-right' | 'bottom-left' | 'bottom' | 'bottom-right';
}
