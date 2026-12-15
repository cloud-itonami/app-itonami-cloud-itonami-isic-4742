import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-4742 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objAvProduct = defineObject({
  apiName: "AvProduct",
  displayName: "AV Equipment Product",
  pluralDisplayName: "AV Equipment Products",
  description: "A retail SKU for audio or video equipment sold in the specialty store (TVs, home-theater systems, speakers, headphones, car audio, projectors, etc.).",
  primaryKeyPropertyApiName: "productId",
  titlePropertyApiName: "productId",
  implementsInterfaces: interfaceMapping,
  properties: {
    productId: str(),
    productName: str(),
    category: str(),
    unitPrice: dbl(),
    stockQuantity: int(),
    isDiscontinued: bool(),
    lastRestockedAt: ts(),
    orderId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSalesTransaction = defineObject({
  apiName: "SalesTransaction",
  displayName: "Sales Transaction",
  pluralDisplayName: "Sales Transactions",
  description: "A logged point-of-sale transaction for AV equipment sold through the specialty storefront.",
  primaryKeyPropertyApiName: "transactionId",
  titlePropertyApiName: "transactionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    transactionId: str(),
    totalAmount: dbl(),
    paymentMethod: str(),
    transactionTimestamp: ts(),
    isReturn: bool(),
    staffMemberId: str(),
    productId: str(),
    scheduleId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWarrantyRegistration = defineObject({
  apiName: "WarrantyRegistration",
  displayName: "Warranty Registration",
  pluralDisplayName: "Warranty Registrations",
  description: "A warranty-concern record or registration filed by a purchaser for AV equipment.",
  primaryKeyPropertyApiName: "registrationId",
  titlePropertyApiName: "registrationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    registrationId: str(),
    purchaserName: str(),
    productId: str(),
    registrationDate: ts(),
    expiryDate: ts(),
    hasConcernFlag: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVendorSupplyOrder = defineObject({
  apiName: "VendorSupplyOrder",
  displayName: "Vendor Supply Order",
  pluralDisplayName: "Vendor Supply Orders",
  description: "A purchase order placed with a registered AV-equipment vendor to replenish store inventory.",
  primaryKeyPropertyApiName: "orderId",
  titlePropertyApiName: "orderId",
  implementsInterfaces: interfaceMapping,
  properties: {
    orderId: str(),
    vendorName: str(),
    orderedQuantity: int(),
    orderDate: ts(),
    expectedDeliveryDate: ts(),
    isFulfilled: bool(),
    scheduleId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFloorStaffSchedule = defineObject({
  apiName: "FloorStaffSchedule",
  displayName: "Floor Staff Schedule",
  pluralDisplayName: "Floor Staff Schedules",
  description: "A scheduling record for floor-staff or delivery personnel assigned to shifts at the AV specialty store.",
  primaryKeyPropertyApiName: "scheduleId",
  titlePropertyApiName: "scheduleId",
  implementsInterfaces: interfaceMapping,
  properties: {
    scheduleId: str(),
    staffName: str(),
    role: str(),
    shiftStart: ts(),
    shiftEnd: ts(),
    isOnDeliveryRoute: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkProductSoldInTransaction = defineLink({
  apiName: "productSoldInTransaction",
  one: {
    object: objAvProduct,
    metadata: {
      apiName: "transactions",
      displayName: "transactions",
      pluralDisplayName: "transactions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSalesTransaction,
    metadata: {
      apiName: "product",
      displayName: "product",
      pluralDisplayName: "product",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "productId",
});

export const linkProductCoveredByWarranty = defineLink({
  apiName: "productCoveredByWarranty",
  one: {
    object: objAvProduct,
    metadata: {
      apiName: "warrantyRegistrations",
      displayName: "warrantyRegistrations",
      pluralDisplayName: "warrantyRegistrations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWarrantyRegistration,
    metadata: {
      apiName: "product",
      displayName: "product",
      pluralDisplayName: "product",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "productId",
});

export const linkVendorFulfillsSupplyOrder = defineLink({
  apiName: "vendorFulfillsSupplyOrder",
  one: {
    object: objVendorSupplyOrder,
    metadata: {
      apiName: "suppliedProducts",
      displayName: "suppliedProducts",
      pluralDisplayName: "suppliedProducts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAvProduct,
    metadata: {
      apiName: "order",
      displayName: "order",
      pluralDisplayName: "order",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "orderId",
});

export const linkStaffProcessesTransaction = defineLink({
  apiName: "staffProcessesTransaction",
  one: {
    object: objFloorStaffSchedule,
    metadata: {
      apiName: "processedTransactions",
      displayName: "processedTransactions",
      pluralDisplayName: "processedTransactions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSalesTransaction,
    metadata: {
      apiName: "staffMember",
      displayName: "staffMember",
      pluralDisplayName: "staffMember",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "scheduleId",
});

export const linkStaffAssignedToDelivery = defineLink({
  apiName: "staffAssignedToDelivery",
  one: {
    object: objFloorStaffSchedule,
    metadata: {
      apiName: "deliveryOrders",
      displayName: "deliveryOrders",
      pluralDisplayName: "deliveryOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVendorSupplyOrder,
    metadata: {
      apiName: "staffMember",
      displayName: "staffMember",
      pluralDisplayName: "staffMember",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "scheduleId",
});

export const actionLogAvSale = defineCreateObjectAction({
  objectType: objSalesTransaction,
  apiName: "log-av-sale",
  displayName: "Log AV Sale",
  description: "Record a new point-of-sale transaction for AV equipment sold at the specialty store.",
  status: "active",
  parameterConfiguration: {
    transactionId: reqStr(),
    totalAmount: reqDbl(),
    paymentMethod: reqStr(),
    transactionTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterWarrantyConcern = defineCreateObjectAction({
  objectType: objWarrantyRegistration,
  apiName: "register-warranty-concern",
  displayName: "Register Warranty Concern",
  description: "File or flag a warranty concern for a purchased AV product.",
  status: "active",
  parameterConfiguration: {
    registrationId: reqStr(),
    purchaserName: reqStr(),
    productId: reqStr(),
    registrationDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPlaceVendorSupplyOrder = defineCreateObjectAction({
  objectType: objVendorSupplyOrder,
  apiName: "place-vendor-supply-order",
  displayName: "Place Vendor Supply Order",
  description: "Create a new purchase order with a registered AV-equipment vendor to replenish inventory.",
  status: "active",
  parameterConfiguration: {
    orderId: reqStr(),
    vendorName: reqStr(),
    orderedQuantity: reqInt(),
    orderDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateInventoryLevel = defineCreateObjectAction({
  objectType: objAvProduct,
  apiName: "update-inventory-level",
  displayName: "Update Inventory Level",
  description: "Adjust the on-hand stock quantity for an AV product after restock or sale.",
  status: "active",
  parameterConfiguration: {
    productId: reqStr(),
    productName: reqStr(),
    category: reqStr(),
    unitPrice: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssignFloorStaffShift = defineCreateObjectAction({
  objectType: objFloorStaffSchedule,
  apiName: "assign-floor-staff-shift",
  displayName: "Assign Floor Staff Shift",
  description: "Schedule a floor-staff or delivery person for a shift at the store.",
  status: "active",
  parameterConfiguration: {
    scheduleId: reqStr(),
    staffName: reqStr(),
    role: reqStr(),
    shiftStart: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
