import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { AdvisorySite } from './AdvisorySite.js';
import type { AdvisoryActor } from './AdvisoryActor.js';
import type { AuditLedgerEntry } from './AuditLedgerEntry.js';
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

export namespace AdvisoryRecommendation {
  export type PropertyKeys =
    | 'actorId'
    | 'category'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'issuedTimestamp'
    | 'recommendationId'
    | 'recommendationText'
    | 'requiresSignOff'
    | 'riskLevel'
    | 'siteId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly ledgerEntries: AuditLedgerEntry.ObjectSet;
    readonly proposingActor: $SingleLinkAccessor<AdvisoryActor>;
    readonly site: $SingleLinkAccessor<AdvisorySite>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ActorId'
     */
    readonly actorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Category'
     */
    readonly category: $PropType['string'] | undefined;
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
     *   display name: 'IssuedTimestamp'
     */
    readonly issuedTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RecommendationId'
     */
    readonly recommendationId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'RecommendationText'
     */
    readonly recommendationText: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RequiresSignOff'
     */
    readonly requiresSignOff: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RiskLevel'
     */
    readonly riskLevel: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SiteId'
     */
    readonly siteId: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<AdvisoryRecommendation, AdvisoryRecommendation.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AdvisoryRecommendation.Props = keyof AdvisoryRecommendation.Props,
  > = $Osdk.Instance<AdvisoryRecommendation, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AdvisoryRecommendation.Props = keyof AdvisoryRecommendation.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface AdvisoryRecommendation extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'AdvisoryRecommendation';
  primaryKeyApiName: 'recommendationId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: AdvisoryRecommendation.ObjectSet;
    props: AdvisoryRecommendation.Props;
    linksType: AdvisoryRecommendation.Links;
    strictProps: AdvisoryRecommendation.StrictProps;
    requiredProps: 'recommendationId';
    apiName: 'AdvisoryRecommendation';
    description: 'A proposed recommendation issued by an adviser for a registered site.';
    displayName: 'Advisory Recommendation';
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
      ledgerEntries: $ObjectMetadata.Link<AuditLedgerEntry, true>;
      proposingActor: $ObjectMetadata.Link<AdvisoryActor, false>;
      site: $ObjectMetadata.Link<AdvisorySite, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'recommendationId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ActorId'
       */
      actorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Category'
       */
      category: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'IssuedTimestamp'
       */
      issuedTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RecommendationId'
       */
      recommendationId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RecommendationText'
       */
      recommendationText: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RequiresSignOff'
       */
      requiresSignOff: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RiskLevel'
       */
      riskLevel: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SiteId'
       */
      siteId: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.AdvisoryRecommendation';
    status: 'ACTIVE';
    titleProperty: 'recommendationId';
    type: 'object';
    visibility: undefined;
  };
}

export const AdvisoryRecommendation = {
  type: 'object',
  apiName: 'AdvisoryRecommendation',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'recommendationId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.AdvisoryRecommendation',
  },
} satisfies AdvisoryRecommendation & { internalDoNotUseMetadata: { rid: string } } as AdvisoryRecommendation;
