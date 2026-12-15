import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logAvSale {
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isReturn: {
      displayName: 'IsReturn';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    paymentMethod: {
      displayName: 'PaymentMethod';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    productId: {
      displayName: 'ProductId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    scheduleId: {
      displayName: 'ScheduleId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    staffMemberId: {
      displayName: 'StaffMemberId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    totalAmount: {
      displayName: 'TotalAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    transactionId: {
      displayName: 'TransactionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    transactionTimestamp: {
      displayName: 'TransactionTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Record a new point-of-sale transaction for AV equipment sold at the specialty store.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isReturn?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly paymentMethod: ActionParam.PrimitiveType<'string'>;

    readonly productId?: ActionParam.PrimitiveType<'string'> | null;

    readonly scheduleId?: ActionParam.PrimitiveType<'string'> | null;

    readonly staffMemberId?: ActionParam.PrimitiveType<'string'> | null;

    readonly totalAmount: ActionParam.PrimitiveType<'double'>;

    readonly transactionId: ActionParam.PrimitiveType<'string'>;

    readonly transactionTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record a new point-of-sale transaction for AV equipment sold at the specialty store.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logAvSale.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logAvSale.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record a new point-of-sale transaction for AV equipment sold at the specialty store.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isReturn]
 * @param {ActionParam.PrimitiveType<"string">} paymentMethod
 * @param {ActionParam.PrimitiveType<"string">} [productId]
 * @param {ActionParam.PrimitiveType<"string">} [scheduleId]
 * @param {ActionParam.PrimitiveType<"string">} [staffMemberId]
 * @param {ActionParam.PrimitiveType<"double">} totalAmount
 * @param {ActionParam.PrimitiveType<"string">} transactionId
 * @param {ActionParam.PrimitiveType<"timestamp">} transactionTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface logAvSale extends ActionDefinition<logAvSale.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logAvSale';
    description: 'Record a new point-of-sale transaction for AV equipment sold at the specialty store.';
    displayName: 'Log AV Sale';
    modifiedEntities: {
      SalesTransaction: {
        created: true;
        modified: false;
      };
    };
    parameters: logAvSale.ParamsDefinition;
    rid: 'ri.action.log-av-sale';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-av-sale';

    signatures: logAvSale.Signatures;
  };
  apiName: 'logAvSale';
  type: 'action';
  unsanitizedApiName: 'log-av-sale';
  osdkMetadata: typeof $osdkMetadata;
}

export const logAvSale: logAvSale = {
  apiName: 'logAvSale',
  type: 'action',
  unsanitizedApiName: 'log-av-sale',
  osdkMetadata: $osdkMetadata,
};
