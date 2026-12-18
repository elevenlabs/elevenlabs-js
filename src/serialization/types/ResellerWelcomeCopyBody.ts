import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { resellerWelcomeCopyBodyItem } from '../../api/types/ResellerWelcomeCopyBodyItem';
import type { ResellerWelcomeCopyBodyItem } from './ResellerWelcomeCopyBodyItem';

export const ResellerWelcomeCopyBody: core.serialization.Schema<
  ResellerWelcomeCopyBody.Raw,
  ElevenLabs.ResellerWelcomeCopyBody
> = core.serialization.list(core.serialization.lazy(() => resellerWelcomeCopyBodyItem));

export declare namespace ResellerWelcomeCopyBody {
  export type Raw = ResellerWelcomeCopyBodyItem.Raw[];
}
