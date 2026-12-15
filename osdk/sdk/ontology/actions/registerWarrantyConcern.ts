import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerWarrantyConcern {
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
    expiryDate: {
      displayName: 'ExpiryDate';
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
    hasConcernFlag: {
      displayName: 'HasConcernFlag';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    productId: {
      displayName: 'ProductId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    purchaserName: {
      displayName: 'PurchaserName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    registrationDate: {
      displayName: 'RegistrationDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    registrationId: {
      displayName: 'RegistrationId';
      multiplicity: false;
      nullable: false;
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
  };

  /**
   * File or flag a warranty concern for a purchased AV product.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly expiryDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hasConcernFlag?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly productId: ActionParam.PrimitiveType<'string'>;

    readonly purchaserName: ActionParam.PrimitiveType<'string'>;

    readonly registrationDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly registrationId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * File or flag a warranty concern for a purchased AV product.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerWarrantyConcern.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerWarrantyConcern.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * File or flag a warranty concern for a purchased AV product.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [expiryDate]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [hasConcernFlag]
 * @param {ActionParam.PrimitiveType<"string">} productId
 * @param {ActionParam.PrimitiveType<"string">} purchaserName
 * @param {ActionParam.PrimitiveType<"timestamp">} registrationDate
 * @param {ActionParam.PrimitiveType<"string">} registrationId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerWarrantyConcern extends ActionDefinition<registerWarrantyConcern.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerWarrantyConcern';
    description: 'File or flag a warranty concern for a purchased AV product.';
    displayName: 'Register Warranty Concern';
    modifiedEntities: {
      WarrantyRegistration: {
        created: true;
        modified: false;
      };
    };
    parameters: registerWarrantyConcern.ParamsDefinition;
    rid: 'ri.action.register-warranty-concern';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-warranty-concern';

    signatures: registerWarrantyConcern.Signatures;
  };
  apiName: 'registerWarrantyConcern';
  type: 'action';
  unsanitizedApiName: 'register-warranty-concern';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerWarrantyConcern: registerWarrantyConcern = {
  apiName: 'registerWarrantyConcern',
  type: 'action',
  unsanitizedApiName: 'register-warranty-concern',
  osdkMetadata: $osdkMetadata,
};
