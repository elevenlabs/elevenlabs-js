import * as core from '../../core';

export const ReceptionWidgetAppearanceVariant = {
  Tiny: 'tiny',
  Compact: 'compact',
  Full: 'full',
} as const;

export type ReceptionWidgetAppearanceVariant =
  (typeof ReceptionWidgetAppearanceVariant)[keyof typeof ReceptionWidgetAppearanceVariant];

export const receptionWidgetAppearanceVariant: core.serialization.Schema<
  any,
  ReceptionWidgetAppearanceVariant
> = core.serialization.enum_(['tiny', 'compact', 'full']);
