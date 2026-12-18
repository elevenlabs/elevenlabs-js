import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  receptionWidgetAppearanceRequest,
  receptionWidgetAppearanceResponse,
} from '../../api/types/ReceptionWidgetAppearance';
import type { ReceptionWidgetAppearancePlacement } from './ReceptionWidgetAppearancePlacement';
import type { ReceptionWidgetAppearanceVariant } from './ReceptionWidgetAppearanceVariant';

export const ReceptionWidgetAppearance: core.serialization.Schema<
  ReceptionWidgetAppearance.Raw,
  ElevenLabs.ReceptionWidgetAppearance
> = receptionWidgetAppearanceResponse;

export declare namespace ReceptionWidgetAppearance {
  export interface Raw {
    orb_color_1: string;
    orb_color_2: string;
    variant: ReceptionWidgetAppearanceVariant.Raw;
    placement: ReceptionWidgetAppearancePlacement.Raw;
    dismissible: boolean;
    main_label?: string | null;
    start_call?: string | null;
  }
}
