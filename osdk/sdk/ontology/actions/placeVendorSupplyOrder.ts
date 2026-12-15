import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace placeVendorSupplyOrder {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    expectedDeliveryDate: {
      displayName: 'ExpectedDeliveryDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isFulfilled: {
      displayName: 'IsFulfilled';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    orderDate: {
      displayName: 'OrderDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    orderedQuantity: {
      displayName: 'OrderedQuantity';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    orderId: {
      displayName: 'OrderId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    scheduleId: {
      displayName: 'ScheduleId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    vendorName: {
      displayName: 'VendorName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Create a new purchase order with a registered AV-equipment vendor to replenish inventory.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly expectedDeliveryDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isFulfilled?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly orderDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly orderedQuantity: ActionParam.PrimitiveType<'integer'>;

    readonly orderId: ActionParam.PrimitiveType<'string'>;

    readonly scheduleId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly vendorName: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a new purchase order with a registered AV-equipment vendor to replenish inventory.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: placeVendorSupplyOrder.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<placeVendorSupplyOrder.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a new purchase order with a registered AV-equipment vendor to replenish inventory.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [expectedDeliveryDate]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isFulfilled]
 * @param {ActionParam.PrimitiveType<"timestamp">} orderDate
 * @param {ActionParam.PrimitiveType<"integer">} orderedQuantity
 * @param {ActionParam.PrimitiveType<"string">} orderId
 * @param {ActionParam.PrimitiveType<"string">} [scheduleId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} vendorName
 */
export interface placeVendorSupplyOrder extends ActionDefinition<placeVendorSupplyOrder.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'placeVendorSupplyOrder';
    description: 'Create a new purchase order with a registered AV-equipment vendor to replenish inventory.';
    displayName: 'Place Vendor Supply Order';
    modifiedEntities: {
      VendorSupplyOrder: {
        created: true;
        modified: false;
      };
    };
    parameters: placeVendorSupplyOrder.ParamsDefinition;
    rid: 'ri.action.place-vendor-supply-order';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'place-vendor-supply-order';

    signatures: placeVendorSupplyOrder.Signatures;
  };
  apiName: 'placeVendorSupplyOrder';
  type: 'action';
  unsanitizedApiName: 'place-vendor-supply-order';
  osdkMetadata: typeof $osdkMetadata;
}

export const placeVendorSupplyOrder: placeVendorSupplyOrder = {
  apiName: 'placeVendorSupplyOrder',
  type: 'action',
  unsanitizedApiName: 'place-vendor-supply-order',
  osdkMetadata: $osdkMetadata,
};
