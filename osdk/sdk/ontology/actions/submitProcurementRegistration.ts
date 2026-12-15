import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitProcurementRegistration {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    approvedAt: {
      displayName: 'ApprovedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    assessmentId: {
      displayName: 'AssessmentId';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    localContentScore: {
      displayName: 'LocalContentScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    registrationId: {
      displayName: 'RegistrationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    registrationStatus: {
      displayName: 'RegistrationStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    rucNumber: {
      displayName: 'RucNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    submittedAt: {
      displayName: 'SubmittedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    trackType: {
      displayName: 'TrackType';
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
   * Submit a provider registration to the SOCE e-procurement portal for the appropriate track (national, foreign, or private-sector-contractor).
   */
  export interface Params {
    readonly approvedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly assessmentId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly localContentScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly registrationId: ActionParam.PrimitiveType<'string'>;

    readonly registrationStatus: ActionParam.PrimitiveType<'string'>;

    readonly rucNumber: ActionParam.PrimitiveType<'string'>;

    readonly submittedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly trackType: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Submit a provider registration to the SOCE e-procurement portal for the appropriate track (national, foreign, or private-sector-contractor).
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitProcurementRegistration.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitProcurementRegistration.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Submit a provider registration to the SOCE e-procurement portal for the appropriate track (national, foreign, or private-sector-contractor).
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [approvedAt]
 * @param {ActionParam.PrimitiveType<"string">} [assessmentId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} [localContentScore]
 * @param {ActionParam.PrimitiveType<"string">} registrationId
 * @param {ActionParam.PrimitiveType<"string">} registrationStatus
 * @param {ActionParam.PrimitiveType<"string">} rucNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} [submittedAt]
 * @param {ActionParam.PrimitiveType<"string">} trackType
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitProcurementRegistration extends ActionDefinition<submitProcurementRegistration.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitProcurementRegistration';
    description: 'Submit a provider registration to the SOCE e-procurement portal for the appropriate track (national, foreign, or private-sector-contractor).';
    displayName: 'Submit Procurement Registration';
    modifiedEntities: {
      ProcurementRegistration: {
        created: true;
        modified: false;
      };
    };
    parameters: submitProcurementRegistration.ParamsDefinition;
    rid: 'ri.action.submit-procurement-registration';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-procurement-registration';

    signatures: submitProcurementRegistration.Signatures;
  };
  apiName: 'submitProcurementRegistration';
  type: 'action';
  unsanitizedApiName: 'submit-procurement-registration';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitProcurementRegistration: submitProcurementRegistration = {
  apiName: 'submitProcurementRegistration',
  type: 'action',
  unsanitizedApiName: 'submit-procurement-registration',
  osdkMetadata: $osdkMetadata,
};
