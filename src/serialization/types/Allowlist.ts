import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { allowlistItem } from '../../api/types/AllowlistItem';
import type { AllowlistItem } from './AllowlistItem';

export const Allowlist: core.serialization.Schema<Allowlist.Raw, ElevenLabs.Allowlist> =
  core.serialization.list(core.serialization.lazy(() => allowlistItem));

export declare namespace Allowlist {
  export type Raw = AllowlistItem.Raw[];
}
