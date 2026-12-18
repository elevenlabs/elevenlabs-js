import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { widgetStylesRequest, widgetStylesResponse } from '../../api/types/WidgetStyles';

export const WidgetStyles: core.serialization.Schema<WidgetStyles.Raw, ElevenLabs.WidgetStyles> =
  widgetStylesResponse;

export declare namespace WidgetStyles {
  export interface Raw {
    base?: string | null;
    base_hover?: string | null;
    base_active?: string | null;
    base_border?: string | null;
    base_subtle?: string | null;
    base_primary?: string | null;
    base_error?: string | null;
    accent?: string | null;
    accent_hover?: string | null;
    accent_active?: string | null;
    accent_border?: string | null;
    accent_subtle?: string | null;
    accent_primary?: string | null;
    launcher_base?: string | null;
    launcher_base_hover?: string | null;
    launcher_base_active?: string | null;
    launcher_base_border?: string | null;
    launcher_base_subtle?: string | null;
    launcher_base_primary?: string | null;
    launcher_accent?: string | null;
    launcher_accent_hover?: string | null;
    launcher_accent_active?: string | null;
    launcher_accent_primary?: string | null;
    overlay_padding?: number | null;
    button_radius?: number | null;
    input_radius?: number | null;
    bubble_radius?: number | null;
    sheet_radius?: number | null;
    compact_sheet_radius?: number | null;
    dropdown_sheet_radius?: number | null;
  }
}
