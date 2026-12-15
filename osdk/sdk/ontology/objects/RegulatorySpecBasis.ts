import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { MarketEntryProposal } from './MarketEntryProposal.js';
import type { ComplianceGovernorRule } from './ComplianceGovernorRule.js';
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

export namespace RegulatorySpecBasis {
  export type PropertyKeys =
    | 'authorityCode'
    | 'createdAt'
    | 'effectiveDate'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isMandatory'
    | 'proposalId'
    | 'regulationName'
    | 'requirementText'
    | 'specId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly derivedRules: ComplianceGovernorRule.ObjectSet;
    readonly referencingProposals: $SingleLinkAccessor<MarketEntryProposal>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AuthorityCode'
     */
    readonly authorityCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EffectiveDate'
     */
    readonly effectiveDate: $PropType['timestamp'] | undefined;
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
     *   display name: 'IsMandatory'
     */
    readonly isMandatory: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProposalId'
     */
    readonly proposalId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RegulationName'
     */
    readonly regulationName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RequirementText'
     */
    readonly requirementText: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SpecId'
     */
    readonly specId: $PropType['string'];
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

  export interface ObjectSet extends $ObjectSet<RegulatorySpecBasis, RegulatorySpecBasis.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RegulatorySpecBasis.Props = keyof RegulatorySpecBasis.Props,
  > = $Osdk.Instance<RegulatorySpecBasis, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RegulatorySpecBasis.Props = keyof RegulatorySpecBasis.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface RegulatorySpecBasis extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'RegulatorySpecBasis';
  primaryKeyApiName: 'specId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: RegulatorySpecBasis.ObjectSet;
    props: RegulatorySpecBasis.Props;
    linksType: RegulatorySpecBasis.Links;
    strictProps: RegulatorySpecBasis.StrictProps;
    requiredProps: 'specId';
    apiName: 'RegulatorySpecBasis';
    description: 'An entry in the official spec-basis catalog encoding Ecuadorian regulatory requirements from authorities such as SCVS, SRI, and SERCOP.';
    displayName: 'Regulatory Spec Basis';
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
      derivedRules: $ObjectMetadata.Link<ComplianceGovernorRule, true>;
      referencingProposals: $ObjectMetadata.Link<MarketEntryProposal, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'specId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AuthorityCode'
       */
      authorityCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EffectiveDate'
       */
      effectiveDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'IsMandatory'
       */
      isMandatory: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProposalId'
       */
      proposalId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RegulationName'
       */
      regulationName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RequirementText'
       */
      requirementText: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SpecId'
       */
      specId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
    rid: 'ri.RegulatorySpecBasis';
    status: 'ACTIVE';
    titleProperty: 'specId';
    type: 'object';
    visibility: undefined;
  };
}

export const RegulatorySpecBasis = {
  type: 'object',
  apiName: 'RegulatorySpecBasis',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'specId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.RegulatorySpecBasis',
  },
} satisfies RegulatorySpecBasis & { internalDoNotUseMetadata: { rid: string } } as RegulatorySpecBasis;
