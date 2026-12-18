import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { widgetConfigResponseSyntaxHighlightTheme } from '../../api/types/WidgetConfigResponseSyntaxHighlightTheme';

export const WidgetConfigResponseSyntaxHighlightTheme: core.serialization.Schema<
  WidgetConfigResponseSyntaxHighlightTheme.Raw,
  ElevenLabs.WidgetConfigResponseSyntaxHighlightTheme
> = widgetConfigResponseSyntaxHighlightTheme;

export declare namespace WidgetConfigResponseSyntaxHighlightTheme {
  export type Raw = 'light' | 'dark';
}
