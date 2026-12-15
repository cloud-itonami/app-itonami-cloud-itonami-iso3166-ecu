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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-ecu under ADR-2608130100 and ADR-0093.",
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

export const objJurisdictionAssessment = defineObject({
  apiName: "JurisdictionAssessment",
  displayName: "Jurisdiction Assessment",
  pluralDisplayName: "Jurisdiction Assessments",
  description: "A structured assessment of a specific Ecuadorian jurisdiction (provincial or national) for market-entry requirements, produced by the Market-Entry Compliance Governor.",
  primaryKeyPropertyApiName: "assessmentId",
  titlePropertyApiName: "assessmentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    assessmentId: str(),
    iso3166Code: str(),
    jurisdictionName: str(),
    regulatoryBody: str(),
    assessmentTimestamp: ts(),
    isCurrent: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcurementRegistration = defineObject({
  apiName: "ProcurementRegistration",
  displayName: "Procurement Registration",
  pluralDisplayName: "Procurement Registrations",
  description: "A registration record for a provider on the Ecuadorian public-procurement portal (SOCE), covering national, foreign, or private-sector-contractor tracks.",
  primaryKeyPropertyApiName: "registrationId",
  titlePropertyApiName: "registrationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    registrationId: str(),
    trackType: str(),
    rucNumber: str(),
    registrationStatus: str(),
    submittedAt: ts(),
    approvedAt: ts(),
    localContentScore: dbl(),
    assessmentId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTaxFilingRecord = defineObject({
  apiName: "TaxFilingRecord",
  displayName: "Tax Filing Record",
  pluralDisplayName: "Tax Filing Records",
  description: "A record of a tax-related filing obligation or submission to the Ecuadorian tax authority (SRI), including RUC registration and periodic declarations.",
  primaryKeyPropertyApiName: "filingId",
  titlePropertyApiName: "filingId",
  implementsInterfaces: interfaceMapping,
  properties: {
    filingId: str(),
    filingType: str(),
    filingStatus: str(),
    amountDue: dbl(),
    dueDate: ts(),
    filedAt: ts(),
    registrationId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceGovernorRule = defineObject({
  apiName: "ComplianceGovernorRule",
  displayName: "Compliance Governor Rule",
  pluralDisplayName: "Compliance Governor Rules",
  description: "A rule evaluated by the Market-Entry Compliance Governor to validate or reject a Market-Entry-LLM proposal against Ecuadorian regulatory requirements.",
  primaryKeyPropertyApiName: "ruleId",
  titlePropertyApiName: "ruleId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ruleId: str(),
    ruleCategory: str(),
    isHardViolation: bool(),
    severity: int(),
    sourceAuthority: str(),
    lastModified: ts(),
    specId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMarketEntryProposal = defineObject({
  apiName: "MarketEntryProposal",
  displayName: "Market-Entry Proposal",
  pluralDisplayName: "Market-Entry Proposals",
  description: "A proposal generated by the Market-Entry-LLM compliance advisor for a specific market-entry action, subject to governor evaluation.",
  primaryKeyPropertyApiName: "proposalId",
  titlePropertyApiName: "proposalId",
  implementsInterfaces: interfaceMapping,
  properties: {
    proposalId: str(),
    operatorBlueprintId: str(),
    confidenceScore: dbl(),
    governorVerdict: str(),
    proposedAction: str(),
    generatedAt: ts(),
    ruleId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegulatorySpecBasis = defineObject({
  apiName: "RegulatorySpecBasis",
  displayName: "Regulatory Spec Basis",
  pluralDisplayName: "Regulatory Spec Basises",
  description: "An entry in the official spec-basis catalog encoding Ecuadorian regulatory requirements from authorities such as SCVS, SRI, and SERCOP.",
  primaryKeyPropertyApiName: "specId",
  titlePropertyApiName: "specId",
  implementsInterfaces: interfaceMapping,
  properties: {
    specId: str(),
    authorityCode: str(),
    regulationName: str(),
    requirementText: str(),
    effectiveDate: ts(),
    isMandatory: bool(),
    proposalId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkJurisdictionAssessesRegistration = defineLink({
  apiName: "jurisdictionAssessesRegistration",
  one: {
    object: objJurisdictionAssessment,
    metadata: {
      apiName: "registrationRecords",
      displayName: "registrationRecords",
      pluralDisplayName: "registrationRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcurementRegistration,
    metadata: {
      apiName: "assessments",
      displayName: "assessments",
      pluralDisplayName: "assessments",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "assessmentId",
});

export const linkRegistrationRequiresTaxFiling = defineLink({
  apiName: "registrationRequiresTaxFiling",
  one: {
    object: objProcurementRegistration,
    metadata: {
      apiName: "filingRecords",
      displayName: "filingRecords",
      pluralDisplayName: "filingRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTaxFilingRecord,
    metadata: {
      apiName: "registration",
      displayName: "registration",
      pluralDisplayName: "registration",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "registrationId",
});

export const linkGovernorRuleEvaluatesProposal = defineLink({
  apiName: "governorRuleEvaluatesProposal",
  one: {
    object: objComplianceGovernorRule,
    metadata: {
      apiName: "evaluatedProposals",
      displayName: "evaluatedProposals",
      pluralDisplayName: "evaluatedProposals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMarketEntryProposal,
    metadata: {
      apiName: "governingRules",
      displayName: "governingRules",
      pluralDisplayName: "governingRules",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "ruleId",
});

export const linkProposalReferencesSpecBasis = defineLink({
  apiName: "proposalReferencesSpecBasis",
  one: {
    object: objMarketEntryProposal,
    metadata: {
      apiName: "specBasisEntries",
      displayName: "specBasisEntries",
      pluralDisplayName: "specBasisEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegulatorySpecBasis,
    metadata: {
      apiName: "referencingProposals",
      displayName: "referencingProposals",
      pluralDisplayName: "referencingProposals",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "proposalId",
});

export const linkSpecBasisGroundsGovernorRule = defineLink({
  apiName: "specBasisGroundsGovernorRule",
  one: {
    object: objRegulatorySpecBasis,
    metadata: {
      apiName: "derivedRules",
      displayName: "derivedRules",
      pluralDisplayName: "derivedRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceGovernorRule,
    metadata: {
      apiName: "groundingSpecs",
      displayName: "groundingSpecs",
      pluralDisplayName: "groundingSpecs",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "specId",
});

export const actionEvaluateJurisdictionRequirements = defineCreateObjectAction({
  objectType: objJurisdictionAssessment,
  apiName: "evaluate-jurisdiction-requirements",
  displayName: "Evaluate Jurisdiction Requirements",
  description: "Trigger the Market-Entry Compliance Governor to produce or refresh a jurisdiction assessment for a given Ecuadorian subdivision.",
  status: "active",
  parameterConfiguration: {
    assessmentId: reqStr(),
    iso3166Code: reqStr(),
    jurisdictionName: reqStr(),
    regulatoryBody: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitProcurementRegistration = defineCreateObjectAction({
  objectType: objProcurementRegistration,
  apiName: "submit-procurement-registration",
  displayName: "Submit Procurement Registration",
  description: "Submit a provider registration to the SOCE e-procurement portal for the appropriate track (national, foreign, or private-sector-contractor).",
  status: "active",
  parameterConfiguration: {
    registrationId: reqStr(),
    trackType: reqStr(),
    rucNumber: reqStr(),
    registrationStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDraftTaxFiling = defineCreateObjectAction({
  objectType: objTaxFilingRecord,
  apiName: "draft-tax-filing",
  displayName: "Draft Tax Filing",
  description: "Create a draft tax filing record for SRI submission, never auto-committing regardless of confidence.",
  status: "active",
  parameterConfiguration: {
    filingId: reqStr(),
    filingType: reqStr(),
    filingStatus: reqStr(),
    amountDue: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveGovernorRule = defineCreateObjectAction({
  objectType: objComplianceGovernorRule,
  apiName: "approve-governor-rule",
  displayName: "Approve Governor Rule",
  description: "Approve or activate a compliance governor rule after human review of its spec-basis grounding.",
  status: "active",
  parameterConfiguration: {
    ruleId: reqStr(),
    ruleCategory: reqStr(),
    isHardViolation: reqBool(),
    severity: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGenerateMarketEntryProposal = defineCreateObjectAction({
  objectType: objMarketEntryProposal,
  apiName: "generate-market-entry-proposal",
  displayName: "Generate Market-Entry Proposal",
  description: "Invoke the Market-Entry-LLM to produce a new compliance proposal for a specific market-entry action.",
  status: "active",
  parameterConfiguration: {
    proposalId: reqStr(),
    operatorBlueprintId: reqStr(),
    confidenceScore: reqDbl(),
    governorVerdict: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateRegulatorySpecBasis = defineCreateObjectAction({
  objectType: objRegulatorySpecBasis,
  apiName: "update-regulatory-spec-basis",
  displayName: "Update Regulatory Spec Basis",
  description: "Add or revise an entry in the official spec-basis catalog reflecting new or amended Ecuadorian regulations.",
  status: "active",
  parameterConfiguration: {
    specId: reqStr(),
    authorityCode: reqStr(),
    regulationName: reqStr(),
    requirementText: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
