import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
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

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objAdvisorySite = defineObject({
  apiName: "AdvisorySite",
  displayName: "Advisory Site",
  pluralDisplayName: "Advisory Sites",
  description: "A registered farm, forest, or fisheries site under advisory coverage.",
  primaryKeyPropertyApiName: "siteId",
  titlePropertyApiName: "siteId",
  implementsInterfaces: interfaceMapping,
  properties: {
    siteId: str(),
    siteName: str(),
    siteType: str(),
    geoLatitude: dbl(),
    geoLongitude: dbl(),
    soilHealthScore: dbl(),
    registrationTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAdvisoryRecommendation = defineObject({
  apiName: "AdvisoryRecommendation",
  displayName: "Advisory Recommendation",
  pluralDisplayName: "Advisory Recommendations",
  description: "A proposed recommendation issued by an adviser for a registered site.",
  primaryKeyPropertyApiName: "recommendationId",
  titlePropertyApiName: "recommendationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    recommendationId: str(),
    recommendationText: str(),
    category: str(),
    riskLevel: str(),
    issuedTimestamp: ts(),
    requiresSignOff: bool(),
    siteId: str(),
    actorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRiskAssessment = defineObject({
  apiName: "RiskAssessment",
  displayName: "Risk Assessment",
  pluralDisplayName: "Risk Assessments",
  description: "An assessment of pest, disease, environmental, or operational risk at a site.",
  primaryKeyPropertyApiName: "assessmentId",
  titlePropertyApiName: "assessmentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    assessmentId: str(),
    riskType: str(),
    severityScore: int(),
    likelihoodScore: int(),
    assessmentTimestamp: ts(),
    isEscalated: bool(),
    siteId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAdvisoryActor = defineObject({
  apiName: "AdvisoryActor",
  displayName: "Advisory Actor",
  pluralDisplayName: "Advisory Actors",
  description: "A human or automated actor that proposes advisory actions under governor gating.",
  primaryKeyPropertyApiName: "actorId",
  titlePropertyApiName: "actorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    actorId: str(),
    actorName: str(),
    actorType: str(),
    governorId: str(),
    lastActiveTimestamp: ts(),
    isGovernorCompliant: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAdvisoryGovernor = defineObject({
  apiName: "AdvisoryGovernor",
  displayName: "Advisory Governor",
  pluralDisplayName: "Advisory Governors",
  description: "An independent governance gate that reviews and approves or blocks advisory actions.",
  primaryKeyPropertyApiName: "governorId",
  titlePropertyApiName: "governorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    governorId: str(),
    governorName: str(),
    policyVersion: str(),
    maxAutoApproveRisk: str(),
    lastPolicyUpdate: ts(),
    isEnforcementActive: bool(),
    actorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable record of an advisory action, decision, or governance event.",
  primaryKeyPropertyApiName: "ledgerEntryId",
  titlePropertyApiName: "ledgerEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ledgerEntryId: str(),
    eventType: str(),
    eventTimestamp: ts(),
    actorRef: str(),
    governorDecision: str(),
    isImmutable: bool(),
    recommendationId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSiteHasRecommendation = defineLink({
  apiName: "siteHasRecommendation",
  one: {
    object: objAdvisorySite,
    metadata: {
      apiName: "recommendations",
      displayName: "recommendations",
      pluralDisplayName: "recommendations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAdvisoryRecommendation,
    metadata: {
      apiName: "site",
      displayName: "site",
      pluralDisplayName: "site",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "siteId",
});

export const linkSiteHasRiskAssessment = defineLink({
  apiName: "siteHasRiskAssessment",
  one: {
    object: objAdvisorySite,
    metadata: {
      apiName: "riskAssessments",
      displayName: "riskAssessments",
      pluralDisplayName: "riskAssessments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRiskAssessment,
    metadata: {
      apiName: "site",
      displayName: "site",
      pluralDisplayName: "site",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "siteId",
});

export const linkActorProposesRecommendation = defineLink({
  apiName: "actorProposesRecommendation",
  one: {
    object: objAdvisoryActor,
    metadata: {
      apiName: "proposedRecommendations",
      displayName: "proposedRecommendations",
      pluralDisplayName: "proposedRecommendations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAdvisoryRecommendation,
    metadata: {
      apiName: "proposingActor",
      displayName: "proposingActor",
      pluralDisplayName: "proposingActor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "actorId",
});

export const linkActorGovernedBy = defineLink({
  apiName: "actorGovernedBy",
  one: {
    object: objAdvisoryActor,
    metadata: {
      apiName: "governedActors",
      displayName: "governedActors",
      pluralDisplayName: "governedActors",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAdvisoryGovernor,
    metadata: {
      apiName: "governingActor",
      displayName: "governingActor",
      pluralDisplayName: "governingActor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "actorId",
});

export const linkRecommendationLedgerEntry = defineLink({
  apiName: "recommendationLedgerEntry",
  one: {
    object: objAdvisoryRecommendation,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "recommendation",
      displayName: "recommendation",
      pluralDisplayName: "recommendation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "recommendationId",
});

export const actionRegisterAdvisorySite = defineCreateObjectAction({
  objectType: objAdvisorySite,
  apiName: "register-advisory-site",
  displayName: "Register Advisory Site",
  description: "Register a new farm, forest, or fisheries site for advisory coverage.",
  status: "active",
  parameterConfiguration: {
    siteId: reqStr(),
    siteName: reqStr(),
    siteType: reqStr(),
    geoLatitude: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueAdvisoryRecommendation = defineCreateObjectAction({
  objectType: objAdvisoryRecommendation,
  apiName: "issue-advisory-recommendation",
  displayName: "Issue Advisory Recommendation",
  description: "Propose a new advisory recommendation for a registered site.",
  status: "active",
  parameterConfiguration: {
    recommendationId: reqStr(),
    recommendationText: reqStr(),
    category: reqStr(),
    riskLevel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEscalateRiskAssessment = defineCreateObjectAction({
  objectType: objRiskAssessment,
  apiName: "escalate-risk-assessment",
  displayName: "Escalate Risk Assessment",
  description: "Flag a risk assessment for governor review and potential human sign-off.",
  status: "active",
  parameterConfiguration: {
    assessmentId: reqStr(),
    riskType: reqStr(),
    severityScore: reqInt(),
    likelihoodScore: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveGovernorDecision = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "approve-governor-decision",
  displayName: "Approve Governor Decision",
  description: "Record a governor approval decision on a pending advisory action.",
  status: "active",
  parameterConfiguration: {
    ledgerEntryId: reqStr(),
    eventType: reqStr(),
    eventTimestamp: reqTs(),
    actorRef: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionBlockAdvisoryAction = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "block-advisory-action",
  displayName: "Block Advisory Action",
  description: "Record a governor block decision preventing an advisory action from proceeding.",
  status: "active",
  parameterConfiguration: {
    ledgerEntryId: reqStr(),
    eventType: reqStr(),
    eventTimestamp: reqTs(),
    actorRef: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
