import * as core from '../../core';

export const CaptionStyleHorizontalPlacementModelAlign = {
  Left: 'left',
  Center: 'center',
  Right: 'right',
} as const;

export type CaptionStyleHorizontalPlacementModelAlign =
  (typeof CaptionStyleHorizontalPlacementModelAlign)[keyof typeof CaptionStyleHorizontalPlacementModelAlign];

export const captionStyleHorizontalPlacementModelAlign: core.serialization.Schema<
  any,
  CaptionStyleHorizontalPlacementModelAlign
> = core.serialization.enum_(['left', 'center', 'right']);
