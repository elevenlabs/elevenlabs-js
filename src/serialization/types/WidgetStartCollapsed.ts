import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { widgetStartCollapsed } from '../../api/types/WidgetStartCollapsed';

export const WidgetStartCollapsed: core.serialization.Schema<
  WidgetStartCollapsed.Raw,
  ElevenLabs.WidgetStartCollapsed
> = widgetStartCollapsed;

export declare namespace WidgetStartCollapsed {
  export type Raw = 'never' | 'mobile' | 'always';
}
