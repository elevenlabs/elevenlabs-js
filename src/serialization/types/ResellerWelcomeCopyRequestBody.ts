import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { resellerWelcomeCopyRequestBodyItem } from '../../api/resources/reception/resources/welcomeEmail/types/ResellerWelcomeCopyRequestBodyItem';
import type { ResellerWelcomeCopyRequestBodyItem } from '../resources/reception/resources/welcomeEmail/types/ResellerWelcomeCopyRequestBodyItem';

export const ResellerWelcomeCopyRequestBody: core.serialization.Schema<
  ResellerWelcomeCopyRequestBody.Raw,
  ElevenLabs.ResellerWelcomeCopyRequestBody
> = core.serialization.list(core.serialization.lazy(() => resellerWelcomeCopyRequestBodyItem));

export declare namespace ResellerWelcomeCopyRequestBody {
  export type Raw = ResellerWelcomeCopyRequestBodyItem.Raw[];
}
