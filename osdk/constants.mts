export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-2132" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-213-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.farmforestryfisheriesadvisory" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco2132" as const;
export const ONTOLOGY_DISPLAY_NAME = "Farm Advisory Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for ISCO-08 2132 (Farming, Forestry and Fisheries Advisers) covering site registration, advisory recommendations, risk assessment, and governor-gated action proposals." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/farm-forestry-fisheries-advisory-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "AdvisorySite": "siteId",
  "AdvisoryRecommendation": "recommendationId",
  "RiskAssessment": "assessmentId",
  "AdvisoryActor": "actorId",
  "AdvisoryGovernor": "governorId",
  "AuditLedgerEntry": "ledgerEntryId"
} as const;
export const ACTION_BINDINGS = {
  "register-advisory-site": {
    "objectType": "AdvisorySite",
    "primaryKey": "siteId"
  },
  "issue-advisory-recommendation": {
    "objectType": "AdvisoryRecommendation",
    "primaryKey": "recommendationId"
  },
  "escalate-risk-assessment": {
    "objectType": "RiskAssessment",
    "primaryKey": "assessmentId"
  },
  "approve-governor-decision": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "ledgerEntryId"
  },
  "block-advisory-action": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "ledgerEntryId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
