import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { widgetLayout } from '../../api/types/WidgetLayout';

export const WidgetLayout: core.serialization.Schema<WidgetLayout.Raw, ElevenLabs.WidgetLayout> =
  widgetLayout;

export declare namespace WidgetLayout {
  export type Raw = 'default' | 'side-panel';
}
