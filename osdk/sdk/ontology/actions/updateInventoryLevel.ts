import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateInventoryLevel {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    category: {
      displayName: 'Category';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isDiscontinued: {
      displayName: 'IsDiscontinued';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastRestockedAt: {
      displayName: 'LastRestockedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    orderId: {
      displayName: 'OrderId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    productId: {
      displayName: 'ProductId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    productName: {
      displayName: 'ProductName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    stockQuantity: {
      displayName: 'StockQuantity';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    unitPrice: {
      displayName: 'UnitPrice';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
  };

  /**
   * Adjust the on-hand stock quantity for an AV product after restock or sale.
   */
  export interface Params {
    readonly category: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isDiscontinued?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastRestockedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly orderId?: ActionParam.PrimitiveType<'string'> | null;

    readonly productId: ActionParam.PrimitiveType<'string'>;

    readonly productName: ActionParam.PrimitiveType<'string'>;

    readonly stockQuantity?: ActionParam.PrimitiveType<'integer'> | null;

    readonly unitPrice: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Adjust the on-hand stock quantity for an AV product after restock or sale.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateInventoryLevel.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateInventoryLevel.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Adjust the on-hand stock quantity for an AV product after restock or sale.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} category
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isDiscontinued]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastRestockedAt]
 * @param {ActionParam.PrimitiveType<"string">} [orderId]
 * @param {ActionParam.PrimitiveType<"string">} productId
 * @param {ActionParam.PrimitiveType<"string">} productName
 * @param {ActionParam.PrimitiveType<"integer">} [stockQuantity]
 * @param {ActionParam.PrimitiveType<"double">} unitPrice
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface updateInventoryLevel extends ActionDefinition<updateInventoryLevel.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateInventoryLevel';
    description: 'Adjust the on-hand stock quantity for an AV product after restock or sale.';
    displayName: 'Update Inventory Level';
    modifiedEntities: {
      AvProduct: {
        created: true;
        modified: false;
      };
    };
    parameters: updateInventoryLevel.ParamsDefinition;
    rid: 'ri.action.update-inventory-level';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-inventory-level';

    signatures: updateInventoryLevel.Signatures;
  };
  apiName: 'updateInventoryLevel';
  type: 'action';
  unsanitizedApiName: 'update-inventory-level';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateInventoryLevel: updateInventoryLevel = {
  apiName: 'updateInventoryLevel',
  type: 'action',
  unsanitizedApiName: 'update-inventory-level',
  osdkMetadata: $osdkMetadata,
};
