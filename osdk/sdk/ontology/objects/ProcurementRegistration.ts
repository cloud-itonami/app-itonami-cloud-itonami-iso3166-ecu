import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { JurisdictionAssessment } from './JurisdictionAssessment.js';
import type { TaxFilingRecord } from './TaxFilingRecord.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace ProcurementRegistration {
  export type PropertyKeys =
    | 'approvedAt'
    | 'assessmentId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'localContentScore'
    | 'registrationId'
    | 'registrationStatus'
    | 'rucNumber'
    | 'submittedAt'
    | 'trackType'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly assessments: $SingleLinkAccessor<JurisdictionAssessment>;
    readonly filingRecords: TaxFilingRecord.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ApprovedAt'
     */
    readonly approvedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'AssessmentId'
     */
    readonly assessmentId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LocalContentScore'
     */
    readonly localContentScore: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RegistrationId'
     */
    readonly registrationId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'RegistrationStatus'
     */
    readonly registrationStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RucNumber'
     */
    readonly rucNumber: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SubmittedAt'
     */
    readonly submittedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TrackType'
     */
    readonly trackType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ProcurementRegistration, ProcurementRegistration.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ProcurementRegistration.Props = keyof ProcurementRegistration.Props,
  > = $Osdk.Instance<ProcurementRegistration, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ProcurementRegistration.Props = keyof ProcurementRegistration.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ProcurementRegistration extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ProcurementRegistration';
  primaryKeyApiName: 'registrationId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ProcurementRegistration.ObjectSet;
    props: ProcurementRegistration.Props;
    linksType: ProcurementRegistration.Links;
    strictProps: ProcurementRegistration.StrictProps;
    requiredProps: 'registrationId';
    apiName: 'ProcurementRegistration';
    description: 'A registration record for a provider on the Ecuadorian public-procurement portal (SOCE), covering national, foreign, or private-sector-contractor tracks.';
    displayName: 'Procurement Registration';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      assessments: $ObjectMetadata.Link<JurisdictionAssessment, false>;
      filingRecords: $ObjectMetadata.Link<TaxFilingRecord, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'registrationId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ApprovedAt'
       */
      approvedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AssessmentId'
       */
      assessmentId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LocalContentScore'
       */
      localContentScore: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RegistrationId'
       */
      registrationId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RegistrationStatus'
       */
      registrationStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RucNumber'
       */
      rucNumber: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SubmittedAt'
       */
      submittedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TrackType'
       */
      trackType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.ProcurementRegistration';
    status: 'ACTIVE';
    titleProperty: 'registrationId';
    type: 'object';
    visibility: undefined;
  };
}

export const ProcurementRegistration = {
  type: 'object',
  apiName: 'ProcurementRegistration',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'registrationId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ProcurementRegistration',
  },
} satisfies ProcurementRegistration & { internalDoNotUseMetadata: { rid: string } } as ProcurementRegistration;
