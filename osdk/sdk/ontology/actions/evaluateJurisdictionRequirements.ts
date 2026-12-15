import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace evaluateJurisdictionRequirements {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assessmentId: {
      displayName: 'AssessmentId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    assessmentTimestamp: {
      displayName: 'AssessmentTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    isCurrent: {
      displayName: 'IsCurrent';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    iso3166Code: {
      displayName: 'Iso3166Code';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    jurisdictionName: {
      displayName: 'JurisdictionName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    regulatoryBody: {
      displayName: 'RegulatoryBody';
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
   * Trigger the Market-Entry Compliance Governor to produce or refresh a jurisdiction assessment for a given Ecuadorian subdivision.
   */
  export interface Params {
    readonly assessmentId: ActionParam.PrimitiveType<'string'>;

    readonly assessmentTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCurrent?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly iso3166Code: ActionParam.PrimitiveType<'string'>;

    readonly jurisdictionName: ActionParam.PrimitiveType<'string'>;

    readonly regulatoryBody: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Trigger the Market-Entry Compliance Governor to produce or refresh a jurisdiction assessment for a given Ecuadorian subdivision.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: evaluateJurisdictionRequirements.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<evaluateJurisdictionRequirements.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Trigger the Market-Entry Compliance Governor to produce or refresh a jurisdiction assessment for a given Ecuadorian subdivision.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} assessmentId
 * @param {ActionParam.PrimitiveType<"timestamp">} [assessmentTimestamp]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isCurrent]
 * @param {ActionParam.PrimitiveType<"string">} iso3166Code
 * @param {ActionParam.PrimitiveType<"string">} jurisdictionName
 * @param {ActionParam.PrimitiveType<"string">} regulatoryBody
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface evaluateJurisdictionRequirements extends ActionDefinition<evaluateJurisdictionRequirements.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'evaluateJurisdictionRequirements';
    description: 'Trigger the Market-Entry Compliance Governor to produce or refresh a jurisdiction assessment for a given Ecuadorian subdivision.';
    displayName: 'Evaluate Jurisdiction Requirements';
    modifiedEntities: {
      JurisdictionAssessment: {
        created: true;
        modified: false;
      };
    };
    parameters: evaluateJurisdictionRequirements.ParamsDefinition;
    rid: 'ri.action.evaluate-jurisdiction-requirements';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'evaluate-jurisdiction-requirements';

    signatures: evaluateJurisdictionRequirements.Signatures;
  };
  apiName: 'evaluateJurisdictionRequirements';
  type: 'action';
  unsanitizedApiName: 'evaluate-jurisdiction-requirements';
  osdkMetadata: typeof $osdkMetadata;
}

export const evaluateJurisdictionRequirements: evaluateJurisdictionRequirements = {
  apiName: 'evaluateJurisdictionRequirements',
  type: 'action',
  unsanitizedApiName: 'evaluate-jurisdiction-requirements',
  osdkMetadata: $osdkMetadata,
};
