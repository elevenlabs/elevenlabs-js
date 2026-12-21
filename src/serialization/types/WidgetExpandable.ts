import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { widgetExpandable } from '../../api/types/WidgetExpandable';

export const WidgetExpandable: core.serialization.Schema<
  WidgetExpandable.Raw,
  ElevenLabs.WidgetExpandable
> = widgetExpandable;

export declare namespace WidgetExpandable {
  export type Raw = 'never' | 'mobile' | 'desktop' | 'always';
}
