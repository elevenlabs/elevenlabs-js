import * as core from '../../core';

export const CaptionStyleVerticalPlacementModelAlign = {
  Top: 'top',
  Center: 'center',
  Bottom: 'bottom',
} as const;

export type CaptionStyleVerticalPlacementModelAlign =
  (typeof CaptionStyleVerticalPlacementModelAlign)[keyof typeof CaptionStyleVerticalPlacementModelAlign];

export const captionStyleVerticalPlacementModelAlign: core.serialization.Schema<
  any,
  CaptionStyleVerticalPlacementModelAlign
> = core.serialization.enum_(['top', 'center', 'bottom']);
