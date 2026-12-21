import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { widgetConfigSyntaxHighlightTheme } from '../../api/types/WidgetConfigSyntaxHighlightTheme';

export const WidgetConfigSyntaxHighlightTheme: core.serialization.Schema<
  WidgetConfigSyntaxHighlightTheme.Raw,
  ElevenLabs.WidgetConfigSyntaxHighlightTheme
> = widgetConfigSyntaxHighlightTheme;

export declare namespace WidgetConfigSyntaxHighlightTheme {
  export type Raw = 'light' | 'dark';
}
