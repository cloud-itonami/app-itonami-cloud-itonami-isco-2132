import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace issueAdvisoryRecommendation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actorId: {
      displayName: 'ActorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    category: {
      displayName: 'Category';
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
    issuedTimestamp: {
      displayName: 'IssuedTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    recommendationId: {
      displayName: 'RecommendationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    recommendationText: {
      displayName: 'RecommendationText';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    requiresSignOff: {
      displayName: 'RequiresSignOff';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    riskLevel: {
      displayName: 'RiskLevel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    siteId: {
      displayName: 'SiteId';
      multiplicity: false;
      nullable: true;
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
   * Propose a new advisory recommendation for a registered site.
   */
  export interface Params {
    readonly actorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly category: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly issuedTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly recommendationId: ActionParam.PrimitiveType<'string'>;

    readonly recommendationText: ActionParam.PrimitiveType<'string'>;

    readonly requiresSignOff?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly riskLevel: ActionParam.PrimitiveType<'string'>;

    readonly siteId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Propose a new advisory recommendation for a registered site.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: issueAdvisoryRecommendation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<issueAdvisoryRecommendation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Propose a new advisory recommendation for a registered site.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [actorId]
 * @param {ActionParam.PrimitiveType<"string">} category
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [issuedTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} recommendationId
 * @param {ActionParam.PrimitiveType<"string">} recommendationText
 * @param {ActionParam.PrimitiveType<"boolean">} [requiresSignOff]
 * @param {ActionParam.PrimitiveType<"string">} riskLevel
 * @param {ActionParam.PrimitiveType<"string">} [siteId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface issueAdvisoryRecommendation extends ActionDefinition<issueAdvisoryRecommendation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'issueAdvisoryRecommendation';
    description: 'Propose a new advisory recommendation for a registered site.';
    displayName: 'Issue Advisory Recommendation';
    modifiedEntities: {
      AdvisoryRecommendation: {
        created: true;
        modified: false;
      };
    };
    parameters: issueAdvisoryRecommendation.ParamsDefinition;
    rid: 'ri.action.issue-advisory-recommendation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'issue-advisory-recommendation';

    signatures: issueAdvisoryRecommendation.Signatures;
  };
  apiName: 'issueAdvisoryRecommendation';
  type: 'action';
  unsanitizedApiName: 'issue-advisory-recommendation';
  osdkMetadata: typeof $osdkMetadata;
}

export const issueAdvisoryRecommendation: issueAdvisoryRecommendation = {
  apiName: 'issueAdvisoryRecommendation',
  type: 'action',
  unsanitizedApiName: 'issue-advisory-recommendation',
  osdkMetadata: $osdkMetadata,
};
