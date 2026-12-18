import * as core from '../../core';
import {
  ReceptionWidgetAppearanceVariant,
  receptionWidgetAppearanceVariant,
} from './ReceptionWidgetAppearanceVariant';
import {
  ReceptionWidgetAppearancePlacement,
  receptionWidgetAppearancePlacement,
} from './ReceptionWidgetAppearancePlacement';

/**
 * How the website widget looks. A null label follows the receptionist's language.
 */
export interface ReceptionWidgetAppearance {
  /** First color of the widget's orb gradient, as a hex color. */
  orbColor1: string;
  /** Second color of the widget's orb gradient, as a hex color. */
  orbColor2: string;
  /** Widget size, from the smallest ('tiny') to the largest ('full'). */
  variant: ReceptionWidgetAppearanceVariant;
  /** Where on the page the widget sits. */
  placement: ReceptionWidgetAppearancePlacement;
  /** Whether visitors can close the widget. */
  dismissible: boolean;
  /** Text shown on the widget; null uses the default for the receptionist's language. */
  mainLabel?: string;
  /** Text on the button that starts a call; null uses the default for the receptionist's language. */
  startCall?: string;
}
/**
 * zurg schema for the ReceptionWidgetAppearance model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const receptionWidgetAppearance: core.serialization.Schema<any, ReceptionWidgetAppearance> =
  core.serialization.object({
    orbColor1: core.serialization.property('orb_color_1', core.serialization.string()),
    orbColor2: core.serialization.property('orb_color_2', core.serialization.string()),
    variant: core.serialization.lazy(() => receptionWidgetAppearanceVariant),
    placement: core.serialization.lazy(() => receptionWidgetAppearancePlacement),
    dismissible: core.serialization.boolean(),
    mainLabel: core.serialization.property('main_label', core.serialization.string().optional()),
    startCall: core.serialization.property('start_call', core.serialization.string().optional()),
  });
export const receptionWidgetAppearanceResponse = receptionWidgetAppearance;
export const receptionWidgetAppearanceRequest = receptionWidgetAppearance;
