import * as core from '../../core';

export const HtmlExportOptionsFormat = {
  Html: 'html',
} as const;

export type HtmlExportOptionsFormat =
  (typeof HtmlExportOptionsFormat)[keyof typeof HtmlExportOptionsFormat];

export const htmlExportOptionsFormat: core.serialization.Schema<any, HtmlExportOptionsFormat> =
  core.serialization.stringLiteral('html');
