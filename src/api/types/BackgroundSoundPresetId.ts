import * as core from '../../core';

export const BackgroundSoundPresetId = {
  Office2: 'office2',
  Office1: 'office1',
  Restaurant: 'restaurant',
  City: 'city',
  Typing: 'typing',
  Elevator1: 'elevator1',
  Elevator2: 'elevator2',
  Elevator3: 'elevator3',
  Elevator4: 'elevator4',
} as const;

export type BackgroundSoundPresetId =
  (typeof BackgroundSoundPresetId)[keyof typeof BackgroundSoundPresetId];

export const backgroundSoundPresetId: core.serialization.Schema<any, BackgroundSoundPresetId> =
  core.serialization.enum_([
    'office2',
    'office1',
    'restaurant',
    'city',
    'typing',
    'elevator1',
    'elevator2',
    'elevator3',
    'elevator4',
  ]);
