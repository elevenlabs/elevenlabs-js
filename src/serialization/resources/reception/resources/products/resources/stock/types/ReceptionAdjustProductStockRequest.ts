import type * as ElevenLabs from '../../../../../../../../api';
import * as core from '../../../../../../../../core';
import {
  receptionAdjustProductStockRequestRequest,
  receptionAdjustProductStockRequestResponse,
} from '../../../../../../../../api/resources/reception/resources/products/resources/stock/types/ReceptionAdjustProductStockRequest';

export const ReceptionAdjustProductStockRequest: core.serialization.Schema<
  ReceptionAdjustProductStockRequest.Raw,
  ElevenLabs.reception.products.stock.ReceptionAdjustProductStockRequest
> = receptionAdjustProductStockRequestResponse as unknown as core.serialization.Schema<
  ReceptionAdjustProductStockRequest.Raw,
  ElevenLabs.reception.products.stock.ReceptionAdjustProductStockRequest
>;

export declare namespace ReceptionAdjustProductStockRequest {
  export interface Raw {
    location_id: string;
    delta: number;
  }
}
