import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateRegulatorySpecBasis {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    authorityCode: {
      displayName: 'AuthorityCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    effectiveDate: {
      displayName: 'EffectiveDate';
      multiplicity: false;
      nullable: true;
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
    isMandatory: {
      displayName: 'IsMandatory';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    proposalId: {
      displayName: 'ProposalId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    regulationName: {
      displayName: 'RegulationName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    requirementText: {
      displayName: 'RequirementText';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    specId: {
      displayName: 'SpecId';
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
   * Add or revise an entry in the official spec-basis catalog reflecting new or amended Ecuadorian regulations.
   */
  export interface Params {
    readonly authorityCode: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly effectiveDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isMandatory?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly proposalId?: ActionParam.PrimitiveType<'string'> | null;

    readonly regulationName: ActionParam.PrimitiveType<'string'>;

    readonly requirementText: ActionParam.PrimitiveType<'string'>;

    readonly specId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Add or revise an entry in the official spec-basis catalog reflecting new or amended Ecuadorian regulations.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateRegulatorySpecBasis.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateRegulatorySpecBasis.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Add or revise an entry in the official spec-basis catalog reflecting new or amended Ecuadorian regulations.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} authorityCode
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [effectiveDate]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isMandatory]
 * @param {ActionParam.PrimitiveType<"string">} [proposalId]
 * @param {ActionParam.PrimitiveType<"string">} regulationName
 * @param {ActionParam.PrimitiveType<"string">} requirementText
 * @param {ActionParam.PrimitiveType<"string">} specId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface updateRegulatorySpecBasis extends ActionDefinition<updateRegulatorySpecBasis.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateRegulatorySpecBasis';
    description: 'Add or revise an entry in the official spec-basis catalog reflecting new or amended Ecuadorian regulations.';
    displayName: 'Update Regulatory Spec Basis';
    modifiedEntities: {
      RegulatorySpecBasis: {
        created: true;
        modified: false;
      };
    };
    parameters: updateRegulatorySpecBasis.ParamsDefinition;
    rid: 'ri.action.update-regulatory-spec-basis';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-regulatory-spec-basis';

    signatures: updateRegulatorySpecBasis.Signatures;
  };
  apiName: 'updateRegulatorySpecBasis';
  type: 'action';
  unsanitizedApiName: 'update-regulatory-spec-basis';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateRegulatorySpecBasis: updateRegulatorySpecBasis = {
  apiName: 'updateRegulatorySpecBasis',
  type: 'action',
  unsanitizedApiName: 'update-regulatory-spec-basis',
  osdkMetadata: $osdkMetadata,
};
