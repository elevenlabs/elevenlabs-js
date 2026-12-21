import * as core from '../../core';

export const veo31FastRequestDurationSecs: core.serialization.Schema<
  any,
  Veo31FastRequestDurationSecs
> = core.serialization.number() as unknown as core.serialization.Schema<
  any,
  Veo31FastRequestDurationSecs
>;

export type Veo31FastRequestDurationSecs = 4 | 6 | 8;
