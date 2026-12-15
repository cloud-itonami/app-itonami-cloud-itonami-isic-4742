export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-4742" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-474-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.avretailops" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic4742" as const;
export const ONTOLOGY_DISPLAY_NAME = "Audio-Video Retail Operations Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 4742 — retail sale of audio and video equipment in specialized stores — covering product inventory, sales transactions, warranty registration, vendor supply coordination, and f" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/av-retail-ops-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "AvProduct": "productId",
  "SalesTransaction": "transactionId",
  "WarrantyRegistration": "registrationId",
  "VendorSupplyOrder": "orderId",
  "FloorStaffSchedule": "scheduleId"
} as const;
export const ACTION_BINDINGS = {
  "log-av-sale": {
    "objectType": "SalesTransaction",
    "primaryKey": "transactionId"
  },
  "register-warranty-concern": {
    "objectType": "WarrantyRegistration",
    "primaryKey": "registrationId"
  },
  "place-vendor-supply-order": {
    "objectType": "VendorSupplyOrder",
    "primaryKey": "orderId"
  },
  "update-inventory-level": {
    "objectType": "AvProduct",
    "primaryKey": "productId"
  },
  "assign-floor-staff-shift": {
    "objectType": "FloorStaffSchedule",
    "primaryKey": "scheduleId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
