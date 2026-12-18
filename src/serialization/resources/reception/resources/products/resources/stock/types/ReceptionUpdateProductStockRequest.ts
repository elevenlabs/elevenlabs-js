import type * as ElevenLabs from '../../../../../../../../api';
import * as core from '../../../../../../../../core';
import {
  receptionUpdateProductStockRequestRequest,
  receptionUpdateProductStockRequestResponse,
} from '../../../../../../../../api/resources/reception/resources/products/resources/stock/types/ReceptionUpdateProductStockRequest';

export const ReceptionUpdateProductStockRequest: core.serialization.Schema<
  ReceptionUpdateProductStockRequest.Raw,
  ElevenLabs.reception.products.stock.ReceptionUpdateProductStockRequest
> = receptionUpdateProductStockRequestResponse as unknown as core.serialization.Schema<
  ReceptionUpdateProductStockRequest.Raw,
  ElevenLabs.reception.products.stock.ReceptionUpdateProductStockRequest
>;

export declare namespace ReceptionUpdateProductStockRequest {
  export interface Raw {
    location_id: string;
    on_hand: number;
    expected_on_hand: number;
  }
}
