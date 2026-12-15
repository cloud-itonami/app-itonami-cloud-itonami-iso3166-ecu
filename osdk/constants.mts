export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-ecu" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.ecumarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Ecu" as const;
export const ONTOLOGY_DISPLAY_NAME = "Ecuador Market-Entry Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for an independent public-sector market-entry compliance service covering Ecuadorian procurement registration, tax authority filings, and jurisdictional governance for ISO 3166 ECU." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/ecu-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "JurisdictionAssessment": "assessmentId",
  "ProcurementRegistration": "registrationId",
  "TaxFilingRecord": "filingId",
  "ComplianceGovernorRule": "ruleId",
  "MarketEntryProposal": "proposalId",
  "RegulatorySpecBasis": "specId"
} as const;
export const ACTION_BINDINGS = {
  "evaluate-jurisdiction-requirements": {
    "objectType": "JurisdictionAssessment",
    "primaryKey": "assessmentId"
  },
  "submit-procurement-registration": {
    "objectType": "ProcurementRegistration",
    "primaryKey": "registrationId"
  },
  "draft-tax-filing": {
    "objectType": "TaxFilingRecord",
    "primaryKey": "filingId"
  },
  "approve-governor-rule": {
    "objectType": "ComplianceGovernorRule",
    "primaryKey": "ruleId"
  },
  "generate-market-entry-proposal": {
    "objectType": "MarketEntryProposal",
    "primaryKey": "proposalId"
  },
  "update-regulatory-spec-basis": {
    "objectType": "RegulatorySpecBasis",
    "primaryKey": "specId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
