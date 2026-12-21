import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import { dubRequestMode } from '../../../../api/resources/dubbing/types/DubRequestMode';

export const DubRequestMode: core.serialization.Schema<
  DubRequestMode.Raw,
  ElevenLabs.dubbing.DubRequestMode
> = dubRequestMode;

export declare namespace DubRequestMode {
  export type Raw = 'automatic' | 'manual';
}
