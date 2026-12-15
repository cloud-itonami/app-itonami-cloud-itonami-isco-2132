import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerAdvisorySite {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    geoLatitude: {
      displayName: 'GeoLatitude';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    geoLongitude: {
      displayName: 'GeoLongitude';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    registrationTimestamp: {
      displayName: 'RegistrationTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    siteId: {
      displayName: 'SiteId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    siteName: {
      displayName: 'SiteName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    siteType: {
      displayName: 'SiteType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    soilHealthScore: {
      displayName: 'SoilHealthScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
   * Register a new farm, forest, or fisheries site for advisory coverage.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly geoLatitude: ActionParam.PrimitiveType<'double'>;

    readonly geoLongitude?: ActionParam.PrimitiveType<'double'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly registrationTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly siteId: ActionParam.PrimitiveType<'string'>;

    readonly siteName: ActionParam.PrimitiveType<'string'>;

    readonly siteType: ActionParam.PrimitiveType<'string'>;

    readonly soilHealthScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Register a new farm, forest, or fisheries site for advisory coverage.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerAdvisorySite.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerAdvisorySite.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Register a new farm, forest, or fisheries site for advisory coverage.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"double">} geoLatitude
 * @param {ActionParam.PrimitiveType<"double">} [geoLongitude]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [registrationTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} siteId
 * @param {ActionParam.PrimitiveType<"string">} siteName
 * @param {ActionParam.PrimitiveType<"string">} siteType
 * @param {ActionParam.PrimitiveType<"double">} [soilHealthScore]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerAdvisorySite extends ActionDefinition<registerAdvisorySite.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerAdvisorySite';
    description: 'Register a new farm, forest, or fisheries site for advisory coverage.';
    displayName: 'Register Advisory Site';
    modifiedEntities: {
      AdvisorySite: {
        created: true;
        modified: false;
      };
    };
    parameters: registerAdvisorySite.ParamsDefinition;
    rid: 'ri.action.register-advisory-site';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-advisory-site';

    signatures: registerAdvisorySite.Signatures;
  };
  apiName: 'registerAdvisorySite';
  type: 'action';
  unsanitizedApiName: 'register-advisory-site';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerAdvisorySite: registerAdvisorySite = {
  apiName: 'registerAdvisorySite',
  type: 'action',
  unsanitizedApiName: 'register-advisory-site',
  osdkMetadata: $osdkMetadata,
};
