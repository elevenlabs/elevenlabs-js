import * as core from '../../core';

export const ContentFormat = {
  Html: 'html',
  Markdown: 'markdown',
} as const;

export type ContentFormat = (typeof ContentFormat)[keyof typeof ContentFormat];

export const contentFormat: core.serialization.Schema<any, ContentFormat> =
  core.serialization.enum_(['html', 'markdown']);
