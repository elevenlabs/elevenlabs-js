import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { iconRequest, iconResponse } from '../../api/types/Icon';
import type { IconTheme } from './IconTheme';

export const Icon: core.serialization.Schema<Icon.Raw, ElevenLabs.Icon> = iconResponse;

export declare namespace Icon {
  export interface Raw {
    src: string;
    mimeType?: string | null;
    sizes?: string[] | null;
    theme?: IconTheme.Raw | null;
  }
}
