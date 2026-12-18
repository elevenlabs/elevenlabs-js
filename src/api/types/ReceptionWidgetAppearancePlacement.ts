import * as core from '../../core';

export const ReceptionWidgetAppearancePlacement = {
  TopLeft: 'top-left',
  Top: 'top',
  TopRight: 'top-right',
  BottomLeft: 'bottom-left',
  Bottom: 'bottom',
  BottomRight: 'bottom-right',
} as const;

export type ReceptionWidgetAppearancePlacement =
  (typeof ReceptionWidgetAppearancePlacement)[keyof typeof ReceptionWidgetAppearancePlacement];

export const receptionWidgetAppearancePlacement: core.serialization.Schema<
  any,
  ReceptionWidgetAppearancePlacement
> = core.serialization.enum_([
  'top-left',
  'top',
  'top-right',
  'bottom-left',
  'bottom',
  'bottom-right',
]);
