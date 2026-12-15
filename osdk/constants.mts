export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-isr" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.iso3166isrmarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Isr" as const;
export const ONTOLOGY_DISPLAY_NAME = "Israel Market-Entry & Procurement Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for Israel's public-sector market-entry compliance, procurement governance, and national cultural catalog under ISO 3166 ISR taxonomy." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/iso3166-isr-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ComplianceEntity": "entityId",
  "MarketEntryPhase": "phaseId",
  "ProcurementRegistry": "registryId",
  "CultureCatalogEntry": "catalogEntryId",
  "GovernanceDirective": "directiveId",
  "AuditLedgerRecord": "ledgerRecordId"
} as const;
export const ACTION_BINDINGS = {
  "register-compliance-entity": {
    "objectType": "ComplianceEntity",
    "primaryKey": "entityId"
  },
  "advance-market-entry-phase": {
    "objectType": "MarketEntryPhase",
    "primaryKey": "phaseId"
  },
  "issue-governance-directive": {
    "objectType": "GovernanceDirective",
    "primaryKey": "directiveId"
  },
  "add-culture-catalog-entry": {
    "objectType": "CultureCatalogEntry",
    "primaryKey": "catalogEntryId"
  },
  "record-audit-ledger-entry": {
    "objectType": "AuditLedgerRecord",
    "primaryKey": "ledgerRecordId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
