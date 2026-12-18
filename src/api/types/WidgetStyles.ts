import * as core from '../../core';

export interface WidgetStyles {
  /** The base background color. */
  base?: string;
  /** The color of the base background when hovered. */
  baseHover?: string;
  /** The color of the base background when active (clicked). */
  baseActive?: string;
  /** The color of the border against the base background. */
  baseBorder?: string;
  /** The color of subtle text against the base background. */
  baseSubtle?: string;
  /** The color of primary text against the base background. */
  basePrimary?: string;
  /** The color of error text against the base background. */
  baseError?: string;
  /** The accent background color. */
  accent?: string;
  /** The color of the accent background when hovered. */
  accentHover?: string;
  /** The color of the accent background when active (clicked). */
  accentActive?: string;
  /** The color of the border against the accent background. */
  accentBorder?: string;
  /** The color of subtle text against the accent background. */
  accentSubtle?: string;
  /** The color of primary text against the accent background. */
  accentPrimary?: string;
  /** The launcher background color. Defaults to base. */
  launcherBase?: string;
  /** The color of the launcher background when hovered. Defaults to base_hover. */
  launcherBaseHover?: string;
  /** The color of the launcher background when active (clicked). Defaults to base_active. */
  launcherBaseActive?: string;
  /** The color of the border against the launcher background. Defaults to base_border. */
  launcherBaseBorder?: string;
  /** The color of subtle text against the launcher background. Defaults to base_subtle. */
  launcherBaseSubtle?: string;
  /** The color of primary text against the launcher background. Defaults to base_primary. */
  launcherBasePrimary?: string;
  /** The launcher accent background color. Defaults to accent. */
  launcherAccent?: string;
  /** The color of the launcher accent background when hovered. Defaults to accent_hover. */
  launcherAccentHover?: string;
  /** The color of the launcher accent background when active (clicked). Defaults to accent_active. */
  launcherAccentActive?: string;
  /** The color of primary text against the launcher accent background. Defaults to accent_primary. */
  launcherAccentPrimary?: string;
  /** The padding around the edges of the viewport. */
  overlayPadding?: number;
  /** The radius of the buttons. */
  buttonRadius?: number;
  /** The radius of the input fields. */
  inputRadius?: number;
  /** The radius of the chat bubbles. */
  bubbleRadius?: number;
  /** The default radius of sheets. */
  sheetRadius?: number;
  /** The radius of the sheet in compact mode. */
  compactSheetRadius?: number;
  /** The radius of the dropdown sheet. */
  dropdownSheetRadius?: number;
}
/**
 * zurg schema for the WidgetStyles model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const widgetStyles: core.serialization.Schema<any, WidgetStyles> = core.serialization.object(
  {
    base: core.serialization.string().optional(),
    baseHover: core.serialization.property('base_hover', core.serialization.string().optional()),
    baseActive: core.serialization.property('base_active', core.serialization.string().optional()),
    baseBorder: core.serialization.property('base_border', core.serialization.string().optional()),
    baseSubtle: core.serialization.property('base_subtle', core.serialization.string().optional()),
    basePrimary: core.serialization.property(
      'base_primary',
      core.serialization.string().optional(),
    ),
    baseError: core.serialization.property('base_error', core.serialization.string().optional()),
    accent: core.serialization.string().optional(),
    accentHover: core.serialization.property(
      'accent_hover',
      core.serialization.string().optional(),
    ),
    accentActive: core.serialization.property(
      'accent_active',
      core.serialization.string().optional(),
    ),
    accentBorder: core.serialization.property(
      'accent_border',
      core.serialization.string().optional(),
    ),
    accentSubtle: core.serialization.property(
      'accent_subtle',
      core.serialization.string().optional(),
    ),
    accentPrimary: core.serialization.property(
      'accent_primary',
      core.serialization.string().optional(),
    ),
    launcherBase: core.serialization.property(
      'launcher_base',
      core.serialization.string().optional(),
    ),
    launcherBaseHover: core.serialization.property(
      'launcher_base_hover',
      core.serialization.string().optional(),
    ),
    launcherBaseActive: core.serialization.property(
      'launcher_base_active',
      core.serialization.string().optional(),
    ),
    launcherBaseBorder: core.serialization.property(
      'launcher_base_border',
      core.serialization.string().optional(),
    ),
    launcherBaseSubtle: core.serialization.property(
      'launcher_base_subtle',
      core.serialization.string().optional(),
    ),
    launcherBasePrimary: core.serialization.property(
      'launcher_base_primary',
      core.serialization.string().optional(),
    ),
    launcherAccent: core.serialization.property(
      'launcher_accent',
      core.serialization.string().optional(),
    ),
    launcherAccentHover: core.serialization.property(
      'launcher_accent_hover',
      core.serialization.string().optional(),
    ),
    launcherAccentActive: core.serialization.property(
      'launcher_accent_active',
      core.serialization.string().optional(),
    ),
    launcherAccentPrimary: core.serialization.property(
      'launcher_accent_primary',
      core.serialization.string().optional(),
    ),
    overlayPadding: core.serialization.property(
      'overlay_padding',
      core.serialization.number().optional(),
    ),
    buttonRadius: core.serialization.property(
      'button_radius',
      core.serialization.number().optional(),
    ),
    inputRadius: core.serialization.property(
      'input_radius',
      core.serialization.number().optional(),
    ),
    bubbleRadius: core.serialization.property(
      'bubble_radius',
      core.serialization.number().optional(),
    ),
    sheetRadius: core.serialization.property(
      'sheet_radius',
      core.serialization.number().optional(),
    ),
    compactSheetRadius: core.serialization.property(
      'compact_sheet_radius',
      core.serialization.number().optional(),
    ),
    dropdownSheetRadius: core.serialization.property(
      'dropdown_sheet_radius',
      core.serialization.number().optional(),
    ),
  },
);
export const widgetStylesResponse = widgetStyles;
export const widgetStylesRequest = widgetStyles;
