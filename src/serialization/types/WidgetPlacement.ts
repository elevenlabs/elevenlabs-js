import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { widgetPlacement } from '../../api/types/WidgetPlacement';

export const WidgetPlacement: core.serialization.Schema<
  WidgetPlacement.Raw,
  ElevenLabs.WidgetPlacement
> = widgetPlacement;

export declare namespace WidgetPlacement {
  export type Raw = 'top-left' | 'top' | 'top-right' | 'bottom-left' | 'bottom' | 'bottom-right';
}
