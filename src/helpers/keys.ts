import type {
  ActiveDomainVerification,
  AggregationResult,
  AggregationRow,
  AggregationsContext,
  AggregationsContextCreate,
  AggregationsContextPayload,
  AiInferenceUsageBucket,
  AiInferenceUsageGroup,
  AiInferenceUsageSeries,
  AiInferenceUsageSummary,
  AllowedNumberOfNameserverBase,
  AttributeCondition,
  AuditCoverage,
  AuditFilters,
  AuditFinding,
  AuditFindingsContext,
  AuditFindingsContextPayload,
  AuditFix,
  AuditRule,
  AuditSourceStatus,
  AuditTotals,
  Auth,
  BillingMetadata,
  BillingTransaction,
  Body_upload_whitelabel_asset_v1_whitelabel_branding_assets_post,
  Brand,
  BrandingAsset,
  BrandingDesignActions,
  BrandingDesignContext,
  BrandingDesignContextPayload,
  BrandingDesignDiff,
  BrandingDesignPreview,
  BrandingDesignSource,
  BrandingDesignSwatches,
  BrandingDesignVariant,
  BrandingDesignWrite,
  BrandingDocument,
  BulkObjectCustomFieldChanges,
  BulkObjectCustomFieldChangesResponse,
  BulkObjectTagChanges,
  CallOperationResultContext,
  CentralNicCredentialCreate,
  CentralNicCredentialUpdate,
  CentralNicCredentials,
  ClaimsNotice,
  ClaimsNoticesRequest,
  ClaimsNotices,
  ClearVanityNameserverSetDefaultRes,
  CommandError,
  Communication,
  ContactAddressScoring,
  ContactAttestReq,
  ContactAttestRes,
  ContactAttestVerificationReq,
  ContactAttributeDefinition,
  ContactAttributeLinkDetail,
  ContactAttributeLink,
  ContactAttributeSetCreate,
  ContactAttributeSet,
  ContactAttributeSetUpdate,
  ContactConfigBase,
  ContactCreate,
  ContactCreateBulkCommand,
  ContactCreateBulkInstance,
  ContactCreateBulkPayload,
  ContactCreateBulkTemplate,
  ContactCreateCommand,
  ContactCreatePayloadData,
  ContactCreateWorkerPayload,
  ContactCreateWorkerResult,
  ContactHandle,
  Contact,
  ContactStatusTag,
  ContactVerificationApi,
  ContactVerificationCase,
  ContactVerificationEidInformation,
  ContactVerificationEmail,
  ContactVerification,
  ContactVerificationStatus,
  ContactsBase,
  ContactsContext,
  ContactsContextCreate,
  Content,
  ContextList,
  ContextMeta,
  Conversation,
  ConversationCreateRequest,
  ConversationList,
  ConversationPatchRequest,
  CreateJobBatch,
  CreateReportReq,
  CustomFieldChanges,
  CustomFieldCreate,
  CustomFieldInitialValue,
  CustomFieldRef,
  CustomField,
  CustomFieldUpdate,
  CustomFieldValueSet,
  CustomRoleCreate,
  CustomRoleUpdate,
  DnsChange,
  DnsChanges,
  DnsConfigurationBase,
  DnsInactiveZones,
  DnsRecordCreate,
  DnsRecordDTO,
  DnsRecordPatchOp,
  DnsRecord,
  DnsRrsetCreate,
  DnsRrsetDTO,
  DnsRrsetPatch,
  DnsRrsetPatchOp,
  DnsRrset,
  DnsRrsetWithOneRecordPatch,
  DnsStatisticsBucket,
  DnsStatistics,
  DnsStatisticsTotals,
  DnsTopZones,
  DnsZoneActivity,
  DnsZoneCreate,
  DnsZoneCreateBulkCommand,
  DnsZoneCreateBulkInstance,
  DnsZoneCreateBulkPayload,
  DnsZoneCreateBulkTemplate,
  DnsZoneCreateCommand,
  DnsZoneCreatePayloadData,
  DnsZoneCreateWorkerPayload,
  DnsZoneCreateWorkerResult,
  DnsZoneDTO,
  DnsZoneMover,
  DnsZoneMovers,
  DnsZonePatchRecordsBulkCommand,
  DnsZonePatchRecordsBulkInstance,
  DnsZonePatchRecordsBulkPayload,
  DnsZonePatchRecordsWorkerPayload,
  DnsZonePatchRrsetsBulkCommand,
  DnsZonePatchRrsetsBulkInstance,
  DnsZonePatchRrsetsBulkPayload,
  DnsZonePatchRrsetsWorkerPayload,
  DnsZoneRecordsPatchOps,
  DnsZone,
  DnsZoneRestampVanityNsBulkCommand,
  DnsZoneRestampVanityNsBulkInstance,
  DnsZoneRestampVanityNsBulkPayload,
  DnsZoneRestampVanityNsBulkTemplate,
  DnsZoneRestampVanityNsWorkerPayload,
  DnsZoneRrsetsCreate,
  DnsZoneRrsetsPatchOps,
  DnsZoneSummary,
  DnsZoneUpdateBulkCommand,
  DnsZoneUpdateBulkInstance,
  DnsZoneUpdateBulkPayload,
  DnsZoneUpdateBulkTemplate,
  DnsZoneUpdateCommand,
  DnsZoneUpdatePayloadData,
  DnsZoneUpdateWorkerPayload,
  DnsZoneVanitySetUpdateRes,
  DomainAmsAccount,
  DomainAuthCode,
  DomainAuthinfo2,
  DomainAvailability,
  DomainAvailabilityError,
  DomainAvailabilityMeta,
  DomainAvailabilityRequest,
  DomainBestellsystemCredentialCreate,
  DomainBestellsystemCredentialUpdate,
  DomainBestellsystemCredentials,
  DomainCheck,
  DomainContact,
  DomainCreate,
  DomainCreateBulkCommand,
  DomainCreateBulkInstance,
  DomainCreateBulkPayload,
  DomainCreateBulkTemplate,
  DomainCreateCommand,
  DomainCreatePayloadData,
  DomainCreateWorkerPayload,
  DomainCreateWorkerResult,
  DomainDnssecDataCreate,
  DomainDnssecData,
  DomainForward,
  DomainForwardCreateBulkCommand,
  DomainForwardCreateBulkInstance,
  DomainForwardCreateBulkPayload,
  DomainForwardCreateBulkTemplate,
  DomainForwardCreateRequest,
  DomainForwardDeleteBulkCommand,
  DomainForwardDeleteBulkInstance,
  DomainForwardDeleteBulkPayload,
  DomainForwardDisableBulkCommand,
  DomainForwardDisableBulkInstance,
  DomainForwardDisableBulkPayload,
  DomainForwardEnableBulkCommand,
  DomainForwardEnableBulkInstance,
  DomainForwardEnableBulkPayload,
  DomainForwardMover,
  DomainForwardMovers,
  DomainForwardPatchOp,
  DomainForwardPatchOps,
  DomainForwardProtocolSetRequest,
  DomainForwardProtocolSet,
  DomainForwardSetCreateRequest,
  DomainForwardSetRequest,
  DomainForwardSet,
  DomainForwardStatisticsBreakdownRow,
  DomainForwardStatisticsBucket,
  DomainForwardStatistics,
  DomainForwardStatisticsTotals,
  DomainForwardUpdateBulkCommand,
  DomainForwardUpdateBulkInstance,
  DomainForwardUpdateBulkPayload,
  DomainForwardUpdateBulkTemplate,
  DomainForwardZone,
  DomainForwardsContext,
  DomainForwardsContextCreate,
  DomainHost,
  DomainLifecycleBase,
  DomainMarketplaceListing,
  DomainModificationDetails,
  DomainModificationPart,
  DomainNameParts,
  DomainPeriod,
  DomainPreRegistrationDetail,
  DomainPreRegistrationItemCreate,
  DomainPreRegistrationItemUpdate,
  DomainPreRegistrationRegistration,
  DomainPreRegistrationRegistrationUpdate,
  DomainRecommendationsContext,
  DomainRecommendationsContextCreate,
  DomainRegistrantChangeBulkCommand,
  DomainRegistrantChangeBulkInstance,
  DomainRegistrantChangeBulkPayload,
  DomainRegistrantChangeBulkTemplate,
  DomainRegistrantChangeConfirmation,
  DomainRegistrantChangeRequest,
  DomainRegistrantChange,
  DomainRegistrarCredential,
  DomainRenewRequest,
  DomainRenew,
  DomainRenewalDetails,
  DomainRenewalPrice,
  Domain,
  DomainRestoreRequest,
  DomainRestore,
  DomainSearchMeta,
  DomainSearch,
  DomainSearchSuggestionPriceData,
  DomainSearchSuggestionWithPrice,
  DomainStatisticsBreakdownRow,
  DomainStatisticsBucket,
  DomainStatistics,
  DomainStatisticsTotals,
  DomainStatusResponse,
  DomainStatusesBase,
  DomainSummaryData,
  DomainSummary,
  DomainTransferBulkCommand,
  DomainTransferBulkInstance,
  DomainTransferBulkPayload,
  DomainTransferBulkTemplate,
  DomainTransferCommand,
  DomainTransferIn,
  DomainTransferPayloadData,
  DomainTransferWorkerPayload,
  DomainTransitRequest,
  DomainTransit,
  DomainUpdate,
  DomainUpdateBulkCommand,
  DomainUpdateBulkInstance,
  DomainUpdateBulkPayload,
  DomainUpdateBulkTemplate,
  DomainUpdateCommand,
  DomainUpdatePayloadData,
  DomainUpdateWorkerPayload,
  DomainValidationIssue,
  DomainVerificationDetails,
  DomainVerification,
  DomainWithdrawRequest,
  DomainWithdraw,
  DomainsContext,
  DomainsContextCreate,
  DomainsExpiringSoon,
  DuplicateCommand,
  EmailForwardAlias,
  EmailForwardAliasCreate,
  EmailForwardAliasMetrics,
  EmailForwardAliasUpdate,
  EmailForwardCreate,
  EmailForwardCreateBulkCommand,
  EmailForwardCreateBulkInstance,
  EmailForwardCreateBulkPayload,
  EmailForwardCreateBulkTemplate,
  EmailForwardDeleteBulkCommand,
  EmailForwardDeleteBulkInstance,
  EmailForwardDeleteBulkPayload,
  EmailForwardDisableBulkCommand,
  EmailForwardDisableBulkInstance,
  EmailForwardDisableBulkPayload,
  EmailForwardEnableBulkCommand,
  EmailForwardEnableBulkInstance,
  EmailForwardEnableBulkPayload,
  EmailForwardLog,
  EmailForwardLogEvent,
  EmailForwardMetrics,
  EmailForwardMetricsFilters,
  EmailForwardMetricsRates,
  EmailForward,
  EmailForwardUpdateBulkCommand,
  EmailForwardUpdateBulkInstance,
  EmailForwardUpdateBulkPayload,
  EmailForwardUpdateBulkTemplate,
  EmailForwardZone,
  EmailForwardsContext,
  EmailForwardsContextCreate,
  EmailVerificationPolicy,
  EnomCredentialCreate,
  EnomCredentialUpdate,
  EnomCredentials,
  EventData,
  EventError,
  EventResponse,
  Footer,
  GeneralAvailabilityBase,
  GetPrices,
  HTTPValidationError,
  HostCreate,
  HostIpSchema,
  Host,
  HostSchema,
  HostUpdate,
  HttpRedirectList,
  HttpRedirectRemove,
  HttpRedirectRequest,
  HttpRedirectUpsert,
  IdentityVerificationPolicy,
  IdnBase,
  InternetXCredentialCreate,
  InternetXCredentialUpdate,
  InternetXCredentials,
  Invoice,
  IpRestrictionCreate,
  IpRestriction,
  IpRestrictionUpdate,
  JobBatchMetadata,
  JobBatchRequest,
  JobBatchRetry,
  JobBatchStatus,
  JobCountsByStatus,
  Job,
  LaunchPhaseBase,
  LaunchPhasesBase,
  Legal,
  LegalRequirementBase,
  ListBrandingAssets,
  ListVanityNameserverSetsRes,
  ListZonesReferencingSetRes,
  LocalPresenceBase,
  Logo,
  MailTemplate,
  MailTemplateBlock,
  MailTemplateVariable,
  Marketplace,
  MarketplaceDomainPurchaseDelivery,
  MarketplaceDomainPurchaseDetail,
  MarketplaceDomainPurchaseItemCreate,
  MemoryFact,
  MemoryFactCreateRequest,
  MemoryFactList,
  MemoryFactPatchRequest,
  Message,
  MessageCreateRequest,
  MessageList,
  MonikerCredentialCreate,
  MonikerCredentialUpdate,
  MonikerCredentials,
  Nameserver,
  NicDirectCredentialCreate,
  NicDirectCredentialUpdate,
  NicDirectCredentials,
  NicManagerCredentialCreate,
  NicManagerCredentialUpdate,
  NicManagerCredentials,
  NorIdDeclarationConfirmRequest,
  NorIdDeclaration,
  NorIdResellerDeclarationRequest,
  ObjectCustomFieldChangeResult,
  ObjectCustomField,
  ObjectLog,
  ObjectLogChange,
  ObjectTagChanges,
  ObjectTagChangesResponse,
  OpenSrsCredentialCreate,
  OpenSrsCredentialUpdate,
  OpenSrsCredentials,
  OpenproviderCredentialCreate,
  OpenproviderCredentialUpdate,
  OpenproviderCredentials,
  OpusDnsCredentialCreate,
  OpusDnsCredentialUpdate,
  OpusDnsCredentials,
  OrderCreate,
  OrderItemDelivery,
  OrderItemRefusal,
  OrderItem,
  OrderProblem,
  Order,
  Organization,
  OrganizationAccess,
  OrganizationAttribute,
  OrganizationAttributeCreate,
  OrganizationAttributeResponse,
  OrganizationAttributeUpdate,
  OrganizationCreate,
  OrganizationCredential,
  OrganizationToken,
  OrganizationUpdate,
  OrganizationWithBillingData,
  OutboundTransferRequest,
  OutboundTransfer,
  OwnershipTransferRequest,
  PaginationMetadata,
  PaginationMetadataDTO,
  Palette,
  ParkingActionPayloadData,
  ParkingAgreementAcceptance,
  ParkingCreateBulkCommand,
  ParkingCreateBulkInstance,
  ParkingCreateBulkPayload,
  ParkingCreateBulkTemplate,
  ParkingCreatePayloadData,
  ParkingCreateWorkerPayload,
  ParkingDeleteBulkCommand,
  ParkingDeleteBulkInstance,
  ParkingDeleteBulkPayload,
  ParkingDeleteWorkerPayload,
  ParkingDisableBulkCommand,
  ParkingDisableBulkInstance,
  ParkingDisableBulkPayload,
  ParkingDisableWorkerPayload,
  ParkingEnableBulkCommand,
  ParkingEnableBulkInstance,
  ParkingEnableBulkPayload,
  ParkingEnableWorkerPayload,
  ParkingMetrics,
  Parking,
  ParkingSignupRequest,
  ParkingSignup,
  ParkingSignupStatus,
  ParkingStatistics,
  ParkingTotalMetrics,
  Period,
  PremiumDomainsBase,
  PremiumPriceEntryRes,
  PremiumPricingAction,
  PremiumPricingRes,
  PremiumPricing,
  PreviewMailReq,
  PreviewMailRes,
  PriceInfo,
  PricingPeriod,
  PriorityAccessDomain,
  Problem,
  ProductCreateRes,
  PublicAuthRequestForm,
  PublicPermissionSet,
  PublicReportListRes,
  PublicReportRes,
  PublicRoleAssignment,
  PublicRoleAssignmentRequest,
  PublicRoleDefinition,
  RdapBase,
  RealtimeRegisterCredentialCreate,
  RealtimeRegisterCredentialUpdate,
  RealtimeRegisterCredentials,
  RegistrantChangeDetails,
  RegistrantChangeField,
  RegistrantChangePolicyBase,
  RegistrarContact,
  RegistrarCredential,
  RegistrarCredentialSettingsUpdate,
  RegistrarDomain,
  RegistrarError,
  RegistrarNameserver,
  RegistrarRRSet,
  RegistrarRecord,
  RegistrarZone,
  RegistryLockBase,
  RequestHistory,
  RequiredClaim,
  ReservedDomainsBase,
  RgpOperations,
  SetRenewalModeReq,
  SetVanityNameserverSetDefaultRes,
  SignupCreate,
  SignupOrganizationCreate,
  Signup,
  SldLength,
  StatusChanges,
  StatusTag,
  SubOrganizationAccess,
  Support,
  SupportTicketContext,
  SupportTicketContextPayload,
  SupportTicketReferences,
  SyncFailure,
  SyncFailureError,
  SyncStatus,
  TagCreate,
  TagEnriched,
  Tag,
  TagUpdate,
  TermsOfServiceAccept,
  Theme,
  TldBase,
  TldResponseShort,
  TldSpecification,
  TmAddr,
  TmClaim,
  TmClassDesc,
  TmContact,
  TmCourt,
  TmHolder,
  TmJurDesc,
  TmNotExactMatch,
  TmUdrp,
  TrademarkClaimsBase,
  TransferLockPolicyBase,
  TransferPoliciesBase,
  UnknownContext,
  User,
  UserAgreementAcceptance,
  UserAttributeBase,
  UserAttribute,
  UserCreate,
  UserIdentityProvider,
  UserOrganizationMeta,
  UserProfile,
  UserPublic,
  UserPublicWithAttributes,
  UserPublicWithRole,
  UserToken,
  UserUpdate,
  ValidationError,
  VanityNameserverDTO,
  VanityNameserverSetCreate,
  VanityNameserverSetDTO,
  VanityNameserverSetSummaryDTO,
  VanityNsCheckPublicReq,
  VanityNsCheckRes,
  VanityNsCheckResultDTO,
  VanityNsCheckSummaryDTO,
  VerificationDeadline,
  VerificationRegistrantDetails,
  Verification,
  WaitlistApplyRequest,
  WaitlistEntry,
  WaitlistProductList,
  WaitlistProductState,
  WhitelabelBaseCreate,
  WhitelabelBrandingPatch,
  WhitelabelBrandingRecheck,
  WhitelabelBranding,
  WhitelabelPlusCreate,
  WhitelabelSubscriptionInfo,
  WhitelabelUpgradeToPlus,
  WhoisBase,
  ZoneNxdomainName,
  ZoneNxdomainStatistics,
  ZoneNxdomainTotals,
  ZoneStatisticsBucket,
  ZoneStatistics,
  ZoneStatisticsTotals,
  ZoneVanitySetUpdate,
  ZonesContext,
  ZonesContextCreate,
  ZonesContextPayload,
  RequestAuthcodeBe,
  RequestAuthcodeCymru,
  RequestAuthcodeCz,
  RequestAuthcodeDk,
  RequestAuthcodeEu,
  RequestAuthcodeLt,
  RequestAuthcodeNu,
  RequestAuthcodeSe,
  RequestAuthcodeWales,
  DomainAvailabilityList,
  DomainAvailabilityCheck,
} from './schemas';

export const KEY_ACTIVE_DOMAIN_VERIFICATION_CLAIMS = 'claims' satisfies keyof ActiveDomainVerification;
export const KEY_ACTIVE_DOMAIN_VERIFICATION_CONTACT_ID = 'contact_id' satisfies keyof ActiveDomainVerification;
export const KEY_ACTIVE_DOMAIN_VERIFICATION_DEADLINES = 'deadlines' satisfies keyof ActiveDomainVerification;
export const KEY_ACTIVE_DOMAIN_VERIFICATION_OPENED_ON = 'opened_on' satisfies keyof ActiveDomainVerification;
export const KEY_ACTIVE_DOMAIN_VERIFICATION_RESOLUTION = 'resolution' satisfies keyof ActiveDomainVerification;
export const KEY_ACTIVE_DOMAIN_VERIFICATION_SOURCE = 'source' satisfies keyof ActiveDomainVerification;
export const KEY_ACTIVE_DOMAIN_VERIFICATION_STATUS = 'status' satisfies keyof ActiveDomainVerification;
export const KEY_ACTIVE_DOMAIN_VERIFICATION_TRIGGER = 'trigger' satisfies keyof ActiveDomainVerification;
export const KEY_ACTIVE_DOMAIN_VERIFICATION_VERIFICATION_ID = 'verification_id' satisfies keyof ActiveDomainVerification;
export const KEY_ACTIVE_DOMAIN_VERIFICATION_VERIFICATION_URL = 'verification_url' satisfies keyof ActiveDomainVerification;

export const KEYS_ACTIVE_DOMAIN_VERIFICATION = [
  KEY_ACTIVE_DOMAIN_VERIFICATION_CLAIMS,
  KEY_ACTIVE_DOMAIN_VERIFICATION_CONTACT_ID,
  KEY_ACTIVE_DOMAIN_VERIFICATION_DEADLINES,
  KEY_ACTIVE_DOMAIN_VERIFICATION_OPENED_ON,
  KEY_ACTIVE_DOMAIN_VERIFICATION_RESOLUTION,
  KEY_ACTIVE_DOMAIN_VERIFICATION_SOURCE,
  KEY_ACTIVE_DOMAIN_VERIFICATION_STATUS,
  KEY_ACTIVE_DOMAIN_VERIFICATION_TRIGGER,
  KEY_ACTIVE_DOMAIN_VERIFICATION_VERIFICATION_ID,
  KEY_ACTIVE_DOMAIN_VERIFICATION_VERIFICATION_URL,
] as const satisfies (keyof ActiveDomainVerification)[];

export const KEY_AGGREGATION_RESULT_FIELD = 'field' satisfies keyof AggregationResult;
export const KEY_AGGREGATION_RESULT_NAME = 'name' satisfies keyof AggregationResult;
export const KEY_AGGREGATION_RESULT_OTHER_COUNT = 'other_count' satisfies keyof AggregationResult;
export const KEY_AGGREGATION_RESULT_ROWS = 'rows' satisfies keyof AggregationResult;
export const KEY_AGGREGATION_RESULT_TYPE = 'type' satisfies keyof AggregationResult;
export const KEY_AGGREGATION_RESULT_VALUE = 'value' satisfies keyof AggregationResult;
export const KEY_AGGREGATION_RESULT_VALUES = 'values' satisfies keyof AggregationResult;

export const KEYS_AGGREGATION_RESULT = [
  KEY_AGGREGATION_RESULT_FIELD,
  KEY_AGGREGATION_RESULT_NAME,
  KEY_AGGREGATION_RESULT_OTHER_COUNT,
  KEY_AGGREGATION_RESULT_ROWS,
  KEY_AGGREGATION_RESULT_TYPE,
  KEY_AGGREGATION_RESULT_VALUE,
  KEY_AGGREGATION_RESULT_VALUES,
] as const satisfies (keyof AggregationResult)[];

export const KEY_AGGREGATION_ROW_COUNT = 'count' satisfies keyof AggregationRow;
export const KEY_AGGREGATION_ROW_KEY = 'key' satisfies keyof AggregationRow;

export const KEYS_AGGREGATION_ROW = [
  KEY_AGGREGATION_ROW_COUNT,
  KEY_AGGREGATION_ROW_KEY,
] as const satisfies (keyof AggregationRow)[];

export const KEY_AGGREGATIONS_CONTEXT_CONTEXT_ID = 'context_id' satisfies keyof AggregationsContext;
export const KEY_AGGREGATIONS_CONTEXT_CONVERSATION_ID = 'conversation_id' satisfies keyof AggregationsContext;
export const KEY_AGGREGATIONS_CONTEXT_CREATED_AT = 'created_at' satisfies keyof AggregationsContext;
export const KEY_AGGREGATIONS_CONTEXT_KIND = 'kind' satisfies keyof AggregationsContext;
export const KEY_AGGREGATIONS_CONTEXT_ORGANIZATION_ID = 'organization_id' satisfies keyof AggregationsContext;
export const KEY_AGGREGATIONS_CONTEXT_PAYLOAD = 'payload' satisfies keyof AggregationsContext;
export const KEY_AGGREGATIONS_CONTEXT_USER_ID = 'user_id' satisfies keyof AggregationsContext;

export const KEYS_AGGREGATIONS_CONTEXT = [
  KEY_AGGREGATIONS_CONTEXT_CONTEXT_ID,
  KEY_AGGREGATIONS_CONTEXT_CONVERSATION_ID,
  KEY_AGGREGATIONS_CONTEXT_CREATED_AT,
  KEY_AGGREGATIONS_CONTEXT_KIND,
  KEY_AGGREGATIONS_CONTEXT_ORGANIZATION_ID,
  KEY_AGGREGATIONS_CONTEXT_PAYLOAD,
  KEY_AGGREGATIONS_CONTEXT_USER_ID,
] as const satisfies (keyof AggregationsContext)[];

export const KEY_AGGREGATIONS_CONTEXT_CREATE_KIND = 'kind' satisfies keyof AggregationsContextCreate;
export const KEY_AGGREGATIONS_CONTEXT_CREATE_PAYLOAD = 'payload' satisfies keyof AggregationsContextCreate;

export const KEYS_AGGREGATIONS_CONTEXT_CREATE = [
  KEY_AGGREGATIONS_CONTEXT_CREATE_KIND,
  KEY_AGGREGATIONS_CONTEXT_CREATE_PAYLOAD,
] as const satisfies (keyof AggregationsContextCreate)[];

export const KEY_AGGREGATIONS_CONTEXT_PAYLOAD_AGGREGATIONS = 'aggregations' satisfies keyof AggregationsContextPayload;
export const KEY_AGGREGATIONS_CONTEXT_PAYLOAD_QUESTION = 'question' satisfies keyof AggregationsContextPayload;
export const KEY_AGGREGATIONS_CONTEXT_PAYLOAD_TOTAL = 'total' satisfies keyof AggregationsContextPayload;

export const KEYS_AGGREGATIONS_CONTEXT_PAYLOAD = [
  KEY_AGGREGATIONS_CONTEXT_PAYLOAD_AGGREGATIONS,
  KEY_AGGREGATIONS_CONTEXT_PAYLOAD_QUESTION,
  KEY_AGGREGATIONS_CONTEXT_PAYLOAD_TOTAL,
] as const satisfies (keyof AggregationsContextPayload)[];

export const KEY_AI_INFERENCE_USAGE_BUCKET_GROUPS = 'groups' satisfies keyof AiInferenceUsageBucket;
export const KEY_AI_INFERENCE_USAGE_BUCKET_PERIOD_START = 'period_start' satisfies keyof AiInferenceUsageBucket;

export const KEYS_AI_INFERENCE_USAGE_BUCKET = [
  KEY_AI_INFERENCE_USAGE_BUCKET_GROUPS,
  KEY_AI_INFERENCE_USAGE_BUCKET_PERIOD_START,
] as const satisfies (keyof AiInferenceUsageBucket)[];

export const KEY_AI_INFERENCE_USAGE_GROUP_CACHE_READ_TOKENS = 'cache_read_tokens' satisfies keyof AiInferenceUsageGroup;
export const KEY_AI_INFERENCE_USAGE_GROUP_CACHE_WRITE_TOKENS = 'cache_write_tokens' satisfies keyof AiInferenceUsageGroup;
export const KEY_AI_INFERENCE_USAGE_GROUP_INPUT_TOKENS = 'input_tokens' satisfies keyof AiInferenceUsageGroup;
export const KEY_AI_INFERENCE_USAGE_GROUP_MODEL = 'model' satisfies keyof AiInferenceUsageGroup;
export const KEY_AI_INFERENCE_USAGE_GROUP_OUTPUT_TOKENS = 'output_tokens' satisfies keyof AiInferenceUsageGroup;
export const KEY_AI_INFERENCE_USAGE_GROUP_REQUEST_COUNT = 'request_count' satisfies keyof AiInferenceUsageGroup;

export const KEYS_AI_INFERENCE_USAGE_GROUP = [
  KEY_AI_INFERENCE_USAGE_GROUP_CACHE_READ_TOKENS,
  KEY_AI_INFERENCE_USAGE_GROUP_CACHE_WRITE_TOKENS,
  KEY_AI_INFERENCE_USAGE_GROUP_INPUT_TOKENS,
  KEY_AI_INFERENCE_USAGE_GROUP_MODEL,
  KEY_AI_INFERENCE_USAGE_GROUP_OUTPUT_TOKENS,
  KEY_AI_INFERENCE_USAGE_GROUP_REQUEST_COUNT,
] as const satisfies (keyof AiInferenceUsageGroup)[];

export const KEY_AI_INFERENCE_USAGE_SERIES_BUCKETS = 'buckets' satisfies keyof AiInferenceUsageSeries;
export const KEY_AI_INFERENCE_USAGE_SERIES_END_DATE = 'end_date' satisfies keyof AiInferenceUsageSeries;
export const KEY_AI_INFERENCE_USAGE_SERIES_GRANULARITY = 'granularity' satisfies keyof AiInferenceUsageSeries;
export const KEY_AI_INFERENCE_USAGE_SERIES_PRODUCT = 'product' satisfies keyof AiInferenceUsageSeries;
export const KEY_AI_INFERENCE_USAGE_SERIES_START_DATE = 'start_date' satisfies keyof AiInferenceUsageSeries;

export const KEYS_AI_INFERENCE_USAGE_SERIES = [
  KEY_AI_INFERENCE_USAGE_SERIES_BUCKETS,
  KEY_AI_INFERENCE_USAGE_SERIES_END_DATE,
  KEY_AI_INFERENCE_USAGE_SERIES_GRANULARITY,
  KEY_AI_INFERENCE_USAGE_SERIES_PRODUCT,
  KEY_AI_INFERENCE_USAGE_SERIES_START_DATE,
] as const satisfies (keyof AiInferenceUsageSeries)[];

export const KEY_AI_INFERENCE_USAGE_SUMMARY_END_DATE = 'end_date' satisfies keyof AiInferenceUsageSummary;
export const KEY_AI_INFERENCE_USAGE_SUMMARY_GROUPS = 'groups' satisfies keyof AiInferenceUsageSummary;
export const KEY_AI_INFERENCE_USAGE_SUMMARY_PRODUCT = 'product' satisfies keyof AiInferenceUsageSummary;
export const KEY_AI_INFERENCE_USAGE_SUMMARY_START_DATE = 'start_date' satisfies keyof AiInferenceUsageSummary;

export const KEYS_AI_INFERENCE_USAGE_SUMMARY = [
  KEY_AI_INFERENCE_USAGE_SUMMARY_END_DATE,
  KEY_AI_INFERENCE_USAGE_SUMMARY_GROUPS,
  KEY_AI_INFERENCE_USAGE_SUMMARY_PRODUCT,
  KEY_AI_INFERENCE_USAGE_SUMMARY_START_DATE,
] as const satisfies (keyof AiInferenceUsageSummary)[];

export const KEY_ALLOWED_NUMBER_OF_NAMESERVER_BASE_MAX = 'max' satisfies keyof AllowedNumberOfNameserverBase;
export const KEY_ALLOWED_NUMBER_OF_NAMESERVER_BASE_MIN = 'min' satisfies keyof AllowedNumberOfNameserverBase;

export const KEYS_ALLOWED_NUMBER_OF_NAMESERVER_BASE = [
  KEY_ALLOWED_NUMBER_OF_NAMESERVER_BASE_MAX,
  KEY_ALLOWED_NUMBER_OF_NAMESERVER_BASE_MIN,
] as const satisfies (keyof AllowedNumberOfNameserverBase)[];

export const KEY_ATTRIBUTE_CONDITION_FIELD = 'field' satisfies keyof AttributeCondition;
export const KEY_ATTRIBUTE_CONDITION_OPERATOR = 'operator' satisfies keyof AttributeCondition;
export const KEY_ATTRIBUTE_CONDITION_VALUE = 'value' satisfies keyof AttributeCondition;

export const KEYS_ATTRIBUTE_CONDITION = [
  KEY_ATTRIBUTE_CONDITION_FIELD,
  KEY_ATTRIBUTE_CONDITION_OPERATOR,
  KEY_ATTRIBUTE_CONDITION_VALUE,
] as const satisfies (keyof AttributeCondition)[];

export const KEY_AUDIT_COVERAGE_DOMAIN_CHECKER = 'domain_checker' satisfies keyof AuditCoverage;
export const KEY_AUDIT_COVERAGE_INDEX = 'index' satisfies keyof AuditCoverage;
export const KEY_AUDIT_COVERAGE_NEWEST_SYNC = 'newest_sync' satisfies keyof AuditCoverage;
export const KEY_AUDIT_COVERAGE_NOT_CHECKED = 'not_checked' satisfies keyof AuditCoverage;
export const KEY_AUDIT_COVERAGE_OLDEST_SYNC = 'oldest_sync' satisfies keyof AuditCoverage;
export const KEY_AUDIT_COVERAGE_OPUSDNS_API = 'opusdns_api' satisfies keyof AuditCoverage;

export const KEYS_AUDIT_COVERAGE = [
  KEY_AUDIT_COVERAGE_DOMAIN_CHECKER,
  KEY_AUDIT_COVERAGE_INDEX,
  KEY_AUDIT_COVERAGE_NEWEST_SYNC,
  KEY_AUDIT_COVERAGE_NOT_CHECKED,
  KEY_AUDIT_COVERAGE_OLDEST_SYNC,
  KEY_AUDIT_COVERAGE_OPUSDNS_API,
] as const satisfies (keyof AuditCoverage)[];

export const KEY_AUDIT_FILTERS_NAME_LIST = 'name_list' satisfies keyof AuditFilters;
export const KEY_AUDIT_FILTERS_NAMES = 'names' satisfies keyof AuditFilters;
export const KEY_AUDIT_FILTERS_REGISTRAR = 'registrar' satisfies keyof AuditFilters;
export const KEY_AUDIT_FILTERS_TLD = 'tld' satisfies keyof AuditFilters;

export const KEYS_AUDIT_FILTERS = [
  KEY_AUDIT_FILTERS_NAME_LIST,
  KEY_AUDIT_FILTERS_NAMES,
  KEY_AUDIT_FILTERS_REGISTRAR,
  KEY_AUDIT_FILTERS_TLD,
] as const satisfies (keyof AuditFilters)[];

export const KEY_AUDIT_FINDING_DOWNGRADED_FROM = 'downgraded_from' satisfies keyof AuditFinding;
export const KEY_AUDIT_FINDING_ENTITY = 'entity' satisfies keyof AuditFinding;
export const KEY_AUDIT_FINDING_EVIDENCE = 'evidence' satisfies keyof AuditFinding;
export const KEY_AUDIT_FINDING_MANAGED = 'managed' satisfies keyof AuditFinding;
export const KEY_AUDIT_FINDING_NAME = 'name' satisfies keyof AuditFinding;
export const KEY_AUDIT_FINDING_REGISTRAR = 'registrar' satisfies keyof AuditFinding;
export const KEY_AUDIT_FINDING_RULE = 'rule' satisfies keyof AuditFinding;
export const KEY_AUDIT_FINDING_SEVERITY = 'severity' satisfies keyof AuditFinding;

export const KEYS_AUDIT_FINDING = [
  KEY_AUDIT_FINDING_DOWNGRADED_FROM,
  KEY_AUDIT_FINDING_ENTITY,
  KEY_AUDIT_FINDING_EVIDENCE,
  KEY_AUDIT_FINDING_MANAGED,
  KEY_AUDIT_FINDING_NAME,
  KEY_AUDIT_FINDING_REGISTRAR,
  KEY_AUDIT_FINDING_RULE,
  KEY_AUDIT_FINDING_SEVERITY,
] as const satisfies (keyof AuditFinding)[];

export const KEY_AUDIT_FINDINGS_CONTEXT_CONTEXT_ID = 'context_id' satisfies keyof AuditFindingsContext;
export const KEY_AUDIT_FINDINGS_CONTEXT_CONVERSATION_ID = 'conversation_id' satisfies keyof AuditFindingsContext;
export const KEY_AUDIT_FINDINGS_CONTEXT_CREATED_AT = 'created_at' satisfies keyof AuditFindingsContext;
export const KEY_AUDIT_FINDINGS_CONTEXT_KIND = 'kind' satisfies keyof AuditFindingsContext;
export const KEY_AUDIT_FINDINGS_CONTEXT_ORGANIZATION_ID = 'organization_id' satisfies keyof AuditFindingsContext;
export const KEY_AUDIT_FINDINGS_CONTEXT_PAYLOAD = 'payload' satisfies keyof AuditFindingsContext;
export const KEY_AUDIT_FINDINGS_CONTEXT_USER_ID = 'user_id' satisfies keyof AuditFindingsContext;

export const KEYS_AUDIT_FINDINGS_CONTEXT = [
  KEY_AUDIT_FINDINGS_CONTEXT_CONTEXT_ID,
  KEY_AUDIT_FINDINGS_CONTEXT_CONVERSATION_ID,
  KEY_AUDIT_FINDINGS_CONTEXT_CREATED_AT,
  KEY_AUDIT_FINDINGS_CONTEXT_KIND,
  KEY_AUDIT_FINDINGS_CONTEXT_ORGANIZATION_ID,
  KEY_AUDIT_FINDINGS_CONTEXT_PAYLOAD,
  KEY_AUDIT_FINDINGS_CONTEXT_USER_ID,
] as const satisfies (keyof AuditFindingsContext)[];

export const KEY_AUDIT_FINDINGS_CONTEXT_PAYLOAD_COMPLETE = 'complete' satisfies keyof AuditFindingsContextPayload;
export const KEY_AUDIT_FINDINGS_CONTEXT_PAYLOAD_COVERAGE = 'coverage' satisfies keyof AuditFindingsContextPayload;
export const KEY_AUDIT_FINDINGS_CONTEXT_PAYLOAD_FILTERS = 'filters' satisfies keyof AuditFindingsContextPayload;
export const KEY_AUDIT_FINDINGS_CONTEXT_PAYLOAD_FINDINGS = 'findings' satisfies keyof AuditFindingsContextPayload;
export const KEY_AUDIT_FINDINGS_CONTEXT_PAYLOAD_GENERATED_AT = 'generated_at' satisfies keyof AuditFindingsContextPayload;
export const KEY_AUDIT_FINDINGS_CONTEXT_PAYLOAD_RULES = 'rules' satisfies keyof AuditFindingsContextPayload;
export const KEY_AUDIT_FINDINGS_CONTEXT_PAYLOAD_SCHEMA = 'schema' satisfies keyof AuditFindingsContextPayload;
export const KEY_AUDIT_FINDINGS_CONTEXT_PAYLOAD_SCOPE = 'scope' satisfies keyof AuditFindingsContextPayload;
export const KEY_AUDIT_FINDINGS_CONTEXT_PAYLOAD_TOTALS = 'totals' satisfies keyof AuditFindingsContextPayload;
export const KEY_AUDIT_FINDINGS_CONTEXT_PAYLOAD_TRUNCATED = 'truncated' satisfies keyof AuditFindingsContextPayload;

export const KEYS_AUDIT_FINDINGS_CONTEXT_PAYLOAD = [
  KEY_AUDIT_FINDINGS_CONTEXT_PAYLOAD_COMPLETE,
  KEY_AUDIT_FINDINGS_CONTEXT_PAYLOAD_COVERAGE,
  KEY_AUDIT_FINDINGS_CONTEXT_PAYLOAD_FILTERS,
  KEY_AUDIT_FINDINGS_CONTEXT_PAYLOAD_FINDINGS,
  KEY_AUDIT_FINDINGS_CONTEXT_PAYLOAD_GENERATED_AT,
  KEY_AUDIT_FINDINGS_CONTEXT_PAYLOAD_RULES,
  KEY_AUDIT_FINDINGS_CONTEXT_PAYLOAD_SCHEMA,
  KEY_AUDIT_FINDINGS_CONTEXT_PAYLOAD_SCOPE,
  KEY_AUDIT_FINDINGS_CONTEXT_PAYLOAD_TOTALS,
  KEY_AUDIT_FINDINGS_CONTEXT_PAYLOAD_TRUNCATED,
] as const satisfies (keyof AuditFindingsContextPayload)[];

export const KEY_AUDIT_FIX_FIX_CONTEXT_ID = 'fix_context_id' satisfies keyof AuditFix;
export const KEY_AUDIT_FIX_FIXABLE_COUNT = 'fixable_count' satisfies keyof AuditFix;
export const KEY_AUDIT_FIX_HINT = 'hint' satisfies keyof AuditFix;
export const KEY_AUDIT_FIX_REASON = 'reason' satisfies keyof AuditFix;
export const KEY_AUDIT_FIX_TEMPLATE = 'template' satisfies keyof AuditFix;
export const KEY_AUDIT_FIX_TOOL = 'tool' satisfies keyof AuditFix;

export const KEYS_AUDIT_FIX = [
  KEY_AUDIT_FIX_FIX_CONTEXT_ID,
  KEY_AUDIT_FIX_FIXABLE_COUNT,
  KEY_AUDIT_FIX_HINT,
  KEY_AUDIT_FIX_REASON,
  KEY_AUDIT_FIX_TEMPLATE,
  KEY_AUDIT_FIX_TOOL,
] as const satisfies (keyof AuditFix)[];

export const KEY_AUDIT_RULE_COUNT = 'count' satisfies keyof AuditRule;
export const KEY_AUDIT_RULE_EXPLANATION = 'explanation' satisfies keyof AuditRule;
export const KEY_AUDIT_RULE_FIX = 'fix' satisfies keyof AuditRule;
export const KEY_AUDIT_RULE_ID = 'id' satisfies keyof AuditRule;
export const KEY_AUDIT_RULE_SAMPLE = 'sample' satisfies keyof AuditRule;
export const KEY_AUDIT_RULE_SEVERITY = 'severity' satisfies keyof AuditRule;
export const KEY_AUDIT_RULE_TITLE = 'title' satisfies keyof AuditRule;

export const KEYS_AUDIT_RULE = [
  KEY_AUDIT_RULE_COUNT,
  KEY_AUDIT_RULE_EXPLANATION,
  KEY_AUDIT_RULE_FIX,
  KEY_AUDIT_RULE_ID,
  KEY_AUDIT_RULE_SAMPLE,
  KEY_AUDIT_RULE_SEVERITY,
  KEY_AUDIT_RULE_TITLE,
] as const satisfies (keyof AuditRule)[];

export const KEY_AUDIT_SOURCE_STATUS_DETAIL = 'detail' satisfies keyof AuditSourceStatus;
export const KEY_AUDIT_SOURCE_STATUS_STATUS = 'status' satisfies keyof AuditSourceStatus;

export const KEYS_AUDIT_SOURCE_STATUS = [
  KEY_AUDIT_SOURCE_STATUS_DETAIL,
  KEY_AUDIT_SOURCE_STATUS_STATUS,
] as const satisfies (keyof AuditSourceStatus)[];

export const KEY_AUDIT_TOTALS_CRITICAL = 'critical' satisfies keyof AuditTotals;
export const KEY_AUDIT_TOTALS_DOMAINS_CHECKED = 'domains_checked' satisfies keyof AuditTotals;
export const KEY_AUDIT_TOTALS_FINDINGS = 'findings' satisfies keyof AuditTotals;
export const KEY_AUDIT_TOTALS_INFO = 'info' satisfies keyof AuditTotals;
export const KEY_AUDIT_TOTALS_SCANS_CHECKED = 'scans_checked' satisfies keyof AuditTotals;
export const KEY_AUDIT_TOTALS_WARNING = 'warning' satisfies keyof AuditTotals;
export const KEY_AUDIT_TOTALS_ZONES_CHECKED = 'zones_checked' satisfies keyof AuditTotals;

export const KEYS_AUDIT_TOTALS = [
  KEY_AUDIT_TOTALS_CRITICAL,
  KEY_AUDIT_TOTALS_DOMAINS_CHECKED,
  KEY_AUDIT_TOTALS_FINDINGS,
  KEY_AUDIT_TOTALS_INFO,
  KEY_AUDIT_TOTALS_SCANS_CHECKED,
  KEY_AUDIT_TOTALS_WARNING,
  KEY_AUDIT_TOTALS_ZONES_CHECKED,
] as const satisfies (keyof AuditTotals)[];

export const KEY_AUTH_AUTHORITY = 'authority' satisfies keyof Auth;
export const KEY_AUTH_CLIENT_ID = 'client_id' satisfies keyof Auth;

export const KEYS_AUTH = [
  KEY_AUTH_AUTHORITY,
  KEY_AUTH_CLIENT_ID,
] as const satisfies (keyof Auth)[];

export const KEY_BILLING_METADATA_BILLING_MODEL = 'billing_model' satisfies keyof BillingMetadata;
export const KEY_BILLING_METADATA_CREDIT_LIMIT = 'credit_limit' satisfies keyof BillingMetadata;
export const KEY_BILLING_METADATA_CUSTOMER_NUMBER = 'customer_number' satisfies keyof BillingMetadata;

export const KEYS_BILLING_METADATA = [
  KEY_BILLING_METADATA_BILLING_MODEL,
  KEY_BILLING_METADATA_CREDIT_LIMIT,
  KEY_BILLING_METADATA_CUSTOMER_NUMBER,
] as const satisfies (keyof BillingMetadata)[];

export const KEY_BILLING_TRANSACTION_ACTION = 'action' satisfies keyof BillingTransaction;
export const KEY_BILLING_TRANSACTION_AMOUNT = 'amount' satisfies keyof BillingTransaction;
export const KEY_BILLING_TRANSACTION_BILLING_TRANSACTION_ID = 'billing_transaction_id' satisfies keyof BillingTransaction;
export const KEY_BILLING_TRANSACTION_COMPLETED_ON = 'completed_on' satisfies keyof BillingTransaction;
export const KEY_BILLING_TRANSACTION_CREATED_ON = 'created_on' satisfies keyof BillingTransaction;
export const KEY_BILLING_TRANSACTION_CURRENCY = 'currency' satisfies keyof BillingTransaction;
export const KEY_BILLING_TRANSACTION_PRICE = 'price' satisfies keyof BillingTransaction;
export const KEY_BILLING_TRANSACTION_PRODUCT_REFERENCE = 'product_reference' satisfies keyof BillingTransaction;
export const KEY_BILLING_TRANSACTION_PRODUCT_TYPE = 'product_type' satisfies keyof BillingTransaction;
export const KEY_BILLING_TRANSACTION_STATUS = 'status' satisfies keyof BillingTransaction;
export const KEY_BILLING_TRANSACTION_TAX_AMOUNT = 'tax_amount' satisfies keyof BillingTransaction;
export const KEY_BILLING_TRANSACTION_TAX_RATE = 'tax_rate' satisfies keyof BillingTransaction;
export const KEY_BILLING_TRANSACTION_UNIT = 'unit' satisfies keyof BillingTransaction;
export const KEY_BILLING_TRANSACTION_UPDATED_ON = 'updated_on' satisfies keyof BillingTransaction;
export const KEY_BILLING_TRANSACTION_VOLUME = 'volume' satisfies keyof BillingTransaction;

export const KEYS_BILLING_TRANSACTION = [
  KEY_BILLING_TRANSACTION_ACTION,
  KEY_BILLING_TRANSACTION_AMOUNT,
  KEY_BILLING_TRANSACTION_BILLING_TRANSACTION_ID,
  KEY_BILLING_TRANSACTION_COMPLETED_ON,
  KEY_BILLING_TRANSACTION_CREATED_ON,
  KEY_BILLING_TRANSACTION_CURRENCY,
  KEY_BILLING_TRANSACTION_PRICE,
  KEY_BILLING_TRANSACTION_PRODUCT_REFERENCE,
  KEY_BILLING_TRANSACTION_PRODUCT_TYPE,
  KEY_BILLING_TRANSACTION_STATUS,
  KEY_BILLING_TRANSACTION_TAX_AMOUNT,
  KEY_BILLING_TRANSACTION_TAX_RATE,
  KEY_BILLING_TRANSACTION_UNIT,
  KEY_BILLING_TRANSACTION_UPDATED_ON,
  KEY_BILLING_TRANSACTION_VOLUME,
] as const satisfies (keyof BillingTransaction)[];

export const KEY_BODY_UPLOAD_WHITELABEL_ASSET_V1_WHITELABEL_BRANDING_ASSETS_POST_FILE = 'file' satisfies keyof Body_upload_whitelabel_asset_v1_whitelabel_branding_assets_post;

export const KEYS_BODY_UPLOAD_WHITELABEL_ASSET_V1_WHITELABEL_BRANDING_ASSETS_POST = [
  KEY_BODY_UPLOAD_WHITELABEL_ASSET_V1_WHITELABEL_BRANDING_ASSETS_POST_FILE,
] as const satisfies (keyof Body_upload_whitelabel_asset_v1_whitelabel_branding_assets_post)[];

export const KEY_BRAND_LOGO = 'logo' satisfies keyof Brand;
export const KEY_BRAND_NAME = 'name' satisfies keyof Brand;

export const KEYS_BRAND = [
  KEY_BRAND_LOGO,
  KEY_BRAND_NAME,
] as const satisfies (keyof Brand)[];

export const KEY_BRANDING_ASSET_ASSET_ID = 'asset_id' satisfies keyof BrandingAsset;
export const KEY_BRANDING_ASSET_ASSET_URL = 'asset_url' satisfies keyof BrandingAsset;
export const KEY_BRANDING_ASSET_CONTENT_TYPE = 'content_type' satisfies keyof BrandingAsset;
export const KEY_BRANDING_ASSET_SIZE_BYTES = 'size_bytes' satisfies keyof BrandingAsset;
export const KEY_BRANDING_ASSET_UPDATED_ON = 'updated_on' satisfies keyof BrandingAsset;

export const KEYS_BRANDING_ASSET = [
  KEY_BRANDING_ASSET_ASSET_ID,
  KEY_BRANDING_ASSET_ASSET_URL,
  KEY_BRANDING_ASSET_CONTENT_TYPE,
  KEY_BRANDING_ASSET_SIZE_BYTES,
  KEY_BRANDING_ASSET_UPDATED_ON,
] as const satisfies (keyof BrandingAsset)[];

export const KEY_BRANDING_DESIGN_ACTIONS_CAN_ACTIVATE = 'can_activate' satisfies keyof BrandingDesignActions;
export const KEY_BRANDING_DESIGN_ACTIONS_DOWNLOAD_FILENAME = 'download_filename' satisfies keyof BrandingDesignActions;
export const KEY_BRANDING_DESIGN_ACTIONS_WRITE = 'write' satisfies keyof BrandingDesignActions;

export const KEYS_BRANDING_DESIGN_ACTIONS = [
  KEY_BRANDING_DESIGN_ACTIONS_CAN_ACTIVATE,
  KEY_BRANDING_DESIGN_ACTIONS_DOWNLOAD_FILENAME,
  KEY_BRANDING_DESIGN_ACTIONS_WRITE,
] as const satisfies (keyof BrandingDesignActions)[];

export const KEY_BRANDING_DESIGN_CONTEXT_CONTEXT_ID = 'context_id' satisfies keyof BrandingDesignContext;
export const KEY_BRANDING_DESIGN_CONTEXT_CONVERSATION_ID = 'conversation_id' satisfies keyof BrandingDesignContext;
export const KEY_BRANDING_DESIGN_CONTEXT_CREATED_AT = 'created_at' satisfies keyof BrandingDesignContext;
export const KEY_BRANDING_DESIGN_CONTEXT_KIND = 'kind' satisfies keyof BrandingDesignContext;
export const KEY_BRANDING_DESIGN_CONTEXT_ORGANIZATION_ID = 'organization_id' satisfies keyof BrandingDesignContext;
export const KEY_BRANDING_DESIGN_CONTEXT_PAYLOAD = 'payload' satisfies keyof BrandingDesignContext;
export const KEY_BRANDING_DESIGN_CONTEXT_USER_ID = 'user_id' satisfies keyof BrandingDesignContext;

export const KEYS_BRANDING_DESIGN_CONTEXT = [
  KEY_BRANDING_DESIGN_CONTEXT_CONTEXT_ID,
  KEY_BRANDING_DESIGN_CONTEXT_CONVERSATION_ID,
  KEY_BRANDING_DESIGN_CONTEXT_CREATED_AT,
  KEY_BRANDING_DESIGN_CONTEXT_KIND,
  KEY_BRANDING_DESIGN_CONTEXT_ORGANIZATION_ID,
  KEY_BRANDING_DESIGN_CONTEXT_PAYLOAD,
  KEY_BRANDING_DESIGN_CONTEXT_USER_ID,
] as const satisfies (keyof BrandingDesignContext)[];

export const KEY_BRANDING_DESIGN_CONTEXT_PAYLOAD_ACTIONS = 'actions' satisfies keyof BrandingDesignContextPayload;
export const KEY_BRANDING_DESIGN_CONTEXT_PAYLOAD_DIFF = 'diff' satisfies keyof BrandingDesignContextPayload;
export const KEY_BRANDING_DESIGN_CONTEXT_PAYLOAD_RESULTS = 'results' satisfies keyof BrandingDesignContextPayload;
export const KEY_BRANDING_DESIGN_CONTEXT_PAYLOAD_SOURCE = 'source' satisfies keyof BrandingDesignContextPayload;

export const KEYS_BRANDING_DESIGN_CONTEXT_PAYLOAD = [
  KEY_BRANDING_DESIGN_CONTEXT_PAYLOAD_ACTIONS,
  KEY_BRANDING_DESIGN_CONTEXT_PAYLOAD_DIFF,
  KEY_BRANDING_DESIGN_CONTEXT_PAYLOAD_RESULTS,
  KEY_BRANDING_DESIGN_CONTEXT_PAYLOAD_SOURCE,
] as const satisfies (keyof BrandingDesignContextPayload)[];

export const KEY_BRANDING_DESIGN_DIFF_CHANGED_PATHS = 'changed_paths' satisfies keyof BrandingDesignDiff;
export const KEY_BRANDING_DESIGN_DIFF_MERGED_WITH_CURRENT = 'merged_with_current' satisfies keyof BrandingDesignDiff;

export const KEYS_BRANDING_DESIGN_DIFF = [
  KEY_BRANDING_DESIGN_DIFF_CHANGED_PATHS,
  KEY_BRANDING_DESIGN_DIFF_MERGED_WITH_CURRENT,
] as const satisfies (keyof BrandingDesignDiff)[];

export const KEY_BRANDING_DESIGN_PREVIEW_DARK_STRATEGY = 'dark_strategy' satisfies keyof BrandingDesignPreview;
export const KEY_BRANDING_DESIGN_PREVIEW_FONT_FAMILY = 'font_family' satisfies keyof BrandingDesignPreview;
export const KEY_BRANDING_DESIGN_PREVIEW_MOOD = 'mood' satisfies keyof BrandingDesignPreview;
export const KEY_BRANDING_DESIGN_PREVIEW_NEUTRAL_TINT = 'neutral_tint' satisfies keyof BrandingDesignPreview;
export const KEY_BRANDING_DESIGN_PREVIEW_PRESET_BASE = 'preset_base' satisfies keyof BrandingDesignPreview;
export const KEY_BRANDING_DESIGN_PREVIEW_PRIMARY_COLOR = 'primary_color' satisfies keyof BrandingDesignPreview;
export const KEY_BRANDING_DESIGN_PREVIEW_RADIUS_REM = 'radius_rem' satisfies keyof BrandingDesignPreview;
export const KEY_BRANDING_DESIGN_PREVIEW_RECOLOR_PRESET = 'recolor_preset' satisfies keyof BrandingDesignPreview;
export const KEY_BRANDING_DESIGN_PREVIEW_SWATCHES = 'swatches' satisfies keyof BrandingDesignPreview;

export const KEYS_BRANDING_DESIGN_PREVIEW = [
  KEY_BRANDING_DESIGN_PREVIEW_DARK_STRATEGY,
  KEY_BRANDING_DESIGN_PREVIEW_FONT_FAMILY,
  KEY_BRANDING_DESIGN_PREVIEW_MOOD,
  KEY_BRANDING_DESIGN_PREVIEW_NEUTRAL_TINT,
  KEY_BRANDING_DESIGN_PREVIEW_PRESET_BASE,
  KEY_BRANDING_DESIGN_PREVIEW_PRIMARY_COLOR,
  KEY_BRANDING_DESIGN_PREVIEW_RADIUS_REM,
  KEY_BRANDING_DESIGN_PREVIEW_RECOLOR_PRESET,
  KEY_BRANDING_DESIGN_PREVIEW_SWATCHES,
] as const satisfies (keyof BrandingDesignPreview)[];

export const KEY_BRANDING_DESIGN_SOURCE_KIND = 'kind' satisfies keyof BrandingDesignSource;
export const KEY_BRANDING_DESIGN_SOURCE_LOGO_ASSET_URL = 'logo_asset_url' satisfies keyof BrandingDesignSource;
export const KEY_BRANDING_DESIGN_SOURCE_PRESET_ID = 'preset_id' satisfies keyof BrandingDesignSource;
export const KEY_BRANDING_DESIGN_SOURCE_SIGNALS = 'signals' satisfies keyof BrandingDesignSource;
export const KEY_BRANDING_DESIGN_SOURCE_URL = 'url' satisfies keyof BrandingDesignSource;

export const KEYS_BRANDING_DESIGN_SOURCE = [
  KEY_BRANDING_DESIGN_SOURCE_KIND,
  KEY_BRANDING_DESIGN_SOURCE_LOGO_ASSET_URL,
  KEY_BRANDING_DESIGN_SOURCE_PRESET_ID,
  KEY_BRANDING_DESIGN_SOURCE_SIGNALS,
  KEY_BRANDING_DESIGN_SOURCE_URL,
] as const satisfies (keyof BrandingDesignSource)[];

export const KEY_BRANDING_DESIGN_SWATCHES_DARK = 'dark' satisfies keyof BrandingDesignSwatches;
export const KEY_BRANDING_DESIGN_SWATCHES_LIGHT = 'light' satisfies keyof BrandingDesignSwatches;

export const KEYS_BRANDING_DESIGN_SWATCHES = [
  KEY_BRANDING_DESIGN_SWATCHES_DARK,
  KEY_BRANDING_DESIGN_SWATCHES_LIGHT,
] as const satisfies (keyof BrandingDesignSwatches)[];

export const KEY_BRANDING_DESIGN_VARIANT_DOCUMENT = 'document' satisfies keyof BrandingDesignVariant;
export const KEY_BRANDING_DESIGN_VARIANT_PREVIEW = 'preview' satisfies keyof BrandingDesignVariant;
export const KEY_BRANDING_DESIGN_VARIANT_VARIANT_ID = 'variant_id' satisfies keyof BrandingDesignVariant;

export const KEYS_BRANDING_DESIGN_VARIANT = [
  KEY_BRANDING_DESIGN_VARIANT_DOCUMENT,
  KEY_BRANDING_DESIGN_VARIANT_PREVIEW,
  KEY_BRANDING_DESIGN_VARIANT_VARIANT_ID,
] as const satisfies (keyof BrandingDesignVariant)[];

export const KEY_BRANDING_DESIGN_WRITE_METHOD = 'method' satisfies keyof BrandingDesignWrite;
export const KEY_BRANDING_DESIGN_WRITE_PATH = 'path' satisfies keyof BrandingDesignWrite;
export const KEY_BRANDING_DESIGN_WRITE_PERMISSION = 'permission' satisfies keyof BrandingDesignWrite;

export const KEYS_BRANDING_DESIGN_WRITE = [
  KEY_BRANDING_DESIGN_WRITE_METHOD,
  KEY_BRANDING_DESIGN_WRITE_PATH,
  KEY_BRANDING_DESIGN_WRITE_PERMISSION,
] as const satisfies (keyof BrandingDesignWrite)[];

export const KEY_BRANDING_DOCUMENT_AUTH = 'auth' satisfies keyof BrandingDocument;
export const KEY_BRANDING_DOCUMENT_BRAND = 'brand' satisfies keyof BrandingDocument;
export const KEY_BRANDING_DOCUMENT_CONTENT = 'content' satisfies keyof BrandingDocument;
export const KEY_BRANDING_DOCUMENT_THEME = 'theme' satisfies keyof BrandingDocument;
export const KEY_BRANDING_DOCUMENT_VERSION = 'version' satisfies keyof BrandingDocument;

export const KEYS_BRANDING_DOCUMENT = [
  KEY_BRANDING_DOCUMENT_AUTH,
  KEY_BRANDING_DOCUMENT_BRAND,
  KEY_BRANDING_DOCUMENT_CONTENT,
  KEY_BRANDING_DOCUMENT_THEME,
  KEY_BRANDING_DOCUMENT_VERSION,
] as const satisfies (keyof BrandingDocument)[];

export const KEY_BULK_OBJECT_CUSTOM_FIELD_CHANGES_ADD = 'add' satisfies keyof BulkObjectCustomFieldChanges;
export const KEY_BULK_OBJECT_CUSTOM_FIELD_CHANGES_OBJECTS = 'objects' satisfies keyof BulkObjectCustomFieldChanges;
export const KEY_BULK_OBJECT_CUSTOM_FIELD_CHANGES_REMOVE = 'remove' satisfies keyof BulkObjectCustomFieldChanges;

export const KEYS_BULK_OBJECT_CUSTOM_FIELD_CHANGES = [
  KEY_BULK_OBJECT_CUSTOM_FIELD_CHANGES_ADD,
  KEY_BULK_OBJECT_CUSTOM_FIELD_CHANGES_OBJECTS,
  KEY_BULK_OBJECT_CUSTOM_FIELD_CHANGES_REMOVE,
] as const satisfies (keyof BulkObjectCustomFieldChanges)[];

export const KEY_BULK_OBJECT_CUSTOM_FIELD_CHANGES_RESPONSE_RESULTS = 'results' satisfies keyof BulkObjectCustomFieldChangesResponse;
export const KEY_BULK_OBJECT_CUSTOM_FIELD_CHANGES_RESPONSE_UNRESOLVED = 'unresolved' satisfies keyof BulkObjectCustomFieldChangesResponse;

export const KEYS_BULK_OBJECT_CUSTOM_FIELD_CHANGES_RESPONSE = [
  KEY_BULK_OBJECT_CUSTOM_FIELD_CHANGES_RESPONSE_RESULTS,
  KEY_BULK_OBJECT_CUSTOM_FIELD_CHANGES_RESPONSE_UNRESOLVED,
] as const satisfies (keyof BulkObjectCustomFieldChangesResponse)[];

export const KEY_BULK_OBJECT_TAG_CHANGES_ADD = 'add' satisfies keyof BulkObjectTagChanges;
export const KEY_BULK_OBJECT_TAG_CHANGES_OBJECTS = 'objects' satisfies keyof BulkObjectTagChanges;
export const KEY_BULK_OBJECT_TAG_CHANGES_REMOVE = 'remove' satisfies keyof BulkObjectTagChanges;
export const KEY_BULK_OBJECT_TAG_CHANGES_REPLACE = 'replace' satisfies keyof BulkObjectTagChanges;
export const KEY_BULK_OBJECT_TAG_CHANGES_TYPE = 'type' satisfies keyof BulkObjectTagChanges;

export const KEYS_BULK_OBJECT_TAG_CHANGES = [
  KEY_BULK_OBJECT_TAG_CHANGES_ADD,
  KEY_BULK_OBJECT_TAG_CHANGES_OBJECTS,
  KEY_BULK_OBJECT_TAG_CHANGES_REMOVE,
  KEY_BULK_OBJECT_TAG_CHANGES_REPLACE,
  KEY_BULK_OBJECT_TAG_CHANGES_TYPE,
] as const satisfies (keyof BulkObjectTagChanges)[];

export const KEY_CALL_OPERATION_RESULT_CONTEXT_CONTEXT_ID = 'context_id' satisfies keyof CallOperationResultContext;
export const KEY_CALL_OPERATION_RESULT_CONTEXT_CONVERSATION_ID = 'conversation_id' satisfies keyof CallOperationResultContext;
export const KEY_CALL_OPERATION_RESULT_CONTEXT_CREATED_AT = 'created_at' satisfies keyof CallOperationResultContext;
export const KEY_CALL_OPERATION_RESULT_CONTEXT_KIND = 'kind' satisfies keyof CallOperationResultContext;
export const KEY_CALL_OPERATION_RESULT_CONTEXT_ORGANIZATION_ID = 'organization_id' satisfies keyof CallOperationResultContext;
export const KEY_CALL_OPERATION_RESULT_CONTEXT_PAYLOAD = 'payload' satisfies keyof CallOperationResultContext;
export const KEY_CALL_OPERATION_RESULT_CONTEXT_USER_ID = 'user_id' satisfies keyof CallOperationResultContext;

export const KEYS_CALL_OPERATION_RESULT_CONTEXT = [
  KEY_CALL_OPERATION_RESULT_CONTEXT_CONTEXT_ID,
  KEY_CALL_OPERATION_RESULT_CONTEXT_CONVERSATION_ID,
  KEY_CALL_OPERATION_RESULT_CONTEXT_CREATED_AT,
  KEY_CALL_OPERATION_RESULT_CONTEXT_KIND,
  KEY_CALL_OPERATION_RESULT_CONTEXT_ORGANIZATION_ID,
  KEY_CALL_OPERATION_RESULT_CONTEXT_PAYLOAD,
  KEY_CALL_OPERATION_RESULT_CONTEXT_USER_ID,
] as const satisfies (keyof CallOperationResultContext)[];

export const KEY_CENTRAL_NIC_CREDENTIAL_CREATE_CREDENTIALS = 'credentials' satisfies keyof CentralNicCredentialCreate;
export const KEY_CENTRAL_NIC_CREDENTIAL_CREATE_NAME = 'name' satisfies keyof CentralNicCredentialCreate;
export const KEY_CENTRAL_NIC_CREDENTIAL_CREATE_REGISTRAR = 'registrar' satisfies keyof CentralNicCredentialCreate;

export const KEYS_CENTRAL_NIC_CREDENTIAL_CREATE = [
  KEY_CENTRAL_NIC_CREDENTIAL_CREATE_CREDENTIALS,
  KEY_CENTRAL_NIC_CREDENTIAL_CREATE_NAME,
  KEY_CENTRAL_NIC_CREDENTIAL_CREATE_REGISTRAR,
] as const satisfies (keyof CentralNicCredentialCreate)[];

export const KEY_CENTRAL_NIC_CREDENTIAL_UPDATE_CREDENTIALS = 'credentials' satisfies keyof CentralNicCredentialUpdate;
export const KEY_CENTRAL_NIC_CREDENTIAL_UPDATE_REGISTRAR = 'registrar' satisfies keyof CentralNicCredentialUpdate;

export const KEYS_CENTRAL_NIC_CREDENTIAL_UPDATE = [
  KEY_CENTRAL_NIC_CREDENTIAL_UPDATE_CREDENTIALS,
  KEY_CENTRAL_NIC_CREDENTIAL_UPDATE_REGISTRAR,
] as const satisfies (keyof CentralNicCredentialUpdate)[];

export const KEY_CENTRAL_NIC_CREDENTIALS_PASSWORD = 'password' satisfies keyof CentralNicCredentials;
export const KEY_CENTRAL_NIC_CREDENTIALS_USERNAME = 'username' satisfies keyof CentralNicCredentials;

export const KEYS_CENTRAL_NIC_CREDENTIALS = [
  KEY_CENTRAL_NIC_CREDENTIALS_PASSWORD,
  KEY_CENTRAL_NIC_CREDENTIALS_USERNAME,
] as const satisfies (keyof CentralNicCredentials)[];

export const KEY_CLAIMS_NOTICE_CLAIMS = 'claims' satisfies keyof ClaimsNotice;
export const KEY_CLAIMS_NOTICE_CLAIMS_KEY = 'claims_key' satisfies keyof ClaimsNotice;
export const KEY_CLAIMS_NOTICE_CLAIMS_NOTICE_ACCEPTANCE_HASH = 'claims_notice_acceptance_hash' satisfies keyof ClaimsNotice;
export const KEY_CLAIMS_NOTICE_LABEL = 'label' satisfies keyof ClaimsNotice;
export const KEY_CLAIMS_NOTICE_NOTICE_FOOTER = 'notice_footer' satisfies keyof ClaimsNotice;
export const KEY_CLAIMS_NOTICE_NOTICE_FOOTER_URL = 'notice_footer_url' satisfies keyof ClaimsNotice;
export const KEY_CLAIMS_NOTICE_NOTICE_INTRO = 'notice_intro' satisfies keyof ClaimsNotice;
export const KEY_CLAIMS_NOTICE_NOTICE_NOT_EXACT_MATCH_INTRO = 'notice_not_exact_match_intro' satisfies keyof ClaimsNotice;
export const KEY_CLAIMS_NOTICE_NOTICE_TITLE = 'notice_title' satisfies keyof ClaimsNotice;
export const KEY_CLAIMS_NOTICE_RENDERED_HTML = 'rendered_html' satisfies keyof ClaimsNotice;

export const KEYS_CLAIMS_NOTICE = [
  KEY_CLAIMS_NOTICE_CLAIMS,
  KEY_CLAIMS_NOTICE_CLAIMS_KEY,
  KEY_CLAIMS_NOTICE_CLAIMS_NOTICE_ACCEPTANCE_HASH,
  KEY_CLAIMS_NOTICE_LABEL,
  KEY_CLAIMS_NOTICE_NOTICE_FOOTER,
  KEY_CLAIMS_NOTICE_NOTICE_FOOTER_URL,
  KEY_CLAIMS_NOTICE_NOTICE_INTRO,
  KEY_CLAIMS_NOTICE_NOTICE_NOT_EXACT_MATCH_INTRO,
  KEY_CLAIMS_NOTICE_NOTICE_TITLE,
  KEY_CLAIMS_NOTICE_RENDERED_HTML,
] as const satisfies (keyof ClaimsNotice)[];

export const KEY_CLAIMS_NOTICES_REQUEST_CLAIMS_KEYS = 'claims_keys' satisfies keyof ClaimsNoticesRequest;

export const KEYS_CLAIMS_NOTICES_REQUEST = [
  KEY_CLAIMS_NOTICES_REQUEST_CLAIMS_KEYS,
] as const satisfies (keyof ClaimsNoticesRequest)[];

export const KEY_CLAIMS_NOTICES_CLAIMS_NOTICES = 'claims_notices' satisfies keyof ClaimsNotices;

export const KEYS_CLAIMS_NOTICES = [
  KEY_CLAIMS_NOTICES_CLAIMS_NOTICES,
] as const satisfies (keyof ClaimsNotices)[];

export const KEY_CLEAR_VANITY_NAMESERVER_SET_DEFAULT_RES_CLEARED = 'cleared' satisfies keyof ClearVanityNameserverSetDefaultRes;

export const KEYS_CLEAR_VANITY_NAMESERVER_SET_DEFAULT_RES = [
  KEY_CLEAR_VANITY_NAMESERVER_SET_DEFAULT_RES_CLEARED,
] as const satisfies (keyof ClearVanityNameserverSetDefaultRes)[];

export const KEY_COMMAND_ERROR_CODE = 'code' satisfies keyof CommandError;
export const KEY_COMMAND_ERROR_ERROR = 'error' satisfies keyof CommandError;
export const KEY_COMMAND_ERROR_INDEX = 'index' satisfies keyof CommandError;
export const KEY_COMMAND_ERROR_INSTANCE_INDEX = 'instance_index' satisfies keyof CommandError;
export const KEY_COMMAND_ERROR_RESOURCE_KEY = 'resource_key' satisfies keyof CommandError;
export const KEY_COMMAND_ERROR_TYPE = 'type' satisfies keyof CommandError;

export const KEYS_COMMAND_ERROR = [
  KEY_COMMAND_ERROR_CODE,
  KEY_COMMAND_ERROR_ERROR,
  KEY_COMMAND_ERROR_INDEX,
  KEY_COMMAND_ERROR_INSTANCE_INDEX,
  KEY_COMMAND_ERROR_RESOURCE_KEY,
  KEY_COMMAND_ERROR_TYPE,
] as const satisfies (keyof CommandError)[];

export const KEY_COMMUNICATION_TIMEDELTA = 'timedelta' satisfies keyof Communication;
export const KEY_COMMUNICATION_TYPE = 'type' satisfies keyof Communication;

export const KEYS_COMMUNICATION = [
  KEY_COMMUNICATION_TIMEDELTA,
  KEY_COMMUNICATION_TYPE,
] as const satisfies (keyof Communication)[];

export const KEY_CONTACT_ADDRESS_SCORING_ADVICE = 'advice' satisfies keyof ContactAddressScoring;
export const KEY_CONTACT_ADDRESS_SCORING_COMPLETED_AT = 'completed_at' satisfies keyof ContactAddressScoring;
export const KEY_CONTACT_ADDRESS_SCORING_SCORE = 'score' satisfies keyof ContactAddressScoring;
export const KEY_CONTACT_ADDRESS_SCORING_STATUS = 'status' satisfies keyof ContactAddressScoring;

export const KEYS_CONTACT_ADDRESS_SCORING = [
  KEY_CONTACT_ADDRESS_SCORING_ADVICE,
  KEY_CONTACT_ADDRESS_SCORING_COMPLETED_AT,
  KEY_CONTACT_ADDRESS_SCORING_SCORE,
  KEY_CONTACT_ADDRESS_SCORING_STATUS,
] as const satisfies (keyof ContactAddressScoring)[];

export const KEY_CONTACT_ATTEST_REQ_ATTESTATIONS = 'attestations' satisfies keyof ContactAttestReq;

export const KEYS_CONTACT_ATTEST_REQ = [
  KEY_CONTACT_ATTEST_REQ_ATTESTATIONS,
] as const satisfies (keyof ContactAttestReq)[];

export const KEY_CONTACT_ATTEST_RES_VERIFICATIONS = 'verifications' satisfies keyof ContactAttestRes;

export const KEYS_CONTACT_ATTEST_RES = [
  KEY_CONTACT_ATTEST_RES_VERIFICATIONS,
] as const satisfies (keyof ContactAttestRes)[];

export const KEY_CONTACT_ATTEST_VERIFICATION_REQ_ATTESTATION_REFERENCE = 'attestation_reference' satisfies keyof ContactAttestVerificationReq;
export const KEY_CONTACT_ATTEST_VERIFICATION_REQ_CLAIM = 'claim' satisfies keyof ContactAttestVerificationReq;
export const KEY_CONTACT_ATTEST_VERIFICATION_REQ_EID = 'eid' satisfies keyof ContactAttestVerificationReq;
export const KEY_CONTACT_ATTEST_VERIFICATION_REQ_METHOD = 'method' satisfies keyof ContactAttestVerificationReq;
export const KEY_CONTACT_ATTEST_VERIFICATION_REQ_PROOF = 'proof' satisfies keyof ContactAttestVerificationReq;

export const KEYS_CONTACT_ATTEST_VERIFICATION_REQ = [
  KEY_CONTACT_ATTEST_VERIFICATION_REQ_ATTESTATION_REFERENCE,
  KEY_CONTACT_ATTEST_VERIFICATION_REQ_CLAIM,
  KEY_CONTACT_ATTEST_VERIFICATION_REQ_EID,
  KEY_CONTACT_ATTEST_VERIFICATION_REQ_METHOD,
  KEY_CONTACT_ATTEST_VERIFICATION_REQ_PROOF,
] as const satisfies (keyof ContactAttestVerificationReq)[];

export const KEY_CONTACT_ATTRIBUTE_DEFINITION_CONDITIONS = 'conditions' satisfies keyof ContactAttributeDefinition;
export const KEY_CONTACT_ATTRIBUTE_DEFINITION_CONTACT_ROLES = 'contact_roles' satisfies keyof ContactAttributeDefinition;
export const KEY_CONTACT_ATTRIBUTE_DEFINITION_KEY = 'key' satisfies keyof ContactAttributeDefinition;
export const KEY_CONTACT_ATTRIBUTE_DEFINITION_REQUIRED = 'required' satisfies keyof ContactAttributeDefinition;
export const KEY_CONTACT_ATTRIBUTE_DEFINITION_TYPE = 'type' satisfies keyof ContactAttributeDefinition;
export const KEY_CONTACT_ATTRIBUTE_DEFINITION_VALUES = 'values' satisfies keyof ContactAttributeDefinition;

export const KEYS_CONTACT_ATTRIBUTE_DEFINITION = [
  KEY_CONTACT_ATTRIBUTE_DEFINITION_CONDITIONS,
  KEY_CONTACT_ATTRIBUTE_DEFINITION_CONTACT_ROLES,
  KEY_CONTACT_ATTRIBUTE_DEFINITION_KEY,
  KEY_CONTACT_ATTRIBUTE_DEFINITION_REQUIRED,
  KEY_CONTACT_ATTRIBUTE_DEFINITION_TYPE,
  KEY_CONTACT_ATTRIBUTE_DEFINITION_VALUES,
] as const satisfies (keyof ContactAttributeDefinition)[];

export const KEY_CONTACT_ATTRIBUTE_LINK_DETAIL_ATTRIBUTES = 'attributes' satisfies keyof ContactAttributeLinkDetail;
export const KEY_CONTACT_ATTRIBUTE_LINK_DETAIL_CONTACT_ATTRIBUTE_SET_ID = 'contact_attribute_set_id' satisfies keyof ContactAttributeLinkDetail;
export const KEY_CONTACT_ATTRIBUTE_LINK_DETAIL_LABEL = 'label' satisfies keyof ContactAttributeLinkDetail;
export const KEY_CONTACT_ATTRIBUTE_LINK_DETAIL_TLD = 'tld' satisfies keyof ContactAttributeLinkDetail;

export const KEYS_CONTACT_ATTRIBUTE_LINK_DETAIL = [
  KEY_CONTACT_ATTRIBUTE_LINK_DETAIL_ATTRIBUTES,
  KEY_CONTACT_ATTRIBUTE_LINK_DETAIL_CONTACT_ATTRIBUTE_SET_ID,
  KEY_CONTACT_ATTRIBUTE_LINK_DETAIL_LABEL,
  KEY_CONTACT_ATTRIBUTE_LINK_DETAIL_TLD,
] as const satisfies (keyof ContactAttributeLinkDetail)[];

export const KEY_CONTACT_ATTRIBUTE_LINK_CONTACT_ATTRIBUTE_LINK_ID = 'contact_attribute_link_id' satisfies keyof ContactAttributeLink;
export const KEY_CONTACT_ATTRIBUTE_LINK_CONTACT_ATTRIBUTE_SET_ID = 'contact_attribute_set_id' satisfies keyof ContactAttributeLink;
export const KEY_CONTACT_ATTRIBUTE_LINK_CONTACT_ID = 'contact_id' satisfies keyof ContactAttributeLink;
export const KEY_CONTACT_ATTRIBUTE_LINK_CREATED_ON = 'created_on' satisfies keyof ContactAttributeLink;
export const KEY_CONTACT_ATTRIBUTE_LINK_TLD = 'tld' satisfies keyof ContactAttributeLink;

export const KEYS_CONTACT_ATTRIBUTE_LINK = [
  KEY_CONTACT_ATTRIBUTE_LINK_CONTACT_ATTRIBUTE_LINK_ID,
  KEY_CONTACT_ATTRIBUTE_LINK_CONTACT_ATTRIBUTE_SET_ID,
  KEY_CONTACT_ATTRIBUTE_LINK_CONTACT_ID,
  KEY_CONTACT_ATTRIBUTE_LINK_CREATED_ON,
  KEY_CONTACT_ATTRIBUTE_LINK_TLD,
] as const satisfies (keyof ContactAttributeLink)[];

export const KEY_CONTACT_ATTRIBUTE_SET_CREATE_ATTRIBUTES = 'attributes' satisfies keyof ContactAttributeSetCreate;
export const KEY_CONTACT_ATTRIBUTE_SET_CREATE_LABEL = 'label' satisfies keyof ContactAttributeSetCreate;
export const KEY_CONTACT_ATTRIBUTE_SET_CREATE_TLD = 'tld' satisfies keyof ContactAttributeSetCreate;

export const KEYS_CONTACT_ATTRIBUTE_SET_CREATE = [
  KEY_CONTACT_ATTRIBUTE_SET_CREATE_ATTRIBUTES,
  KEY_CONTACT_ATTRIBUTE_SET_CREATE_LABEL,
  KEY_CONTACT_ATTRIBUTE_SET_CREATE_TLD,
] as const satisfies (keyof ContactAttributeSetCreate)[];

export const KEY_CONTACT_ATTRIBUTE_SET_ATTRIBUTES = 'attributes' satisfies keyof ContactAttributeSet;
export const KEY_CONTACT_ATTRIBUTE_SET_CONTACT_ATTRIBUTE_SET_ID = 'contact_attribute_set_id' satisfies keyof ContactAttributeSet;
export const KEY_CONTACT_ATTRIBUTE_SET_CREATED_ON = 'created_on' satisfies keyof ContactAttributeSet;
export const KEY_CONTACT_ATTRIBUTE_SET_LABEL = 'label' satisfies keyof ContactAttributeSet;
export const KEY_CONTACT_ATTRIBUTE_SET_LINKED_CONTACTS = 'linked_contacts' satisfies keyof ContactAttributeSet;
export const KEY_CONTACT_ATTRIBUTE_SET_ORGANIZATION_ID = 'organization_id' satisfies keyof ContactAttributeSet;
export const KEY_CONTACT_ATTRIBUTE_SET_TLD = 'tld' satisfies keyof ContactAttributeSet;
export const KEY_CONTACT_ATTRIBUTE_SET_UPDATED_ON = 'updated_on' satisfies keyof ContactAttributeSet;

export const KEYS_CONTACT_ATTRIBUTE_SET = [
  KEY_CONTACT_ATTRIBUTE_SET_ATTRIBUTES,
  KEY_CONTACT_ATTRIBUTE_SET_CONTACT_ATTRIBUTE_SET_ID,
  KEY_CONTACT_ATTRIBUTE_SET_CREATED_ON,
  KEY_CONTACT_ATTRIBUTE_SET_LABEL,
  KEY_CONTACT_ATTRIBUTE_SET_LINKED_CONTACTS,
  KEY_CONTACT_ATTRIBUTE_SET_ORGANIZATION_ID,
  KEY_CONTACT_ATTRIBUTE_SET_TLD,
  KEY_CONTACT_ATTRIBUTE_SET_UPDATED_ON,
] as const satisfies (keyof ContactAttributeSet)[];

export const KEY_CONTACT_ATTRIBUTE_SET_UPDATE_LABEL = 'label' satisfies keyof ContactAttributeSetUpdate;

export const KEYS_CONTACT_ATTRIBUTE_SET_UPDATE = [
  KEY_CONTACT_ATTRIBUTE_SET_UPDATE_LABEL,
] as const satisfies (keyof ContactAttributeSetUpdate)[];

export const KEY_CONTACT_CONFIG_BASE_MAX = 'max' satisfies keyof ContactConfigBase;
export const KEY_CONTACT_CONFIG_BASE_MIN = 'min' satisfies keyof ContactConfigBase;
export const KEY_CONTACT_CONFIG_BASE_TYPE = 'type' satisfies keyof ContactConfigBase;

export const KEYS_CONTACT_CONFIG_BASE = [
  KEY_CONTACT_CONFIG_BASE_MAX,
  KEY_CONTACT_CONFIG_BASE_MIN,
  KEY_CONTACT_CONFIG_BASE_TYPE,
] as const satisfies (keyof ContactConfigBase)[];

export const KEY_CONTACT_CREATE_CITY = 'city' satisfies keyof ContactCreate;
export const KEY_CONTACT_CREATE_COUNTRY = 'country' satisfies keyof ContactCreate;
export const KEY_CONTACT_CREATE_DISCLOSE = 'disclose' satisfies keyof ContactCreate;
export const KEY_CONTACT_CREATE_EMAIL = 'email' satisfies keyof ContactCreate;
export const KEY_CONTACT_CREATE_FAX = 'fax' satisfies keyof ContactCreate;
export const KEY_CONTACT_CREATE_FIRST_NAME = 'first_name' satisfies keyof ContactCreate;
export const KEY_CONTACT_CREATE_LAST_NAME = 'last_name' satisfies keyof ContactCreate;
export const KEY_CONTACT_CREATE_ORG = 'org' satisfies keyof ContactCreate;
export const KEY_CONTACT_CREATE_PHONE = 'phone' satisfies keyof ContactCreate;
export const KEY_CONTACT_CREATE_POSTAL_CODE = 'postal_code' satisfies keyof ContactCreate;
export const KEY_CONTACT_CREATE_STATE = 'state' satisfies keyof ContactCreate;
export const KEY_CONTACT_CREATE_STREET = 'street' satisfies keyof ContactCreate;
export const KEY_CONTACT_CREATE_TITLE = 'title' satisfies keyof ContactCreate;

export const KEYS_CONTACT_CREATE = [
  KEY_CONTACT_CREATE_CITY,
  KEY_CONTACT_CREATE_COUNTRY,
  KEY_CONTACT_CREATE_DISCLOSE,
  KEY_CONTACT_CREATE_EMAIL,
  KEY_CONTACT_CREATE_FAX,
  KEY_CONTACT_CREATE_FIRST_NAME,
  KEY_CONTACT_CREATE_LAST_NAME,
  KEY_CONTACT_CREATE_ORG,
  KEY_CONTACT_CREATE_PHONE,
  KEY_CONTACT_CREATE_POSTAL_CODE,
  KEY_CONTACT_CREATE_STATE,
  KEY_CONTACT_CREATE_STREET,
  KEY_CONTACT_CREATE_TITLE,
] as const satisfies (keyof ContactCreate)[];

export const KEY_CONTACT_CREATE_BULK_COMMAND_COMMAND = 'command' satisfies keyof ContactCreateBulkCommand;
export const KEY_CONTACT_CREATE_BULK_COMMAND_IDEMPOTENCY_KEY = 'idempotency_key' satisfies keyof ContactCreateBulkCommand;
export const KEY_CONTACT_CREATE_BULK_COMMAND_PAYLOAD = 'payload' satisfies keyof ContactCreateBulkCommand;
export const KEY_CONTACT_CREATE_BULK_COMMAND_VERSION = 'version' satisfies keyof ContactCreateBulkCommand;

export const KEYS_CONTACT_CREATE_BULK_COMMAND = [
  KEY_CONTACT_CREATE_BULK_COMMAND_COMMAND,
  KEY_CONTACT_CREATE_BULK_COMMAND_IDEMPOTENCY_KEY,
  KEY_CONTACT_CREATE_BULK_COMMAND_PAYLOAD,
  KEY_CONTACT_CREATE_BULK_COMMAND_VERSION,
] as const satisfies (keyof ContactCreateBulkCommand)[];

export const KEY_CONTACT_CREATE_BULK_INSTANCE_CITY = 'city' satisfies keyof ContactCreateBulkInstance;
export const KEY_CONTACT_CREATE_BULK_INSTANCE_COUNTRY = 'country' satisfies keyof ContactCreateBulkInstance;
export const KEY_CONTACT_CREATE_BULK_INSTANCE_DISCLOSE = 'disclose' satisfies keyof ContactCreateBulkInstance;
export const KEY_CONTACT_CREATE_BULK_INSTANCE_EMAIL = 'email' satisfies keyof ContactCreateBulkInstance;
export const KEY_CONTACT_CREATE_BULK_INSTANCE_FAX = 'fax' satisfies keyof ContactCreateBulkInstance;
export const KEY_CONTACT_CREATE_BULK_INSTANCE_FIRST_NAME = 'first_name' satisfies keyof ContactCreateBulkInstance;
export const KEY_CONTACT_CREATE_BULK_INSTANCE_LAST_NAME = 'last_name' satisfies keyof ContactCreateBulkInstance;
export const KEY_CONTACT_CREATE_BULK_INSTANCE_ORG = 'org' satisfies keyof ContactCreateBulkInstance;
export const KEY_CONTACT_CREATE_BULK_INSTANCE_PHONE = 'phone' satisfies keyof ContactCreateBulkInstance;
export const KEY_CONTACT_CREATE_BULK_INSTANCE_POSTAL_CODE = 'postal_code' satisfies keyof ContactCreateBulkInstance;
export const KEY_CONTACT_CREATE_BULK_INSTANCE_STATE = 'state' satisfies keyof ContactCreateBulkInstance;
export const KEY_CONTACT_CREATE_BULK_INSTANCE_STREET = 'street' satisfies keyof ContactCreateBulkInstance;
export const KEY_CONTACT_CREATE_BULK_INSTANCE_TITLE = 'title' satisfies keyof ContactCreateBulkInstance;

export const KEYS_CONTACT_CREATE_BULK_INSTANCE = [
  KEY_CONTACT_CREATE_BULK_INSTANCE_CITY,
  KEY_CONTACT_CREATE_BULK_INSTANCE_COUNTRY,
  KEY_CONTACT_CREATE_BULK_INSTANCE_DISCLOSE,
  KEY_CONTACT_CREATE_BULK_INSTANCE_EMAIL,
  KEY_CONTACT_CREATE_BULK_INSTANCE_FAX,
  KEY_CONTACT_CREATE_BULK_INSTANCE_FIRST_NAME,
  KEY_CONTACT_CREATE_BULK_INSTANCE_LAST_NAME,
  KEY_CONTACT_CREATE_BULK_INSTANCE_ORG,
  KEY_CONTACT_CREATE_BULK_INSTANCE_PHONE,
  KEY_CONTACT_CREATE_BULK_INSTANCE_POSTAL_CODE,
  KEY_CONTACT_CREATE_BULK_INSTANCE_STATE,
  KEY_CONTACT_CREATE_BULK_INSTANCE_STREET,
  KEY_CONTACT_CREATE_BULK_INSTANCE_TITLE,
] as const satisfies (keyof ContactCreateBulkInstance)[];

export const KEY_CONTACT_CREATE_BULK_PAYLOAD_INSTANCES = 'instances' satisfies keyof ContactCreateBulkPayload;
export const KEY_CONTACT_CREATE_BULK_PAYLOAD_TEMPLATE = 'template' satisfies keyof ContactCreateBulkPayload;

export const KEYS_CONTACT_CREATE_BULK_PAYLOAD = [
  KEY_CONTACT_CREATE_BULK_PAYLOAD_INSTANCES,
  KEY_CONTACT_CREATE_BULK_PAYLOAD_TEMPLATE,
] as const satisfies (keyof ContactCreateBulkPayload)[];

export const KEY_CONTACT_CREATE_BULK_TEMPLATE_COUNTRY = 'country' satisfies keyof ContactCreateBulkTemplate;
export const KEY_CONTACT_CREATE_BULK_TEMPLATE_DISCLOSE = 'disclose' satisfies keyof ContactCreateBulkTemplate;
export const KEY_CONTACT_CREATE_BULK_TEMPLATE_ORG = 'org' satisfies keyof ContactCreateBulkTemplate;
export const KEY_CONTACT_CREATE_BULK_TEMPLATE_STATE = 'state' satisfies keyof ContactCreateBulkTemplate;
export const KEY_CONTACT_CREATE_BULK_TEMPLATE_TITLE = 'title' satisfies keyof ContactCreateBulkTemplate;

export const KEYS_CONTACT_CREATE_BULK_TEMPLATE = [
  KEY_CONTACT_CREATE_BULK_TEMPLATE_COUNTRY,
  KEY_CONTACT_CREATE_BULK_TEMPLATE_DISCLOSE,
  KEY_CONTACT_CREATE_BULK_TEMPLATE_ORG,
  KEY_CONTACT_CREATE_BULK_TEMPLATE_STATE,
  KEY_CONTACT_CREATE_BULK_TEMPLATE_TITLE,
] as const satisfies (keyof ContactCreateBulkTemplate)[];

export const KEY_CONTACT_CREATE_COMMAND_COMMAND = 'command' satisfies keyof ContactCreateCommand;
export const KEY_CONTACT_CREATE_COMMAND_IDEMPOTENCY_KEY = 'idempotency_key' satisfies keyof ContactCreateCommand;
export const KEY_CONTACT_CREATE_COMMAND_PAYLOAD = 'payload' satisfies keyof ContactCreateCommand;
export const KEY_CONTACT_CREATE_COMMAND_VERSION = 'version' satisfies keyof ContactCreateCommand;

export const KEYS_CONTACT_CREATE_COMMAND = [
  KEY_CONTACT_CREATE_COMMAND_COMMAND,
  KEY_CONTACT_CREATE_COMMAND_IDEMPOTENCY_KEY,
  KEY_CONTACT_CREATE_COMMAND_PAYLOAD,
  KEY_CONTACT_CREATE_COMMAND_VERSION,
] as const satisfies (keyof ContactCreateCommand)[];

export const KEY_CONTACT_CREATE_PAYLOAD_DATA_CITY = 'city' satisfies keyof ContactCreatePayloadData;
export const KEY_CONTACT_CREATE_PAYLOAD_DATA_COUNTRY = 'country' satisfies keyof ContactCreatePayloadData;
export const KEY_CONTACT_CREATE_PAYLOAD_DATA_DISCLOSE = 'disclose' satisfies keyof ContactCreatePayloadData;
export const KEY_CONTACT_CREATE_PAYLOAD_DATA_EMAIL = 'email' satisfies keyof ContactCreatePayloadData;
export const KEY_CONTACT_CREATE_PAYLOAD_DATA_FAX = 'fax' satisfies keyof ContactCreatePayloadData;
export const KEY_CONTACT_CREATE_PAYLOAD_DATA_FIRST_NAME = 'first_name' satisfies keyof ContactCreatePayloadData;
export const KEY_CONTACT_CREATE_PAYLOAD_DATA_LAST_NAME = 'last_name' satisfies keyof ContactCreatePayloadData;
export const KEY_CONTACT_CREATE_PAYLOAD_DATA_ORG = 'org' satisfies keyof ContactCreatePayloadData;
export const KEY_CONTACT_CREATE_PAYLOAD_DATA_PHONE = 'phone' satisfies keyof ContactCreatePayloadData;
export const KEY_CONTACT_CREATE_PAYLOAD_DATA_POSTAL_CODE = 'postal_code' satisfies keyof ContactCreatePayloadData;
export const KEY_CONTACT_CREATE_PAYLOAD_DATA_STATE = 'state' satisfies keyof ContactCreatePayloadData;
export const KEY_CONTACT_CREATE_PAYLOAD_DATA_STREET = 'street' satisfies keyof ContactCreatePayloadData;
export const KEY_CONTACT_CREATE_PAYLOAD_DATA_TITLE = 'title' satisfies keyof ContactCreatePayloadData;

export const KEYS_CONTACT_CREATE_PAYLOAD_DATA = [
  KEY_CONTACT_CREATE_PAYLOAD_DATA_CITY,
  KEY_CONTACT_CREATE_PAYLOAD_DATA_COUNTRY,
  KEY_CONTACT_CREATE_PAYLOAD_DATA_DISCLOSE,
  KEY_CONTACT_CREATE_PAYLOAD_DATA_EMAIL,
  KEY_CONTACT_CREATE_PAYLOAD_DATA_FAX,
  KEY_CONTACT_CREATE_PAYLOAD_DATA_FIRST_NAME,
  KEY_CONTACT_CREATE_PAYLOAD_DATA_LAST_NAME,
  KEY_CONTACT_CREATE_PAYLOAD_DATA_ORG,
  KEY_CONTACT_CREATE_PAYLOAD_DATA_PHONE,
  KEY_CONTACT_CREATE_PAYLOAD_DATA_POSTAL_CODE,
  KEY_CONTACT_CREATE_PAYLOAD_DATA_STATE,
  KEY_CONTACT_CREATE_PAYLOAD_DATA_STREET,
  KEY_CONTACT_CREATE_PAYLOAD_DATA_TITLE,
] as const satisfies (keyof ContactCreatePayloadData)[];

export const KEY_CONTACT_CREATE_WORKER_PAYLOAD_CONTACT = 'contact' satisfies keyof ContactCreateWorkerPayload;
export const KEY_CONTACT_CREATE_WORKER_PAYLOAD_OPERATION = 'operation' satisfies keyof ContactCreateWorkerPayload;
export const KEY_CONTACT_CREATE_WORKER_PAYLOAD_TYPE = 'type' satisfies keyof ContactCreateWorkerPayload;

export const KEYS_CONTACT_CREATE_WORKER_PAYLOAD = [
  KEY_CONTACT_CREATE_WORKER_PAYLOAD_CONTACT,
  KEY_CONTACT_CREATE_WORKER_PAYLOAD_OPERATION,
  KEY_CONTACT_CREATE_WORKER_PAYLOAD_TYPE,
] as const satisfies (keyof ContactCreateWorkerPayload)[];

export const KEY_CONTACT_CREATE_WORKER_RESULT_CONTACT_ID = 'contact_id' satisfies keyof ContactCreateWorkerResult;
export const KEY_CONTACT_CREATE_WORKER_RESULT_TYPE = 'type' satisfies keyof ContactCreateWorkerResult;

export const KEYS_CONTACT_CREATE_WORKER_RESULT = [
  KEY_CONTACT_CREATE_WORKER_RESULT_CONTACT_ID,
  KEY_CONTACT_CREATE_WORKER_RESULT_TYPE,
] as const satisfies (keyof ContactCreateWorkerResult)[];

export const KEY_CONTACT_HANDLE_ATTRIBUTES = 'attributes' satisfies keyof ContactHandle;
export const KEY_CONTACT_HANDLE_CONTACT_ID = 'contact_id' satisfies keyof ContactHandle;

export const KEYS_CONTACT_HANDLE = [
  KEY_CONTACT_HANDLE_ATTRIBUTES,
  KEY_CONTACT_HANDLE_CONTACT_ID,
] as const satisfies (keyof ContactHandle)[];

export const KEY_CONTACT_ADDRESS_SCORING = 'address_scoring' satisfies keyof Contact;
export const KEY_CONTACT_ATTRIBUTE_SETS = 'attribute_sets' satisfies keyof Contact;
export const KEY_CONTACT_CITY = 'city' satisfies keyof Contact;
export const KEY_CONTACT_COMPLETENESS = 'completeness' satisfies keyof Contact;
export const KEY_CONTACT_CONTACT_ID = 'contact_id' satisfies keyof Contact;
export const KEY_CONTACT_COUNTRY = 'country' satisfies keyof Contact;
export const KEY_CONTACT_CREATED_ON = 'created_on' satisfies keyof Contact;
export const KEY_CONTACT_DISCLOSE = 'disclose' satisfies keyof Contact;
export const KEY_CONTACT_EMAIL = 'email' satisfies keyof Contact;
export const KEY_CONTACT_FAX = 'fax' satisfies keyof Contact;
export const KEY_CONTACT_FIRST_NAME = 'first_name' satisfies keyof Contact;
export const KEY_CONTACT_INCOMPLETE_FIELDS = 'incomplete_fields' satisfies keyof Contact;
export const KEY_CONTACT_LAST_NAME = 'last_name' satisfies keyof Contact;
export const KEY_CONTACT_ORG = 'org' satisfies keyof Contact;
export const KEY_CONTACT_ORGANIZATION_ID = 'organization_id' satisfies keyof Contact;
export const KEY_CONTACT_PHONE = 'phone' satisfies keyof Contact;
export const KEY_CONTACT_POSTAL_CODE = 'postal_code' satisfies keyof Contact;
export const KEY_CONTACT_STATE = 'state' satisfies keyof Contact;
export const KEY_CONTACT_STATUS_TAGS = 'status_tags' satisfies keyof Contact;
export const KEY_CONTACT_STREET = 'street' satisfies keyof Contact;
export const KEY_CONTACT_TAGS = 'tags' satisfies keyof Contact;
export const KEY_CONTACT_TITLE = 'title' satisfies keyof Contact;

export const KEYS_CONTACT = [
  KEY_CONTACT_ADDRESS_SCORING,
  KEY_CONTACT_ATTRIBUTE_SETS,
  KEY_CONTACT_CITY,
  KEY_CONTACT_COMPLETENESS,
  KEY_CONTACT_CONTACT_ID,
  KEY_CONTACT_COUNTRY,
  KEY_CONTACT_CREATED_ON,
  KEY_CONTACT_DISCLOSE,
  KEY_CONTACT_EMAIL,
  KEY_CONTACT_FAX,
  KEY_CONTACT_FIRST_NAME,
  KEY_CONTACT_INCOMPLETE_FIELDS,
  KEY_CONTACT_LAST_NAME,
  KEY_CONTACT_ORG,
  KEY_CONTACT_ORGANIZATION_ID,
  KEY_CONTACT_PHONE,
  KEY_CONTACT_POSTAL_CODE,
  KEY_CONTACT_STATE,
  KEY_CONTACT_STATUS_TAGS,
  KEY_CONTACT_STREET,
  KEY_CONTACT_TAGS,
  KEY_CONTACT_TITLE,
] as const satisfies (keyof Contact)[];

export const KEY_CONTACT_STATUS_TAG_COLOR = 'color' satisfies keyof ContactStatusTag;
export const KEY_CONTACT_STATUS_TAG_DESCRIPTION = 'description' satisfies keyof ContactStatusTag;
export const KEY_CONTACT_STATUS_TAG_LABEL = 'label' satisfies keyof ContactStatusTag;
export const KEY_CONTACT_STATUS_TAG_TAG_TYPE = 'tag_type' satisfies keyof ContactStatusTag;

export const KEYS_CONTACT_STATUS_TAG = [
  KEY_CONTACT_STATUS_TAG_COLOR,
  KEY_CONTACT_STATUS_TAG_DESCRIPTION,
  KEY_CONTACT_STATUS_TAG_LABEL,
  KEY_CONTACT_STATUS_TAG_TAG_TYPE,
] as const satisfies (keyof ContactStatusTag)[];

export const KEY_CONTACT_VERIFICATION_API_CANCELED_ON = 'canceled_on' satisfies keyof ContactVerificationApi;
export const KEY_CONTACT_VERIFICATION_API_CONTACT_ID = 'contact_id' satisfies keyof ContactVerificationApi;
export const KEY_CONTACT_VERIFICATION_API_CONTACT_VERIFICATION_ID = 'contact_verification_id' satisfies keyof ContactVerificationApi;
export const KEY_CONTACT_VERIFICATION_API_CREATED_ON = 'created_on' satisfies keyof ContactVerificationApi;
export const KEY_CONTACT_VERIFICATION_API_STATUS = 'status' satisfies keyof ContactVerificationApi;
export const KEY_CONTACT_VERIFICATION_API_TOKEN = 'token' satisfies keyof ContactVerificationApi;
export const KEY_CONTACT_VERIFICATION_API_TYPE = 'type' satisfies keyof ContactVerificationApi;
export const KEY_CONTACT_VERIFICATION_API_UPDATED_ON = 'updated_on' satisfies keyof ContactVerificationApi;
export const KEY_CONTACT_VERIFICATION_API_VERIFIED_ON = 'verified_on' satisfies keyof ContactVerificationApi;

export const KEYS_CONTACT_VERIFICATION_API = [
  KEY_CONTACT_VERIFICATION_API_CANCELED_ON,
  KEY_CONTACT_VERIFICATION_API_CONTACT_ID,
  KEY_CONTACT_VERIFICATION_API_CONTACT_VERIFICATION_ID,
  KEY_CONTACT_VERIFICATION_API_CREATED_ON,
  KEY_CONTACT_VERIFICATION_API_STATUS,
  KEY_CONTACT_VERIFICATION_API_TOKEN,
  KEY_CONTACT_VERIFICATION_API_TYPE,
  KEY_CONTACT_VERIFICATION_API_UPDATED_ON,
  KEY_CONTACT_VERIFICATION_API_VERIFIED_ON,
] as const satisfies (keyof ContactVerificationApi)[];

export const KEY_CONTACT_VERIFICATION_CASE_CLAIMS = 'claims' satisfies keyof ContactVerificationCase;
export const KEY_CONTACT_VERIFICATION_CASE_CLOSE_REASON = 'close_reason' satisfies keyof ContactVerificationCase;
export const KEY_CONTACT_VERIFICATION_CASE_CLOSED_ON = 'closed_on' satisfies keyof ContactVerificationCase;
export const KEY_CONTACT_VERIFICATION_CASE_CONTACT_ID = 'contact_id' satisfies keyof ContactVerificationCase;
export const KEY_CONTACT_VERIFICATION_CASE_DEADLINES = 'deadlines' satisfies keyof ContactVerificationCase;
export const KEY_CONTACT_VERIFICATION_CASE_DOMAIN_ID = 'domain_id' satisfies keyof ContactVerificationCase;
export const KEY_CONTACT_VERIFICATION_CASE_DOMAIN_NAME = 'domain_name' satisfies keyof ContactVerificationCase;
export const KEY_CONTACT_VERIFICATION_CASE_LAST_REMINDER_SENT_ON = 'last_reminder_sent_on' satisfies keyof ContactVerificationCase;
export const KEY_CONTACT_VERIFICATION_CASE_OPENED_ON = 'opened_on' satisfies keyof ContactVerificationCase;
export const KEY_CONTACT_VERIFICATION_CASE_REMINDERS_SENT = 'reminders_sent' satisfies keyof ContactVerificationCase;
export const KEY_CONTACT_VERIFICATION_CASE_RESOLUTION = 'resolution' satisfies keyof ContactVerificationCase;
export const KEY_CONTACT_VERIFICATION_CASE_SOURCE = 'source' satisfies keyof ContactVerificationCase;
export const KEY_CONTACT_VERIFICATION_CASE_STATUS = 'status' satisfies keyof ContactVerificationCase;
export const KEY_CONTACT_VERIFICATION_CASE_TRIGGER = 'trigger' satisfies keyof ContactVerificationCase;
export const KEY_CONTACT_VERIFICATION_CASE_VERIFICATION_ID = 'verification_id' satisfies keyof ContactVerificationCase;
export const KEY_CONTACT_VERIFICATION_CASE_VERIFICATION_URL = 'verification_url' satisfies keyof ContactVerificationCase;

export const KEYS_CONTACT_VERIFICATION_CASE = [
  KEY_CONTACT_VERIFICATION_CASE_CLAIMS,
  KEY_CONTACT_VERIFICATION_CASE_CLOSE_REASON,
  KEY_CONTACT_VERIFICATION_CASE_CLOSED_ON,
  KEY_CONTACT_VERIFICATION_CASE_CONTACT_ID,
  KEY_CONTACT_VERIFICATION_CASE_DEADLINES,
  KEY_CONTACT_VERIFICATION_CASE_DOMAIN_ID,
  KEY_CONTACT_VERIFICATION_CASE_DOMAIN_NAME,
  KEY_CONTACT_VERIFICATION_CASE_LAST_REMINDER_SENT_ON,
  KEY_CONTACT_VERIFICATION_CASE_OPENED_ON,
  KEY_CONTACT_VERIFICATION_CASE_REMINDERS_SENT,
  KEY_CONTACT_VERIFICATION_CASE_RESOLUTION,
  KEY_CONTACT_VERIFICATION_CASE_SOURCE,
  KEY_CONTACT_VERIFICATION_CASE_STATUS,
  KEY_CONTACT_VERIFICATION_CASE_TRIGGER,
  KEY_CONTACT_VERIFICATION_CASE_VERIFICATION_ID,
  KEY_CONTACT_VERIFICATION_CASE_VERIFICATION_URL,
] as const satisfies (keyof ContactVerificationCase)[];

export const KEY_CONTACT_VERIFICATION_EID_INFORMATION_EID_SCHEME = 'eid_scheme' satisfies keyof ContactVerificationEidInformation;
export const KEY_CONTACT_VERIFICATION_EID_INFORMATION_LEVEL_OF_ASSURANCE = 'level_of_assurance' satisfies keyof ContactVerificationEidInformation;

export const KEYS_CONTACT_VERIFICATION_EID_INFORMATION = [
  KEY_CONTACT_VERIFICATION_EID_INFORMATION_EID_SCHEME,
  KEY_CONTACT_VERIFICATION_EID_INFORMATION_LEVEL_OF_ASSURANCE,
] as const satisfies (keyof ContactVerificationEidInformation)[];

export const KEY_CONTACT_VERIFICATION_EMAIL_CANCELED_ON = 'canceled_on' satisfies keyof ContactVerificationEmail;
export const KEY_CONTACT_VERIFICATION_EMAIL_CONTACT_ID = 'contact_id' satisfies keyof ContactVerificationEmail;
export const KEY_CONTACT_VERIFICATION_EMAIL_CONTACT_VERIFICATION_ID = 'contact_verification_id' satisfies keyof ContactVerificationEmail;
export const KEY_CONTACT_VERIFICATION_EMAIL_CREATED_ON = 'created_on' satisfies keyof ContactVerificationEmail;
export const KEY_CONTACT_VERIFICATION_EMAIL_STATUS = 'status' satisfies keyof ContactVerificationEmail;
export const KEY_CONTACT_VERIFICATION_EMAIL_TYPE = 'type' satisfies keyof ContactVerificationEmail;
export const KEY_CONTACT_VERIFICATION_EMAIL_UPDATED_ON = 'updated_on' satisfies keyof ContactVerificationEmail;
export const KEY_CONTACT_VERIFICATION_EMAIL_VERIFIED_ON = 'verified_on' satisfies keyof ContactVerificationEmail;

export const KEYS_CONTACT_VERIFICATION_EMAIL = [
  KEY_CONTACT_VERIFICATION_EMAIL_CANCELED_ON,
  KEY_CONTACT_VERIFICATION_EMAIL_CONTACT_ID,
  KEY_CONTACT_VERIFICATION_EMAIL_CONTACT_VERIFICATION_ID,
  KEY_CONTACT_VERIFICATION_EMAIL_CREATED_ON,
  KEY_CONTACT_VERIFICATION_EMAIL_STATUS,
  KEY_CONTACT_VERIFICATION_EMAIL_TYPE,
  KEY_CONTACT_VERIFICATION_EMAIL_UPDATED_ON,
  KEY_CONTACT_VERIFICATION_EMAIL_VERIFIED_ON,
] as const satisfies (keyof ContactVerificationEmail)[];

export const KEY_CONTACT_VERIFICATION_CANCELED_ON = 'canceled_on' satisfies keyof ContactVerification;
export const KEY_CONTACT_VERIFICATION_CONTACT_ID = 'contact_id' satisfies keyof ContactVerification;
export const KEY_CONTACT_VERIFICATION_CONTACT_VERIFICATION_ID = 'contact_verification_id' satisfies keyof ContactVerification;
export const KEY_CONTACT_VERIFICATION_CREATED_ON = 'created_on' satisfies keyof ContactVerification;
export const KEY_CONTACT_VERIFICATION_STATUS = 'status' satisfies keyof ContactVerification;
export const KEY_CONTACT_VERIFICATION_TYPE = 'type' satisfies keyof ContactVerification;
export const KEY_CONTACT_VERIFICATION_UPDATED_ON = 'updated_on' satisfies keyof ContactVerification;
export const KEY_CONTACT_VERIFICATION_VERIFIED_ON = 'verified_on' satisfies keyof ContactVerification;

export const KEYS_CONTACT_VERIFICATION = [
  KEY_CONTACT_VERIFICATION_CANCELED_ON,
  KEY_CONTACT_VERIFICATION_CONTACT_ID,
  KEY_CONTACT_VERIFICATION_CONTACT_VERIFICATION_ID,
  KEY_CONTACT_VERIFICATION_CREATED_ON,
  KEY_CONTACT_VERIFICATION_STATUS,
  KEY_CONTACT_VERIFICATION_TYPE,
  KEY_CONTACT_VERIFICATION_UPDATED_ON,
  KEY_CONTACT_VERIFICATION_VERIFIED_ON,
] as const satisfies (keyof ContactVerification)[];

export const KEY_CONTACT_VERIFICATION_STATUS_ATTESTATION_REFERENCE = 'attestation_reference' satisfies keyof ContactVerificationStatus;
export const KEY_CONTACT_VERIFICATION_STATUS_CLAIM = 'claim' satisfies keyof ContactVerificationStatus;
export const KEY_CONTACT_VERIFICATION_STATUS_EID = 'eid' satisfies keyof ContactVerificationStatus;
export const KEY_CONTACT_VERIFICATION_STATUS_EXPIRES_ON = 'expires_on' satisfies keyof ContactVerificationStatus;
export const KEY_CONTACT_VERIFICATION_STATUS_METHOD = 'method' satisfies keyof ContactVerificationStatus;
export const KEY_CONTACT_VERIFICATION_STATUS_PROOF = 'proof' satisfies keyof ContactVerificationStatus;
export const KEY_CONTACT_VERIFICATION_STATUS_STATE = 'state' satisfies keyof ContactVerificationStatus;
export const KEY_CONTACT_VERIFICATION_STATUS_VERIFIED_ON = 'verified_on' satisfies keyof ContactVerificationStatus;

export const KEYS_CONTACT_VERIFICATION_STATUS = [
  KEY_CONTACT_VERIFICATION_STATUS_ATTESTATION_REFERENCE,
  KEY_CONTACT_VERIFICATION_STATUS_CLAIM,
  KEY_CONTACT_VERIFICATION_STATUS_EID,
  KEY_CONTACT_VERIFICATION_STATUS_EXPIRES_ON,
  KEY_CONTACT_VERIFICATION_STATUS_METHOD,
  KEY_CONTACT_VERIFICATION_STATUS_PROOF,
  KEY_CONTACT_VERIFICATION_STATUS_STATE,
  KEY_CONTACT_VERIFICATION_STATUS_VERIFIED_ON,
] as const satisfies (keyof ContactVerificationStatus)[];

export const KEY_CONTACTS_BASE_AUTHINFO_REQUIRED = 'authinfo_required' satisfies keyof ContactsBase;
export const KEY_CONTACTS_BASE_AUTHINFO_SUPPORTED = 'authinfo_supported' satisfies keyof ContactsBase;
export const KEY_CONTACTS_BASE_IS_THICK = 'is_thick' satisfies keyof ContactsBase;
export const KEY_CONTACTS_BASE_POSSIBLE_ATTRIBUTES = 'possible_attributes' satisfies keyof ContactsBase;
export const KEY_CONTACTS_BASE_PRIVACY_PROXY = 'privacy_proxy' satisfies keyof ContactsBase;
export const KEY_CONTACTS_BASE_REGISTRANT_CHANGE = 'registrant_change' satisfies keyof ContactsBase;
export const KEY_CONTACTS_BASE_REGISTRANT_CHANGE_POLICY = 'registrant_change_policy' satisfies keyof ContactsBase;
export const KEY_CONTACTS_BASE_SUPPORT_CHECK = 'support_check' satisfies keyof ContactsBase;
export const KEY_CONTACTS_BASE_SUPPORT_CLIENT_CONTACT_ID = 'support_client_contact_id' satisfies keyof ContactsBase;
export const KEY_CONTACTS_BASE_SUPPORT_TRANSFER = 'support_transfer' satisfies keyof ContactsBase;
export const KEY_CONTACTS_BASE_SUPPORTED_POSTAL_TYPES = 'supported_postal_types' satisfies keyof ContactsBase;
export const KEY_CONTACTS_BASE_SUPPORTED_ROLES = 'supported_roles' satisfies keyof ContactsBase;
export const KEY_CONTACTS_BASE_TRANSFER_SUPPORTED_ROLES = 'transfer_supported_roles' satisfies keyof ContactsBase;
export const KEY_CONTACTS_BASE_UPDATE_SUPPORTED_ROLES = 'update_supported_roles' satisfies keyof ContactsBase;

export const KEYS_CONTACTS_BASE = [
  KEY_CONTACTS_BASE_AUTHINFO_REQUIRED,
  KEY_CONTACTS_BASE_AUTHINFO_SUPPORTED,
  KEY_CONTACTS_BASE_IS_THICK,
  KEY_CONTACTS_BASE_POSSIBLE_ATTRIBUTES,
  KEY_CONTACTS_BASE_PRIVACY_PROXY,
  KEY_CONTACTS_BASE_REGISTRANT_CHANGE,
  KEY_CONTACTS_BASE_REGISTRANT_CHANGE_POLICY,
  KEY_CONTACTS_BASE_SUPPORT_CHECK,
  KEY_CONTACTS_BASE_SUPPORT_CLIENT_CONTACT_ID,
  KEY_CONTACTS_BASE_SUPPORT_TRANSFER,
  KEY_CONTACTS_BASE_SUPPORTED_POSTAL_TYPES,
  KEY_CONTACTS_BASE_SUPPORTED_ROLES,
  KEY_CONTACTS_BASE_TRANSFER_SUPPORTED_ROLES,
  KEY_CONTACTS_BASE_UPDATE_SUPPORTED_ROLES,
] as const satisfies (keyof ContactsBase)[];

export const KEY_CONTACTS_CONTEXT_CONTEXT_ID = 'context_id' satisfies keyof ContactsContext;
export const KEY_CONTACTS_CONTEXT_CONVERSATION_ID = 'conversation_id' satisfies keyof ContactsContext;
export const KEY_CONTACTS_CONTEXT_CREATED_AT = 'created_at' satisfies keyof ContactsContext;
export const KEY_CONTACTS_CONTEXT_KIND = 'kind' satisfies keyof ContactsContext;
export const KEY_CONTACTS_CONTEXT_ORGANIZATION_ID = 'organization_id' satisfies keyof ContactsContext;
export const KEY_CONTACTS_CONTEXT_PAYLOAD = 'payload' satisfies keyof ContactsContext;
export const KEY_CONTACTS_CONTEXT_USER_ID = 'user_id' satisfies keyof ContactsContext;

export const KEYS_CONTACTS_CONTEXT = [
  KEY_CONTACTS_CONTEXT_CONTEXT_ID,
  KEY_CONTACTS_CONTEXT_CONVERSATION_ID,
  KEY_CONTACTS_CONTEXT_CREATED_AT,
  KEY_CONTACTS_CONTEXT_KIND,
  KEY_CONTACTS_CONTEXT_ORGANIZATION_ID,
  KEY_CONTACTS_CONTEXT_PAYLOAD,
  KEY_CONTACTS_CONTEXT_USER_ID,
] as const satisfies (keyof ContactsContext)[];

export const KEY_CONTACTS_CONTEXT_CREATE_KIND = 'kind' satisfies keyof ContactsContextCreate;
export const KEY_CONTACTS_CONTEXT_CREATE_PAYLOAD = 'payload' satisfies keyof ContactsContextCreate;

export const KEYS_CONTACTS_CONTEXT_CREATE = [
  KEY_CONTACTS_CONTEXT_CREATE_KIND,
  KEY_CONTACTS_CONTEXT_CREATE_PAYLOAD,
] as const satisfies (keyof ContactsContextCreate)[];

export const KEY_CONTENT_EMAIL_BLOCKS = 'email_blocks' satisfies keyof Content;
export const KEY_CONTENT_FOOTER = 'footer' satisfies keyof Content;
export const KEY_CONTENT_LEGAL = 'legal' satisfies keyof Content;
export const KEY_CONTENT_SIGNATURE = 'signature' satisfies keyof Content;
export const KEY_CONTENT_SUPPORT = 'support' satisfies keyof Content;

export const KEYS_CONTENT = [
  KEY_CONTENT_EMAIL_BLOCKS,
  KEY_CONTENT_FOOTER,
  KEY_CONTENT_LEGAL,
  KEY_CONTENT_SIGNATURE,
  KEY_CONTENT_SUPPORT,
] as const satisfies (keyof Content)[];

export const KEY_CONTEXT_LIST_PAGINATION = 'pagination' satisfies keyof ContextList;
export const KEY_CONTEXT_LIST_RESULTS = 'results' satisfies keyof ContextList;

export const KEYS_CONTEXT_LIST = [
  KEY_CONTEXT_LIST_PAGINATION,
  KEY_CONTEXT_LIST_RESULTS,
] as const satisfies (keyof ContextList)[];

export const KEY_CONTEXT_META_PROCESSING_TIME_MS = 'processing_time_ms' satisfies keyof ContextMeta;
export const KEY_CONTEXT_META_TOTAL = 'total' satisfies keyof ContextMeta;

export const KEYS_CONTEXT_META = [
  KEY_CONTEXT_META_PROCESSING_TIME_MS,
  KEY_CONTEXT_META_TOTAL,
] as const satisfies (keyof ContextMeta)[];

export const KEY_CONVERSATION_CONVERSATION_ID = 'conversation_id' satisfies keyof Conversation;
export const KEY_CONVERSATION_CREATED_AT = 'created_at' satisfies keyof Conversation;
export const KEY_CONVERSATION_LAST_MESSAGE_AT = 'last_message_at' satisfies keyof Conversation;
export const KEY_CONVERSATION_MESSAGE_COUNT = 'message_count' satisfies keyof Conversation;
export const KEY_CONVERSATION_METADATA = 'metadata' satisfies keyof Conversation;
export const KEY_CONVERSATION_ORGANIZATION_ID = 'organization_id' satisfies keyof Conversation;
export const KEY_CONVERSATION_SUMMARY = 'summary' satisfies keyof Conversation;
export const KEY_CONVERSATION_TITLE = 'title' satisfies keyof Conversation;
export const KEY_CONVERSATION_UPDATED_AT = 'updated_at' satisfies keyof Conversation;
export const KEY_CONVERSATION_USER_ID = 'user_id' satisfies keyof Conversation;

export const KEYS_CONVERSATION = [
  KEY_CONVERSATION_CONVERSATION_ID,
  KEY_CONVERSATION_CREATED_AT,
  KEY_CONVERSATION_LAST_MESSAGE_AT,
  KEY_CONVERSATION_MESSAGE_COUNT,
  KEY_CONVERSATION_METADATA,
  KEY_CONVERSATION_ORGANIZATION_ID,
  KEY_CONVERSATION_SUMMARY,
  KEY_CONVERSATION_TITLE,
  KEY_CONVERSATION_UPDATED_AT,
  KEY_CONVERSATION_USER_ID,
] as const satisfies (keyof Conversation)[];

export const KEY_CONVERSATION_CREATE_REQUEST_METADATA = 'metadata' satisfies keyof ConversationCreateRequest;
export const KEY_CONVERSATION_CREATE_REQUEST_TITLE = 'title' satisfies keyof ConversationCreateRequest;

export const KEYS_CONVERSATION_CREATE_REQUEST = [
  KEY_CONVERSATION_CREATE_REQUEST_METADATA,
  KEY_CONVERSATION_CREATE_REQUEST_TITLE,
] as const satisfies (keyof ConversationCreateRequest)[];

export const KEY_CONVERSATION_LIST_PAGINATION = 'pagination' satisfies keyof ConversationList;
export const KEY_CONVERSATION_LIST_RESULTS = 'results' satisfies keyof ConversationList;

export const KEYS_CONVERSATION_LIST = [
  KEY_CONVERSATION_LIST_PAGINATION,
  KEY_CONVERSATION_LIST_RESULTS,
] as const satisfies (keyof ConversationList)[];

export const KEY_CONVERSATION_PATCH_REQUEST_METADATA = 'metadata' satisfies keyof ConversationPatchRequest;
export const KEY_CONVERSATION_PATCH_REQUEST_TITLE = 'title' satisfies keyof ConversationPatchRequest;

export const KEYS_CONVERSATION_PATCH_REQUEST = [
  KEY_CONVERSATION_PATCH_REQUEST_METADATA,
  KEY_CONVERSATION_PATCH_REQUEST_TITLE,
] as const satisfies (keyof ConversationPatchRequest)[];

export const KEY_CREATE_JOB_BATCH_BATCH_ID = 'batch_id' satisfies keyof CreateJobBatch;
export const KEY_CREATE_JOB_BATCH_DUPLICATES = 'duplicates' satisfies keyof CreateJobBatch;
export const KEY_CREATE_JOB_BATCH_ERRORS = 'errors' satisfies keyof CreateJobBatch;
export const KEY_CREATE_JOB_BATCH_JOBS_CREATED = 'jobs_created' satisfies keyof CreateJobBatch;
export const KEY_CREATE_JOB_BATCH_JOBS_DUPLICATED = 'jobs_duplicated' satisfies keyof CreateJobBatch;
export const KEY_CREATE_JOB_BATCH_JOBS_FAILED = 'jobs_failed' satisfies keyof CreateJobBatch;
export const KEY_CREATE_JOB_BATCH_STATUS_URL = 'status_url' satisfies keyof CreateJobBatch;
export const KEY_CREATE_JOB_BATCH_TOTAL_COMMANDS = 'total_commands' satisfies keyof CreateJobBatch;

export const KEYS_CREATE_JOB_BATCH = [
  KEY_CREATE_JOB_BATCH_BATCH_ID,
  KEY_CREATE_JOB_BATCH_DUPLICATES,
  KEY_CREATE_JOB_BATCH_ERRORS,
  KEY_CREATE_JOB_BATCH_JOBS_CREATED,
  KEY_CREATE_JOB_BATCH_JOBS_DUPLICATED,
  KEY_CREATE_JOB_BATCH_JOBS_FAILED,
  KEY_CREATE_JOB_BATCH_STATUS_URL,
  KEY_CREATE_JOB_BATCH_TOTAL_COMMANDS,
] as const satisfies (keyof CreateJobBatch)[];

export const KEY_CREATE_REPORT_REQ_REGISTRAR_CREDENTIAL_ID = 'registrar_credential_id' satisfies keyof CreateReportReq;
export const KEY_CREATE_REPORT_REQ_REPORT_TYPE = 'report_type' satisfies keyof CreateReportReq;

export const KEYS_CREATE_REPORT_REQ = [
  KEY_CREATE_REPORT_REQ_REGISTRAR_CREDENTIAL_ID,
  KEY_CREATE_REPORT_REQ_REPORT_TYPE,
] as const satisfies (keyof CreateReportReq)[];

export const KEY_CUSTOM_FIELD_CHANGES_ADD = 'add' satisfies keyof CustomFieldChanges;
export const KEY_CUSTOM_FIELD_CHANGES_REMOVE = 'remove' satisfies keyof CustomFieldChanges;

export const KEYS_CUSTOM_FIELD_CHANGES = [
  KEY_CUSTOM_FIELD_CHANGES_ADD,
  KEY_CUSTOM_FIELD_CHANGES_REMOVE,
] as const satisfies (keyof CustomFieldChanges)[];

export const KEY_CUSTOM_FIELD_CREATE_CONFIG = 'config' satisfies keyof CustomFieldCreate;
export const KEY_CUSTOM_FIELD_CREATE_KEY = 'key' satisfies keyof CustomFieldCreate;
export const KEY_CUSTOM_FIELD_CREATE_LABEL = 'label' satisfies keyof CustomFieldCreate;
export const KEY_CUSTOM_FIELD_CREATE_PRIORITY = 'priority' satisfies keyof CustomFieldCreate;
export const KEY_CUSTOM_FIELD_CREATE_REQUIRED = 'required' satisfies keyof CustomFieldCreate;
export const KEY_CUSTOM_FIELD_CREATE_TYPE = 'type' satisfies keyof CustomFieldCreate;
export const KEY_CUSTOM_FIELD_CREATE_VISIBLE = 'visible' satisfies keyof CustomFieldCreate;

export const KEYS_CUSTOM_FIELD_CREATE = [
  KEY_CUSTOM_FIELD_CREATE_CONFIG,
  KEY_CUSTOM_FIELD_CREATE_KEY,
  KEY_CUSTOM_FIELD_CREATE_LABEL,
  KEY_CUSTOM_FIELD_CREATE_PRIORITY,
  KEY_CUSTOM_FIELD_CREATE_REQUIRED,
  KEY_CUSTOM_FIELD_CREATE_TYPE,
  KEY_CUSTOM_FIELD_CREATE_VISIBLE,
] as const satisfies (keyof CustomFieldCreate)[];

export const KEY_CUSTOM_FIELD_INITIAL_VALUE_CUSTOM_FIELD_ID = 'custom_field_id' satisfies keyof CustomFieldInitialValue;
export const KEY_CUSTOM_FIELD_INITIAL_VALUE_KEY = 'key' satisfies keyof CustomFieldInitialValue;
export const KEY_CUSTOM_FIELD_INITIAL_VALUE_VALUE = 'value' satisfies keyof CustomFieldInitialValue;

export const KEYS_CUSTOM_FIELD_INITIAL_VALUE = [
  KEY_CUSTOM_FIELD_INITIAL_VALUE_CUSTOM_FIELD_ID,
  KEY_CUSTOM_FIELD_INITIAL_VALUE_KEY,
  KEY_CUSTOM_FIELD_INITIAL_VALUE_VALUE,
] as const satisfies (keyof CustomFieldInitialValue)[];

export const KEY_CUSTOM_FIELD_REF_CUSTOM_FIELD_ID = 'custom_field_id' satisfies keyof CustomFieldRef;
export const KEY_CUSTOM_FIELD_REF_KEY = 'key' satisfies keyof CustomFieldRef;

export const KEYS_CUSTOM_FIELD_REF = [
  KEY_CUSTOM_FIELD_REF_CUSTOM_FIELD_ID,
  KEY_CUSTOM_FIELD_REF_KEY,
] as const satisfies (keyof CustomFieldRef)[];

export const KEY_CUSTOM_FIELD_CONFIG = 'config' satisfies keyof CustomField;
export const KEY_CUSTOM_FIELD_CREATED_ON = 'created_on' satisfies keyof CustomField;
export const KEY_CUSTOM_FIELD_CUSTOM_FIELD_ID = 'custom_field_id' satisfies keyof CustomField;
export const KEY_CUSTOM_FIELD_INHERITED = 'inherited' satisfies keyof CustomField;
export const KEY_CUSTOM_FIELD_KEY = 'key' satisfies keyof CustomField;
export const KEY_CUSTOM_FIELD_LABEL = 'label' satisfies keyof CustomField;
export const KEY_CUSTOM_FIELD_ORGANIZATION_ID = 'organization_id' satisfies keyof CustomField;
export const KEY_CUSTOM_FIELD_PRIORITY = 'priority' satisfies keyof CustomField;
export const KEY_CUSTOM_FIELD_REQUIRED = 'required' satisfies keyof CustomField;
export const KEY_CUSTOM_FIELD_TYPE = 'type' satisfies keyof CustomField;
export const KEY_CUSTOM_FIELD_UPDATED_ON = 'updated_on' satisfies keyof CustomField;
export const KEY_CUSTOM_FIELD_VISIBLE = 'visible' satisfies keyof CustomField;

export const KEYS_CUSTOM_FIELD = [
  KEY_CUSTOM_FIELD_CONFIG,
  KEY_CUSTOM_FIELD_CREATED_ON,
  KEY_CUSTOM_FIELD_CUSTOM_FIELD_ID,
  KEY_CUSTOM_FIELD_INHERITED,
  KEY_CUSTOM_FIELD_KEY,
  KEY_CUSTOM_FIELD_LABEL,
  KEY_CUSTOM_FIELD_ORGANIZATION_ID,
  KEY_CUSTOM_FIELD_PRIORITY,
  KEY_CUSTOM_FIELD_REQUIRED,
  KEY_CUSTOM_FIELD_TYPE,
  KEY_CUSTOM_FIELD_UPDATED_ON,
  KEY_CUSTOM_FIELD_VISIBLE,
] as const satisfies (keyof CustomField)[];

export const KEY_CUSTOM_FIELD_UPDATE_CONFIG = 'config' satisfies keyof CustomFieldUpdate;
export const KEY_CUSTOM_FIELD_UPDATE_LABEL = 'label' satisfies keyof CustomFieldUpdate;
export const KEY_CUSTOM_FIELD_UPDATE_PRIORITY = 'priority' satisfies keyof CustomFieldUpdate;
export const KEY_CUSTOM_FIELD_UPDATE_REQUIRED = 'required' satisfies keyof CustomFieldUpdate;
export const KEY_CUSTOM_FIELD_UPDATE_VISIBLE = 'visible' satisfies keyof CustomFieldUpdate;

export const KEYS_CUSTOM_FIELD_UPDATE = [
  KEY_CUSTOM_FIELD_UPDATE_CONFIG,
  KEY_CUSTOM_FIELD_UPDATE_LABEL,
  KEY_CUSTOM_FIELD_UPDATE_PRIORITY,
  KEY_CUSTOM_FIELD_UPDATE_REQUIRED,
  KEY_CUSTOM_FIELD_UPDATE_VISIBLE,
] as const satisfies (keyof CustomFieldUpdate)[];

export const KEY_CUSTOM_FIELD_VALUE_SET_CUSTOM_FIELD_ID = 'custom_field_id' satisfies keyof CustomFieldValueSet;
export const KEY_CUSTOM_FIELD_VALUE_SET_KEY = 'key' satisfies keyof CustomFieldValueSet;
export const KEY_CUSTOM_FIELD_VALUE_SET_VALUE = 'value' satisfies keyof CustomFieldValueSet;

export const KEYS_CUSTOM_FIELD_VALUE_SET = [
  KEY_CUSTOM_FIELD_VALUE_SET_CUSTOM_FIELD_ID,
  KEY_CUSTOM_FIELD_VALUE_SET_KEY,
  KEY_CUSTOM_FIELD_VALUE_SET_VALUE,
] as const satisfies (keyof CustomFieldValueSet)[];

export const KEY_CUSTOM_ROLE_CREATE_DESCRIPTION = 'description' satisfies keyof CustomRoleCreate;
export const KEY_CUSTOM_ROLE_CREATE_NAME = 'name' satisfies keyof CustomRoleCreate;
export const KEY_CUSTOM_ROLE_CREATE_OWN_ORGANIZATION = 'own_organization' satisfies keyof CustomRoleCreate;
export const KEY_CUSTOM_ROLE_CREATE_PERMISSIONS = 'permissions' satisfies keyof CustomRoleCreate;
export const KEY_CUSTOM_ROLE_CREATE_SUB_ORGANIZATIONS = 'sub_organizations' satisfies keyof CustomRoleCreate;

export const KEYS_CUSTOM_ROLE_CREATE = [
  KEY_CUSTOM_ROLE_CREATE_DESCRIPTION,
  KEY_CUSTOM_ROLE_CREATE_NAME,
  KEY_CUSTOM_ROLE_CREATE_OWN_ORGANIZATION,
  KEY_CUSTOM_ROLE_CREATE_PERMISSIONS,
  KEY_CUSTOM_ROLE_CREATE_SUB_ORGANIZATIONS,
] as const satisfies (keyof CustomRoleCreate)[];

export const KEY_CUSTOM_ROLE_UPDATE_DESCRIPTION = 'description' satisfies keyof CustomRoleUpdate;
export const KEY_CUSTOM_ROLE_UPDATE_NAME = 'name' satisfies keyof CustomRoleUpdate;
export const KEY_CUSTOM_ROLE_UPDATE_OWN_ORGANIZATION = 'own_organization' satisfies keyof CustomRoleUpdate;
export const KEY_CUSTOM_ROLE_UPDATE_PERMISSIONS = 'permissions' satisfies keyof CustomRoleUpdate;
export const KEY_CUSTOM_ROLE_UPDATE_SUB_ORGANIZATIONS = 'sub_organizations' satisfies keyof CustomRoleUpdate;

export const KEYS_CUSTOM_ROLE_UPDATE = [
  KEY_CUSTOM_ROLE_UPDATE_DESCRIPTION,
  KEY_CUSTOM_ROLE_UPDATE_NAME,
  KEY_CUSTOM_ROLE_UPDATE_OWN_ORGANIZATION,
  KEY_CUSTOM_ROLE_UPDATE_PERMISSIONS,
  KEY_CUSTOM_ROLE_UPDATE_SUB_ORGANIZATIONS,
] as const satisfies (keyof CustomRoleUpdate)[];

export const KEY_DNS_CHANGE_ACTION = 'action' satisfies keyof DnsChange;
export const KEY_DNS_CHANGE_RECORD_DATA = 'record_data' satisfies keyof DnsChange;
export const KEY_DNS_CHANGE_RRSET_NAME = 'rrset_name' satisfies keyof DnsChange;
export const KEY_DNS_CHANGE_RRSET_TYPE = 'rrset_type' satisfies keyof DnsChange;
export const KEY_DNS_CHANGE_TTL = 'ttl' satisfies keyof DnsChange;

export const KEYS_DNS_CHANGE = [
  KEY_DNS_CHANGE_ACTION,
  KEY_DNS_CHANGE_RECORD_DATA,
  KEY_DNS_CHANGE_RRSET_NAME,
  KEY_DNS_CHANGE_RRSET_TYPE,
  KEY_DNS_CHANGE_TTL,
] as const satisfies (keyof DnsChange)[];

export const KEY_DNS_CHANGES_CHANGES = 'changes' satisfies keyof DnsChanges;
export const KEY_DNS_CHANGES_CHANGESET_ID = 'changeset_id' satisfies keyof DnsChanges;
export const KEY_DNS_CHANGES_DNSSEC_REGISTRY_PUBLISH = 'dnssec_registry_publish' satisfies keyof DnsChanges;
export const KEY_DNS_CHANGES_NUM_CHANGES = 'num_changes' satisfies keyof DnsChanges;
export const KEY_DNS_CHANGES_ZONE_NAME = 'zone_name' satisfies keyof DnsChanges;

export const KEYS_DNS_CHANGES = [
  KEY_DNS_CHANGES_CHANGES,
  KEY_DNS_CHANGES_CHANGESET_ID,
  KEY_DNS_CHANGES_DNSSEC_REGISTRY_PUBLISH,
  KEY_DNS_CHANGES_NUM_CHANGES,
  KEY_DNS_CHANGES_ZONE_NAME,
] as const satisfies (keyof DnsChanges)[];

export const KEY_DNS_CONFIGURATION_BASE_ALLOWED_NUMBER_OF_NAMESERVER = 'allowed_number_of_nameserver' satisfies keyof DnsConfigurationBase;
export const KEY_DNS_CONFIGURATION_BASE_CZDS_AVAILABLE = 'czds_available' satisfies keyof DnsConfigurationBase;
export const KEY_DNS_CONFIGURATION_BASE_DNSSEC_ALLOWED = 'dnssec_allowed' satisfies keyof DnsConfigurationBase;
export const KEY_DNS_CONFIGURATION_BASE_DNSSEC_MANDATORY = 'dnssec_mandatory' satisfies keyof DnsConfigurationBase;
export const KEY_DNS_CONFIGURATION_BASE_DNSSEC_MODE = 'dnssec_mode' satisfies keyof DnsConfigurationBase;
export const KEY_DNS_CONFIGURATION_BASE_DNSSEC_SUBMIT_DIGEST_TYPES = 'dnssec_submit_digest_types' satisfies keyof DnsConfigurationBase;
export const KEY_DNS_CONFIGURATION_BASE_HOST_OBJECTS = 'host_objects' satisfies keyof DnsConfigurationBase;
export const KEY_DNS_CONFIGURATION_BASE_HOST_PARENT_CHECK_TLDS = 'host_parent_check_tlds' satisfies keyof DnsConfigurationBase;
export const KEY_DNS_CONFIGURATION_BASE_REGISTRY_NAMESERVER_CHECK = 'registry_nameserver_check' satisfies keyof DnsConfigurationBase;
export const KEY_DNS_CONFIGURATION_BASE_REGISTRY_ROOT_NAMESERVER_UPDATE = 'registry_root_nameserver_update' satisfies keyof DnsConfigurationBase;

export const KEYS_DNS_CONFIGURATION_BASE = [
  KEY_DNS_CONFIGURATION_BASE_ALLOWED_NUMBER_OF_NAMESERVER,
  KEY_DNS_CONFIGURATION_BASE_CZDS_AVAILABLE,
  KEY_DNS_CONFIGURATION_BASE_DNSSEC_ALLOWED,
  KEY_DNS_CONFIGURATION_BASE_DNSSEC_MANDATORY,
  KEY_DNS_CONFIGURATION_BASE_DNSSEC_MODE,
  KEY_DNS_CONFIGURATION_BASE_DNSSEC_SUBMIT_DIGEST_TYPES,
  KEY_DNS_CONFIGURATION_BASE_HOST_OBJECTS,
  KEY_DNS_CONFIGURATION_BASE_HOST_PARENT_CHECK_TLDS,
  KEY_DNS_CONFIGURATION_BASE_REGISTRY_NAMESERVER_CHECK,
  KEY_DNS_CONFIGURATION_BASE_REGISTRY_ROOT_NAMESERVER_UPDATE,
] as const satisfies (keyof DnsConfigurationBase)[];

export const KEY_DNS_INACTIVE_ZONES_PAGINATION = 'pagination' satisfies keyof DnsInactiveZones;
export const KEY_DNS_INACTIVE_ZONES_PERIOD = 'period' satisfies keyof DnsInactiveZones;
export const KEY_DNS_INACTIVE_ZONES_PERIOD_END = 'period_end' satisfies keyof DnsInactiveZones;
export const KEY_DNS_INACTIVE_ZONES_PERIOD_START = 'period_start' satisfies keyof DnsInactiveZones;
export const KEY_DNS_INACTIVE_ZONES_RESULTS = 'results' satisfies keyof DnsInactiveZones;
export const KEY_DNS_INACTIVE_ZONES_STATISTICS_UPDATED_AT = 'statistics_updated_at' satisfies keyof DnsInactiveZones;

export const KEYS_DNS_INACTIVE_ZONES = [
  KEY_DNS_INACTIVE_ZONES_PAGINATION,
  KEY_DNS_INACTIVE_ZONES_PERIOD,
  KEY_DNS_INACTIVE_ZONES_PERIOD_END,
  KEY_DNS_INACTIVE_ZONES_PERIOD_START,
  KEY_DNS_INACTIVE_ZONES_RESULTS,
  KEY_DNS_INACTIVE_ZONES_STATISTICS_UPDATED_AT,
] as const satisfies (keyof DnsInactiveZones)[];

export const KEY_DNS_RECORD_CREATE_RDATA = 'rdata' satisfies keyof DnsRecordCreate;

export const KEYS_DNS_RECORD_CREATE = [
  KEY_DNS_RECORD_CREATE_RDATA,
] as const satisfies (keyof DnsRecordCreate)[];

export const KEY_DNS_RECORD_DTO_RDATA = 'rdata' satisfies keyof DnsRecordDTO;

export const KEYS_DNS_RECORD_DTO = [
  KEY_DNS_RECORD_DTO_RDATA,
] as const satisfies (keyof DnsRecordDTO)[];

export const KEY_DNS_RECORD_PATCH_OP_OP = 'op' satisfies keyof DnsRecordPatchOp;
export const KEY_DNS_RECORD_PATCH_OP_RECORD = 'record' satisfies keyof DnsRecordPatchOp;

export const KEYS_DNS_RECORD_PATCH_OP = [
  KEY_DNS_RECORD_PATCH_OP_OP,
  KEY_DNS_RECORD_PATCH_OP_RECORD,
] as const satisfies (keyof DnsRecordPatchOp)[];

export const KEY_DNS_RECORD_PROTECTED = 'protected' satisfies keyof DnsRecord;
export const KEY_DNS_RECORD_PROTECTED_REASON = 'protected_reason' satisfies keyof DnsRecord;
export const KEY_DNS_RECORD_RDATA = 'rdata' satisfies keyof DnsRecord;

export const KEYS_DNS_RECORD = [
  KEY_DNS_RECORD_PROTECTED,
  KEY_DNS_RECORD_PROTECTED_REASON,
  KEY_DNS_RECORD_RDATA,
] as const satisfies (keyof DnsRecord)[];

export const KEY_DNS_RRSET_CREATE_NAME = 'name' satisfies keyof DnsRrsetCreate;
export const KEY_DNS_RRSET_CREATE_RECORDS = 'records' satisfies keyof DnsRrsetCreate;
export const KEY_DNS_RRSET_CREATE_TTL = 'ttl' satisfies keyof DnsRrsetCreate;
export const KEY_DNS_RRSET_CREATE_TYPE = 'type' satisfies keyof DnsRrsetCreate;

export const KEYS_DNS_RRSET_CREATE = [
  KEY_DNS_RRSET_CREATE_NAME,
  KEY_DNS_RRSET_CREATE_RECORDS,
  KEY_DNS_RRSET_CREATE_TTL,
  KEY_DNS_RRSET_CREATE_TYPE,
] as const satisfies (keyof DnsRrsetCreate)[];

export const KEY_DNS_RRSET_DTO_NAME = 'name' satisfies keyof DnsRrsetDTO;
export const KEY_DNS_RRSET_DTO_RECORDS = 'records' satisfies keyof DnsRrsetDTO;
export const KEY_DNS_RRSET_DTO_TTL = 'ttl' satisfies keyof DnsRrsetDTO;
export const KEY_DNS_RRSET_DTO_TYPE = 'type' satisfies keyof DnsRrsetDTO;

export const KEYS_DNS_RRSET_DTO = [
  KEY_DNS_RRSET_DTO_NAME,
  KEY_DNS_RRSET_DTO_RECORDS,
  KEY_DNS_RRSET_DTO_TTL,
  KEY_DNS_RRSET_DTO_TYPE,
] as const satisfies (keyof DnsRrsetDTO)[];

export const KEY_DNS_RRSET_PATCH_NAME = 'name' satisfies keyof DnsRrsetPatch;
export const KEY_DNS_RRSET_PATCH_RECORDS = 'records' satisfies keyof DnsRrsetPatch;
export const KEY_DNS_RRSET_PATCH_TTL = 'ttl' satisfies keyof DnsRrsetPatch;
export const KEY_DNS_RRSET_PATCH_TYPE = 'type' satisfies keyof DnsRrsetPatch;

export const KEYS_DNS_RRSET_PATCH = [
  KEY_DNS_RRSET_PATCH_NAME,
  KEY_DNS_RRSET_PATCH_RECORDS,
  KEY_DNS_RRSET_PATCH_TTL,
  KEY_DNS_RRSET_PATCH_TYPE,
] as const satisfies (keyof DnsRrsetPatch)[];

export const KEY_DNS_RRSET_PATCH_OP_OP = 'op' satisfies keyof DnsRrsetPatchOp;
export const KEY_DNS_RRSET_PATCH_OP_RRSET = 'rrset' satisfies keyof DnsRrsetPatchOp;

export const KEYS_DNS_RRSET_PATCH_OP = [
  KEY_DNS_RRSET_PATCH_OP_OP,
  KEY_DNS_RRSET_PATCH_OP_RRSET,
] as const satisfies (keyof DnsRrsetPatchOp)[];

export const KEY_DNS_RRSET_NAME = 'name' satisfies keyof DnsRrset;
export const KEY_DNS_RRSET_PROTECTED = 'protected' satisfies keyof DnsRrset;
export const KEY_DNS_RRSET_PROTECTED_REASON = 'protected_reason' satisfies keyof DnsRrset;
export const KEY_DNS_RRSET_RECORDS = 'records' satisfies keyof DnsRrset;
export const KEY_DNS_RRSET_TTL = 'ttl' satisfies keyof DnsRrset;
export const KEY_DNS_RRSET_TYPE = 'type' satisfies keyof DnsRrset;

export const KEYS_DNS_RRSET = [
  KEY_DNS_RRSET_NAME,
  KEY_DNS_RRSET_PROTECTED,
  KEY_DNS_RRSET_PROTECTED_REASON,
  KEY_DNS_RRSET_RECORDS,
  KEY_DNS_RRSET_TTL,
  KEY_DNS_RRSET_TYPE,
] as const satisfies (keyof DnsRrset)[];

export const KEY_DNS_RRSET_WITH_ONE_RECORD_PATCH_NAME = 'name' satisfies keyof DnsRrsetWithOneRecordPatch;
export const KEY_DNS_RRSET_WITH_ONE_RECORD_PATCH_RDATA = 'rdata' satisfies keyof DnsRrsetWithOneRecordPatch;
export const KEY_DNS_RRSET_WITH_ONE_RECORD_PATCH_TTL = 'ttl' satisfies keyof DnsRrsetWithOneRecordPatch;
export const KEY_DNS_RRSET_WITH_ONE_RECORD_PATCH_TYPE = 'type' satisfies keyof DnsRrsetWithOneRecordPatch;

export const KEYS_DNS_RRSET_WITH_ONE_RECORD_PATCH = [
  KEY_DNS_RRSET_WITH_ONE_RECORD_PATCH_NAME,
  KEY_DNS_RRSET_WITH_ONE_RECORD_PATCH_RDATA,
  KEY_DNS_RRSET_WITH_ONE_RECORD_PATCH_TTL,
  KEY_DNS_RRSET_WITH_ONE_RECORD_PATCH_TYPE,
] as const satisfies (keyof DnsRrsetWithOneRecordPatch)[];

export const KEY_DNS_STATISTICS_BUCKET_COVERED_FROM = 'covered_from' satisfies keyof DnsStatisticsBucket;
export const KEY_DNS_STATISTICS_BUCKET_COVERED_TO = 'covered_to' satisfies keyof DnsStatisticsBucket;
export const KEY_DNS_STATISTICS_BUCKET_NXDOMAIN_COUNT = 'nxdomain_count' satisfies keyof DnsStatisticsBucket;
export const KEY_DNS_STATISTICS_BUCKET_PARTIAL = 'partial' satisfies keyof DnsStatisticsBucket;
export const KEY_DNS_STATISTICS_BUCKET_PERIOD_END = 'period_end' satisfies keyof DnsStatisticsBucket;
export const KEY_DNS_STATISTICS_BUCKET_PERIOD_START = 'period_start' satisfies keyof DnsStatisticsBucket;
export const KEY_DNS_STATISTICS_BUCKET_QUERY_COUNT = 'query_count' satisfies keyof DnsStatisticsBucket;
export const KEY_DNS_STATISTICS_BUCKET_ZONE_COUNT = 'zone_count' satisfies keyof DnsStatisticsBucket;

export const KEYS_DNS_STATISTICS_BUCKET = [
  KEY_DNS_STATISTICS_BUCKET_COVERED_FROM,
  KEY_DNS_STATISTICS_BUCKET_COVERED_TO,
  KEY_DNS_STATISTICS_BUCKET_NXDOMAIN_COUNT,
  KEY_DNS_STATISTICS_BUCKET_PARTIAL,
  KEY_DNS_STATISTICS_BUCKET_PERIOD_END,
  KEY_DNS_STATISTICS_BUCKET_PERIOD_START,
  KEY_DNS_STATISTICS_BUCKET_QUERY_COUNT,
  KEY_DNS_STATISTICS_BUCKET_ZONE_COUNT,
] as const satisfies (keyof DnsStatisticsBucket)[];

export const KEY_DNS_STATISTICS_BUCKETS = 'buckets' satisfies keyof DnsStatistics;
export const KEY_DNS_STATISTICS_DATA_AVAILABLE_FROM = 'data_available_from' satisfies keyof DnsStatistics;
export const KEY_DNS_STATISTICS_DATA_AVAILABLE_TO = 'data_available_to' satisfies keyof DnsStatistics;
export const KEY_DNS_STATISTICS_END_DATE = 'end_date' satisfies keyof DnsStatistics;
export const KEY_DNS_STATISTICS_GRANULARITY = 'granularity' satisfies keyof DnsStatistics;
export const KEY_DNS_STATISTICS_START_DATE = 'start_date' satisfies keyof DnsStatistics;
export const KEY_DNS_STATISTICS_STATISTICS_UPDATED_AT = 'statistics_updated_at' satisfies keyof DnsStatistics;
export const KEY_DNS_STATISTICS_TOTALS = 'totals' satisfies keyof DnsStatistics;

export const KEYS_DNS_STATISTICS = [
  KEY_DNS_STATISTICS_BUCKETS,
  KEY_DNS_STATISTICS_DATA_AVAILABLE_FROM,
  KEY_DNS_STATISTICS_DATA_AVAILABLE_TO,
  KEY_DNS_STATISTICS_END_DATE,
  KEY_DNS_STATISTICS_GRANULARITY,
  KEY_DNS_STATISTICS_START_DATE,
  KEY_DNS_STATISTICS_STATISTICS_UPDATED_AT,
  KEY_DNS_STATISTICS_TOTALS,
] as const satisfies (keyof DnsStatistics)[];

export const KEY_DNS_STATISTICS_TOTALS_NXDOMAIN_COUNT = 'nxdomain_count' satisfies keyof DnsStatisticsTotals;
export const KEY_DNS_STATISTICS_TOTALS_QUERY_COUNT = 'query_count' satisfies keyof DnsStatisticsTotals;

export const KEYS_DNS_STATISTICS_TOTALS = [
  KEY_DNS_STATISTICS_TOTALS_NXDOMAIN_COUNT,
  KEY_DNS_STATISTICS_TOTALS_QUERY_COUNT,
] as const satisfies (keyof DnsStatisticsTotals)[];

export const KEY_DNS_TOP_ZONES_PERIOD = 'period' satisfies keyof DnsTopZones;
export const KEY_DNS_TOP_ZONES_PERIOD_END = 'period_end' satisfies keyof DnsTopZones;
export const KEY_DNS_TOP_ZONES_PERIOD_START = 'period_start' satisfies keyof DnsTopZones;
export const KEY_DNS_TOP_ZONES_RANK_BY = 'rank_by' satisfies keyof DnsTopZones;
export const KEY_DNS_TOP_ZONES_RESULTS = 'results' satisfies keyof DnsTopZones;
export const KEY_DNS_TOP_ZONES_STATISTICS_UPDATED_AT = 'statistics_updated_at' satisfies keyof DnsTopZones;

export const KEYS_DNS_TOP_ZONES = [
  KEY_DNS_TOP_ZONES_PERIOD,
  KEY_DNS_TOP_ZONES_PERIOD_END,
  KEY_DNS_TOP_ZONES_PERIOD_START,
  KEY_DNS_TOP_ZONES_RANK_BY,
  KEY_DNS_TOP_ZONES_RESULTS,
  KEY_DNS_TOP_ZONES_STATISTICS_UPDATED_AT,
] as const satisfies (keyof DnsTopZones)[];

export const KEY_DNS_ZONE_ACTIVITY_LAST_QUERY_DATE = 'last_query_date' satisfies keyof DnsZoneActivity;
export const KEY_DNS_ZONE_ACTIVITY_NXDOMAIN_COUNT = 'nxdomain_count' satisfies keyof DnsZoneActivity;
export const KEY_DNS_ZONE_ACTIVITY_NXDOMAIN_RATIO = 'nxdomain_ratio' satisfies keyof DnsZoneActivity;
export const KEY_DNS_ZONE_ACTIVITY_ORGANIZATION_ID = 'organization_id' satisfies keyof DnsZoneActivity;
export const KEY_DNS_ZONE_ACTIVITY_QUERY_COUNT = 'query_count' satisfies keyof DnsZoneActivity;
export const KEY_DNS_ZONE_ACTIVITY_ZONE_CREATED_ON = 'zone_created_on' satisfies keyof DnsZoneActivity;
export const KEY_DNS_ZONE_ACTIVITY_ZONE_NAME = 'zone_name' satisfies keyof DnsZoneActivity;

export const KEYS_DNS_ZONE_ACTIVITY = [
  KEY_DNS_ZONE_ACTIVITY_LAST_QUERY_DATE,
  KEY_DNS_ZONE_ACTIVITY_NXDOMAIN_COUNT,
  KEY_DNS_ZONE_ACTIVITY_NXDOMAIN_RATIO,
  KEY_DNS_ZONE_ACTIVITY_ORGANIZATION_ID,
  KEY_DNS_ZONE_ACTIVITY_QUERY_COUNT,
  KEY_DNS_ZONE_ACTIVITY_ZONE_CREATED_ON,
  KEY_DNS_ZONE_ACTIVITY_ZONE_NAME,
] as const satisfies (keyof DnsZoneActivity)[];

export const KEY_DNS_ZONE_CREATE_DNSSEC_STATUS = 'dnssec_status' satisfies keyof DnsZoneCreate;
export const KEY_DNS_ZONE_CREATE_NAME = 'name' satisfies keyof DnsZoneCreate;
export const KEY_DNS_ZONE_CREATE_RRSETS = 'rrsets' satisfies keyof DnsZoneCreate;
export const KEY_DNS_ZONE_CREATE_VANITY_NAMESERVER_SET_ID = 'vanity_nameserver_set_id' satisfies keyof DnsZoneCreate;

export const KEYS_DNS_ZONE_CREATE = [
  KEY_DNS_ZONE_CREATE_DNSSEC_STATUS,
  KEY_DNS_ZONE_CREATE_NAME,
  KEY_DNS_ZONE_CREATE_RRSETS,
  KEY_DNS_ZONE_CREATE_VANITY_NAMESERVER_SET_ID,
] as const satisfies (keyof DnsZoneCreate)[];

export const KEY_DNS_ZONE_CREATE_BULK_COMMAND_COMMAND = 'command' satisfies keyof DnsZoneCreateBulkCommand;
export const KEY_DNS_ZONE_CREATE_BULK_COMMAND_IDEMPOTENCY_KEY = 'idempotency_key' satisfies keyof DnsZoneCreateBulkCommand;
export const KEY_DNS_ZONE_CREATE_BULK_COMMAND_PAYLOAD = 'payload' satisfies keyof DnsZoneCreateBulkCommand;
export const KEY_DNS_ZONE_CREATE_BULK_COMMAND_VERSION = 'version' satisfies keyof DnsZoneCreateBulkCommand;

export const KEYS_DNS_ZONE_CREATE_BULK_COMMAND = [
  KEY_DNS_ZONE_CREATE_BULK_COMMAND_COMMAND,
  KEY_DNS_ZONE_CREATE_BULK_COMMAND_IDEMPOTENCY_KEY,
  KEY_DNS_ZONE_CREATE_BULK_COMMAND_PAYLOAD,
  KEY_DNS_ZONE_CREATE_BULK_COMMAND_VERSION,
] as const satisfies (keyof DnsZoneCreateBulkCommand)[];

export const KEY_DNS_ZONE_CREATE_BULK_INSTANCE_DNSSEC_STATUS = 'dnssec_status' satisfies keyof DnsZoneCreateBulkInstance;
export const KEY_DNS_ZONE_CREATE_BULK_INSTANCE_NAME = 'name' satisfies keyof DnsZoneCreateBulkInstance;
export const KEY_DNS_ZONE_CREATE_BULK_INSTANCE_RRSETS = 'rrsets' satisfies keyof DnsZoneCreateBulkInstance;

export const KEYS_DNS_ZONE_CREATE_BULK_INSTANCE = [
  KEY_DNS_ZONE_CREATE_BULK_INSTANCE_DNSSEC_STATUS,
  KEY_DNS_ZONE_CREATE_BULK_INSTANCE_NAME,
  KEY_DNS_ZONE_CREATE_BULK_INSTANCE_RRSETS,
] as const satisfies (keyof DnsZoneCreateBulkInstance)[];

export const KEY_DNS_ZONE_CREATE_BULK_PAYLOAD_INSTANCES = 'instances' satisfies keyof DnsZoneCreateBulkPayload;
export const KEY_DNS_ZONE_CREATE_BULK_PAYLOAD_TEMPLATE = 'template' satisfies keyof DnsZoneCreateBulkPayload;

export const KEYS_DNS_ZONE_CREATE_BULK_PAYLOAD = [
  KEY_DNS_ZONE_CREATE_BULK_PAYLOAD_INSTANCES,
  KEY_DNS_ZONE_CREATE_BULK_PAYLOAD_TEMPLATE,
] as const satisfies (keyof DnsZoneCreateBulkPayload)[];

export const KEY_DNS_ZONE_CREATE_BULK_TEMPLATE_DNSSEC_STATUS = 'dnssec_status' satisfies keyof DnsZoneCreateBulkTemplate;
export const KEY_DNS_ZONE_CREATE_BULK_TEMPLATE_RRSETS = 'rrsets' satisfies keyof DnsZoneCreateBulkTemplate;

export const KEYS_DNS_ZONE_CREATE_BULK_TEMPLATE = [
  KEY_DNS_ZONE_CREATE_BULK_TEMPLATE_DNSSEC_STATUS,
  KEY_DNS_ZONE_CREATE_BULK_TEMPLATE_RRSETS,
] as const satisfies (keyof DnsZoneCreateBulkTemplate)[];

export const KEY_DNS_ZONE_CREATE_COMMAND_COMMAND = 'command' satisfies keyof DnsZoneCreateCommand;
export const KEY_DNS_ZONE_CREATE_COMMAND_IDEMPOTENCY_KEY = 'idempotency_key' satisfies keyof DnsZoneCreateCommand;
export const KEY_DNS_ZONE_CREATE_COMMAND_PAYLOAD = 'payload' satisfies keyof DnsZoneCreateCommand;
export const KEY_DNS_ZONE_CREATE_COMMAND_VERSION = 'version' satisfies keyof DnsZoneCreateCommand;

export const KEYS_DNS_ZONE_CREATE_COMMAND = [
  KEY_DNS_ZONE_CREATE_COMMAND_COMMAND,
  KEY_DNS_ZONE_CREATE_COMMAND_IDEMPOTENCY_KEY,
  KEY_DNS_ZONE_CREATE_COMMAND_PAYLOAD,
  KEY_DNS_ZONE_CREATE_COMMAND_VERSION,
] as const satisfies (keyof DnsZoneCreateCommand)[];

export const KEY_DNS_ZONE_CREATE_PAYLOAD_DATA_DNSSEC_STATUS = 'dnssec_status' satisfies keyof DnsZoneCreatePayloadData;
export const KEY_DNS_ZONE_CREATE_PAYLOAD_DATA_NAME = 'name' satisfies keyof DnsZoneCreatePayloadData;
export const KEY_DNS_ZONE_CREATE_PAYLOAD_DATA_RRSETS = 'rrsets' satisfies keyof DnsZoneCreatePayloadData;
export const KEY_DNS_ZONE_CREATE_PAYLOAD_DATA_VANITY_NAMESERVER_SET_ID = 'vanity_nameserver_set_id' satisfies keyof DnsZoneCreatePayloadData;

export const KEYS_DNS_ZONE_CREATE_PAYLOAD_DATA = [
  KEY_DNS_ZONE_CREATE_PAYLOAD_DATA_DNSSEC_STATUS,
  KEY_DNS_ZONE_CREATE_PAYLOAD_DATA_NAME,
  KEY_DNS_ZONE_CREATE_PAYLOAD_DATA_RRSETS,
  KEY_DNS_ZONE_CREATE_PAYLOAD_DATA_VANITY_NAMESERVER_SET_ID,
] as const satisfies (keyof DnsZoneCreatePayloadData)[];

export const KEY_DNS_ZONE_CREATE_WORKER_PAYLOAD_OPERATION = 'operation' satisfies keyof DnsZoneCreateWorkerPayload;
export const KEY_DNS_ZONE_CREATE_WORKER_PAYLOAD_TYPE = 'type' satisfies keyof DnsZoneCreateWorkerPayload;
export const KEY_DNS_ZONE_CREATE_WORKER_PAYLOAD_ZONE = 'zone' satisfies keyof DnsZoneCreateWorkerPayload;

export const KEYS_DNS_ZONE_CREATE_WORKER_PAYLOAD = [
  KEY_DNS_ZONE_CREATE_WORKER_PAYLOAD_OPERATION,
  KEY_DNS_ZONE_CREATE_WORKER_PAYLOAD_TYPE,
  KEY_DNS_ZONE_CREATE_WORKER_PAYLOAD_ZONE,
] as const satisfies (keyof DnsZoneCreateWorkerPayload)[];

export const KEY_DNS_ZONE_CREATE_WORKER_RESULT_TYPE = 'type' satisfies keyof DnsZoneCreateWorkerResult;
export const KEY_DNS_ZONE_CREATE_WORKER_RESULT_ZONE_NAME = 'zone_name' satisfies keyof DnsZoneCreateWorkerResult;

export const KEYS_DNS_ZONE_CREATE_WORKER_RESULT = [
  KEY_DNS_ZONE_CREATE_WORKER_RESULT_TYPE,
  KEY_DNS_ZONE_CREATE_WORKER_RESULT_ZONE_NAME,
] as const satisfies (keyof DnsZoneCreateWorkerResult)[];

export const KEY_DNS_ZONE_DTO_CREATED_ON = 'created_on' satisfies keyof DnsZoneDTO;
export const KEY_DNS_ZONE_DTO_DNS_ZONE_ID = 'dns_zone_id' satisfies keyof DnsZoneDTO;
export const KEY_DNS_ZONE_DTO_DNSSEC_STATUS = 'dnssec_status' satisfies keyof DnsZoneDTO;
export const KEY_DNS_ZONE_DTO_NAME = 'name' satisfies keyof DnsZoneDTO;
export const KEY_DNS_ZONE_DTO_RRSETS = 'rrsets' satisfies keyof DnsZoneDTO;
export const KEY_DNS_ZONE_DTO_UPDATED_ON = 'updated_on' satisfies keyof DnsZoneDTO;
export const KEY_DNS_ZONE_DTO_VANITY_NAMESERVER_SET_ID = 'vanity_nameserver_set_id' satisfies keyof DnsZoneDTO;

export const KEYS_DNS_ZONE_DTO = [
  KEY_DNS_ZONE_DTO_CREATED_ON,
  KEY_DNS_ZONE_DTO_DNS_ZONE_ID,
  KEY_DNS_ZONE_DTO_DNSSEC_STATUS,
  KEY_DNS_ZONE_DTO_NAME,
  KEY_DNS_ZONE_DTO_RRSETS,
  KEY_DNS_ZONE_DTO_UPDATED_ON,
  KEY_DNS_ZONE_DTO_VANITY_NAMESERVER_SET_ID,
] as const satisfies (keyof DnsZoneDTO)[];

export const KEY_DNS_ZONE_MOVER_CHANGE = 'change' satisfies keyof DnsZoneMover;
export const KEY_DNS_ZONE_MOVER_CHANGE_RATIO = 'change_ratio' satisfies keyof DnsZoneMover;
export const KEY_DNS_ZONE_MOVER_ORGANIZATION_ID = 'organization_id' satisfies keyof DnsZoneMover;
export const KEY_DNS_ZONE_MOVER_PREVIOUS_QUERY_COUNT = 'previous_query_count' satisfies keyof DnsZoneMover;
export const KEY_DNS_ZONE_MOVER_QUERY_COUNT = 'query_count' satisfies keyof DnsZoneMover;
export const KEY_DNS_ZONE_MOVER_ZONE_CREATED_ON = 'zone_created_on' satisfies keyof DnsZoneMover;
export const KEY_DNS_ZONE_MOVER_ZONE_NAME = 'zone_name' satisfies keyof DnsZoneMover;

export const KEYS_DNS_ZONE_MOVER = [
  KEY_DNS_ZONE_MOVER_CHANGE,
  KEY_DNS_ZONE_MOVER_CHANGE_RATIO,
  KEY_DNS_ZONE_MOVER_ORGANIZATION_ID,
  KEY_DNS_ZONE_MOVER_PREVIOUS_QUERY_COUNT,
  KEY_DNS_ZONE_MOVER_QUERY_COUNT,
  KEY_DNS_ZONE_MOVER_ZONE_CREATED_ON,
  KEY_DNS_ZONE_MOVER_ZONE_NAME,
] as const satisfies (keyof DnsZoneMover)[];

export const KEY_DNS_ZONE_MOVERS_DIRECTION = 'direction' satisfies keyof DnsZoneMovers;
export const KEY_DNS_ZONE_MOVERS_PERIOD = 'period' satisfies keyof DnsZoneMovers;
export const KEY_DNS_ZONE_MOVERS_PERIOD_END = 'period_end' satisfies keyof DnsZoneMovers;
export const KEY_DNS_ZONE_MOVERS_PERIOD_START = 'period_start' satisfies keyof DnsZoneMovers;
export const KEY_DNS_ZONE_MOVERS_PREVIOUS_PERIOD_END = 'previous_period_end' satisfies keyof DnsZoneMovers;
export const KEY_DNS_ZONE_MOVERS_PREVIOUS_PERIOD_START = 'previous_period_start' satisfies keyof DnsZoneMovers;
export const KEY_DNS_ZONE_MOVERS_RESULTS = 'results' satisfies keyof DnsZoneMovers;
export const KEY_DNS_ZONE_MOVERS_STATISTICS_UPDATED_AT = 'statistics_updated_at' satisfies keyof DnsZoneMovers;

export const KEYS_DNS_ZONE_MOVERS = [
  KEY_DNS_ZONE_MOVERS_DIRECTION,
  KEY_DNS_ZONE_MOVERS_PERIOD,
  KEY_DNS_ZONE_MOVERS_PERIOD_END,
  KEY_DNS_ZONE_MOVERS_PERIOD_START,
  KEY_DNS_ZONE_MOVERS_PREVIOUS_PERIOD_END,
  KEY_DNS_ZONE_MOVERS_PREVIOUS_PERIOD_START,
  KEY_DNS_ZONE_MOVERS_RESULTS,
  KEY_DNS_ZONE_MOVERS_STATISTICS_UPDATED_AT,
] as const satisfies (keyof DnsZoneMovers)[];

export const KEY_DNS_ZONE_PATCH_RECORDS_BULK_COMMAND_COMMAND = 'command' satisfies keyof DnsZonePatchRecordsBulkCommand;
export const KEY_DNS_ZONE_PATCH_RECORDS_BULK_COMMAND_IDEMPOTENCY_KEY = 'idempotency_key' satisfies keyof DnsZonePatchRecordsBulkCommand;
export const KEY_DNS_ZONE_PATCH_RECORDS_BULK_COMMAND_PAYLOAD = 'payload' satisfies keyof DnsZonePatchRecordsBulkCommand;
export const KEY_DNS_ZONE_PATCH_RECORDS_BULK_COMMAND_VERSION = 'version' satisfies keyof DnsZonePatchRecordsBulkCommand;

export const KEYS_DNS_ZONE_PATCH_RECORDS_BULK_COMMAND = [
  KEY_DNS_ZONE_PATCH_RECORDS_BULK_COMMAND_COMMAND,
  KEY_DNS_ZONE_PATCH_RECORDS_BULK_COMMAND_IDEMPOTENCY_KEY,
  KEY_DNS_ZONE_PATCH_RECORDS_BULK_COMMAND_PAYLOAD,
  KEY_DNS_ZONE_PATCH_RECORDS_BULK_COMMAND_VERSION,
] as const satisfies (keyof DnsZonePatchRecordsBulkCommand)[];

export const KEY_DNS_ZONE_PATCH_RECORDS_BULK_INSTANCE_OPS = 'ops' satisfies keyof DnsZonePatchRecordsBulkInstance;
export const KEY_DNS_ZONE_PATCH_RECORDS_BULK_INSTANCE_ZONE_NAME = 'zone_name' satisfies keyof DnsZonePatchRecordsBulkInstance;

export const KEYS_DNS_ZONE_PATCH_RECORDS_BULK_INSTANCE = [
  KEY_DNS_ZONE_PATCH_RECORDS_BULK_INSTANCE_OPS,
  KEY_DNS_ZONE_PATCH_RECORDS_BULK_INSTANCE_ZONE_NAME,
] as const satisfies (keyof DnsZonePatchRecordsBulkInstance)[];

export const KEY_DNS_ZONE_PATCH_RECORDS_BULK_PAYLOAD_INSTANCES = 'instances' satisfies keyof DnsZonePatchRecordsBulkPayload;

export const KEYS_DNS_ZONE_PATCH_RECORDS_BULK_PAYLOAD = [
  KEY_DNS_ZONE_PATCH_RECORDS_BULK_PAYLOAD_INSTANCES,
] as const satisfies (keyof DnsZonePatchRecordsBulkPayload)[];

export const KEY_DNS_ZONE_PATCH_RECORDS_WORKER_PAYLOAD_OPERATION = 'operation' satisfies keyof DnsZonePatchRecordsWorkerPayload;
export const KEY_DNS_ZONE_PATCH_RECORDS_WORKER_PAYLOAD_TYPE = 'type' satisfies keyof DnsZonePatchRecordsWorkerPayload;
export const KEY_DNS_ZONE_PATCH_RECORDS_WORKER_PAYLOAD_ZONE = 'zone' satisfies keyof DnsZonePatchRecordsWorkerPayload;

export const KEYS_DNS_ZONE_PATCH_RECORDS_WORKER_PAYLOAD = [
  KEY_DNS_ZONE_PATCH_RECORDS_WORKER_PAYLOAD_OPERATION,
  KEY_DNS_ZONE_PATCH_RECORDS_WORKER_PAYLOAD_TYPE,
  KEY_DNS_ZONE_PATCH_RECORDS_WORKER_PAYLOAD_ZONE,
] as const satisfies (keyof DnsZonePatchRecordsWorkerPayload)[];

export const KEY_DNS_ZONE_PATCH_RRSETS_BULK_COMMAND_COMMAND = 'command' satisfies keyof DnsZonePatchRrsetsBulkCommand;
export const KEY_DNS_ZONE_PATCH_RRSETS_BULK_COMMAND_IDEMPOTENCY_KEY = 'idempotency_key' satisfies keyof DnsZonePatchRrsetsBulkCommand;
export const KEY_DNS_ZONE_PATCH_RRSETS_BULK_COMMAND_PAYLOAD = 'payload' satisfies keyof DnsZonePatchRrsetsBulkCommand;
export const KEY_DNS_ZONE_PATCH_RRSETS_BULK_COMMAND_VERSION = 'version' satisfies keyof DnsZonePatchRrsetsBulkCommand;

export const KEYS_DNS_ZONE_PATCH_RRSETS_BULK_COMMAND = [
  KEY_DNS_ZONE_PATCH_RRSETS_BULK_COMMAND_COMMAND,
  KEY_DNS_ZONE_PATCH_RRSETS_BULK_COMMAND_IDEMPOTENCY_KEY,
  KEY_DNS_ZONE_PATCH_RRSETS_BULK_COMMAND_PAYLOAD,
  KEY_DNS_ZONE_PATCH_RRSETS_BULK_COMMAND_VERSION,
] as const satisfies (keyof DnsZonePatchRrsetsBulkCommand)[];

export const KEY_DNS_ZONE_PATCH_RRSETS_BULK_INSTANCE_OPS = 'ops' satisfies keyof DnsZonePatchRrsetsBulkInstance;
export const KEY_DNS_ZONE_PATCH_RRSETS_BULK_INSTANCE_ZONE_NAME = 'zone_name' satisfies keyof DnsZonePatchRrsetsBulkInstance;

export const KEYS_DNS_ZONE_PATCH_RRSETS_BULK_INSTANCE = [
  KEY_DNS_ZONE_PATCH_RRSETS_BULK_INSTANCE_OPS,
  KEY_DNS_ZONE_PATCH_RRSETS_BULK_INSTANCE_ZONE_NAME,
] as const satisfies (keyof DnsZonePatchRrsetsBulkInstance)[];

export const KEY_DNS_ZONE_PATCH_RRSETS_BULK_PAYLOAD_INSTANCES = 'instances' satisfies keyof DnsZonePatchRrsetsBulkPayload;

export const KEYS_DNS_ZONE_PATCH_RRSETS_BULK_PAYLOAD = [
  KEY_DNS_ZONE_PATCH_RRSETS_BULK_PAYLOAD_INSTANCES,
] as const satisfies (keyof DnsZonePatchRrsetsBulkPayload)[];

export const KEY_DNS_ZONE_PATCH_RRSETS_WORKER_PAYLOAD_OPERATION = 'operation' satisfies keyof DnsZonePatchRrsetsWorkerPayload;
export const KEY_DNS_ZONE_PATCH_RRSETS_WORKER_PAYLOAD_TYPE = 'type' satisfies keyof DnsZonePatchRrsetsWorkerPayload;
export const KEY_DNS_ZONE_PATCH_RRSETS_WORKER_PAYLOAD_ZONE = 'zone' satisfies keyof DnsZonePatchRrsetsWorkerPayload;

export const KEYS_DNS_ZONE_PATCH_RRSETS_WORKER_PAYLOAD = [
  KEY_DNS_ZONE_PATCH_RRSETS_WORKER_PAYLOAD_OPERATION,
  KEY_DNS_ZONE_PATCH_RRSETS_WORKER_PAYLOAD_TYPE,
  KEY_DNS_ZONE_PATCH_RRSETS_WORKER_PAYLOAD_ZONE,
] as const satisfies (keyof DnsZonePatchRrsetsWorkerPayload)[];

export const KEY_DNS_ZONE_RECORDS_PATCH_OPS_OPS = 'ops' satisfies keyof DnsZoneRecordsPatchOps;

export const KEYS_DNS_ZONE_RECORDS_PATCH_OPS = [
  KEY_DNS_ZONE_RECORDS_PATCH_OPS_OPS,
] as const satisfies (keyof DnsZoneRecordsPatchOps)[];

export const KEY_DNS_ZONE_CREATED_ON = 'created_on' satisfies keyof DnsZone;
export const KEY_DNS_ZONE_DNS_ZONE_ID = 'dns_zone_id' satisfies keyof DnsZone;
export const KEY_DNS_ZONE_DNSSEC_STATUS = 'dnssec_status' satisfies keyof DnsZone;
export const KEY_DNS_ZONE_DOMAIN_PARTS = 'domain_parts' satisfies keyof DnsZone;
export const KEY_DNS_ZONE_NAME = 'name' satisfies keyof DnsZone;
export const KEY_DNS_ZONE_RRSETS = 'rrsets' satisfies keyof DnsZone;
export const KEY_DNS_ZONE_TAGS = 'tags' satisfies keyof DnsZone;
export const KEY_DNS_ZONE_UPDATED_ON = 'updated_on' satisfies keyof DnsZone;
export const KEY_DNS_ZONE_VANITY_NAMESERVER_SET_ID = 'vanity_nameserver_set_id' satisfies keyof DnsZone;

export const KEYS_DNS_ZONE = [
  KEY_DNS_ZONE_CREATED_ON,
  KEY_DNS_ZONE_DNS_ZONE_ID,
  KEY_DNS_ZONE_DNSSEC_STATUS,
  KEY_DNS_ZONE_DOMAIN_PARTS,
  KEY_DNS_ZONE_NAME,
  KEY_DNS_ZONE_RRSETS,
  KEY_DNS_ZONE_TAGS,
  KEY_DNS_ZONE_UPDATED_ON,
  KEY_DNS_ZONE_VANITY_NAMESERVER_SET_ID,
] as const satisfies (keyof DnsZone)[];

export const KEY_DNS_ZONE_RESTAMP_VANITY_NS_BULK_COMMAND_COMMAND = 'command' satisfies keyof DnsZoneRestampVanityNsBulkCommand;
export const KEY_DNS_ZONE_RESTAMP_VANITY_NS_BULK_COMMAND_IDEMPOTENCY_KEY = 'idempotency_key' satisfies keyof DnsZoneRestampVanityNsBulkCommand;
export const KEY_DNS_ZONE_RESTAMP_VANITY_NS_BULK_COMMAND_PAYLOAD = 'payload' satisfies keyof DnsZoneRestampVanityNsBulkCommand;
export const KEY_DNS_ZONE_RESTAMP_VANITY_NS_BULK_COMMAND_VERSION = 'version' satisfies keyof DnsZoneRestampVanityNsBulkCommand;

export const KEYS_DNS_ZONE_RESTAMP_VANITY_NS_BULK_COMMAND = [
  KEY_DNS_ZONE_RESTAMP_VANITY_NS_BULK_COMMAND_COMMAND,
  KEY_DNS_ZONE_RESTAMP_VANITY_NS_BULK_COMMAND_IDEMPOTENCY_KEY,
  KEY_DNS_ZONE_RESTAMP_VANITY_NS_BULK_COMMAND_PAYLOAD,
  KEY_DNS_ZONE_RESTAMP_VANITY_NS_BULK_COMMAND_VERSION,
] as const satisfies (keyof DnsZoneRestampVanityNsBulkCommand)[];

export const KEY_DNS_ZONE_RESTAMP_VANITY_NS_BULK_INSTANCE_NAME = 'name' satisfies keyof DnsZoneRestampVanityNsBulkInstance;
export const KEY_DNS_ZONE_RESTAMP_VANITY_NS_BULK_INSTANCE_VANITY_NAMESERVER_SET_ID = 'vanity_nameserver_set_id' satisfies keyof DnsZoneRestampVanityNsBulkInstance;

export const KEYS_DNS_ZONE_RESTAMP_VANITY_NS_BULK_INSTANCE = [
  KEY_DNS_ZONE_RESTAMP_VANITY_NS_BULK_INSTANCE_NAME,
  KEY_DNS_ZONE_RESTAMP_VANITY_NS_BULK_INSTANCE_VANITY_NAMESERVER_SET_ID,
] as const satisfies (keyof DnsZoneRestampVanityNsBulkInstance)[];

export const KEY_DNS_ZONE_RESTAMP_VANITY_NS_BULK_PAYLOAD_INSTANCES = 'instances' satisfies keyof DnsZoneRestampVanityNsBulkPayload;
export const KEY_DNS_ZONE_RESTAMP_VANITY_NS_BULK_PAYLOAD_TEMPLATE = 'template' satisfies keyof DnsZoneRestampVanityNsBulkPayload;

export const KEYS_DNS_ZONE_RESTAMP_VANITY_NS_BULK_PAYLOAD = [
  KEY_DNS_ZONE_RESTAMP_VANITY_NS_BULK_PAYLOAD_INSTANCES,
  KEY_DNS_ZONE_RESTAMP_VANITY_NS_BULK_PAYLOAD_TEMPLATE,
] as const satisfies (keyof DnsZoneRestampVanityNsBulkPayload)[];

export const KEY_DNS_ZONE_RESTAMP_VANITY_NS_BULK_TEMPLATE_VANITY_NAMESERVER_SET_ID = 'vanity_nameserver_set_id' satisfies keyof DnsZoneRestampVanityNsBulkTemplate;

export const KEYS_DNS_ZONE_RESTAMP_VANITY_NS_BULK_TEMPLATE = [
  KEY_DNS_ZONE_RESTAMP_VANITY_NS_BULK_TEMPLATE_VANITY_NAMESERVER_SET_ID,
] as const satisfies (keyof DnsZoneRestampVanityNsBulkTemplate)[];

export const KEY_DNS_ZONE_RESTAMP_VANITY_NS_WORKER_PAYLOAD_OPERATION = 'operation' satisfies keyof DnsZoneRestampVanityNsWorkerPayload;
export const KEY_DNS_ZONE_RESTAMP_VANITY_NS_WORKER_PAYLOAD_TYPE = 'type' satisfies keyof DnsZoneRestampVanityNsWorkerPayload;
export const KEY_DNS_ZONE_RESTAMP_VANITY_NS_WORKER_PAYLOAD_ZONE = 'zone' satisfies keyof DnsZoneRestampVanityNsWorkerPayload;

export const KEYS_DNS_ZONE_RESTAMP_VANITY_NS_WORKER_PAYLOAD = [
  KEY_DNS_ZONE_RESTAMP_VANITY_NS_WORKER_PAYLOAD_OPERATION,
  KEY_DNS_ZONE_RESTAMP_VANITY_NS_WORKER_PAYLOAD_TYPE,
  KEY_DNS_ZONE_RESTAMP_VANITY_NS_WORKER_PAYLOAD_ZONE,
] as const satisfies (keyof DnsZoneRestampVanityNsWorkerPayload)[];

export const KEY_DNS_ZONE_RRSETS_CREATE_RRSETS = 'rrsets' satisfies keyof DnsZoneRrsetsCreate;

export const KEYS_DNS_ZONE_RRSETS_CREATE = [
  KEY_DNS_ZONE_RRSETS_CREATE_RRSETS,
] as const satisfies (keyof DnsZoneRrsetsCreate)[];

export const KEY_DNS_ZONE_RRSETS_PATCH_OPS_OPS = 'ops' satisfies keyof DnsZoneRrsetsPatchOps;

export const KEYS_DNS_ZONE_RRSETS_PATCH_OPS = [
  KEY_DNS_ZONE_RRSETS_PATCH_OPS_OPS,
] as const satisfies (keyof DnsZoneRrsetsPatchOps)[];

export const KEY_DNS_ZONE_SUMMARY_TOTAL_ZONES = 'total_zones' satisfies keyof DnsZoneSummary;
export const KEY_DNS_ZONE_SUMMARY_ZONES_BY_DNSSEC = 'zones_by_dnssec' satisfies keyof DnsZoneSummary;

export const KEYS_DNS_ZONE_SUMMARY = [
  KEY_DNS_ZONE_SUMMARY_TOTAL_ZONES,
  KEY_DNS_ZONE_SUMMARY_ZONES_BY_DNSSEC,
] as const satisfies (keyof DnsZoneSummary)[];

export const KEY_DNS_ZONE_UPDATE_BULK_COMMAND_COMMAND = 'command' satisfies keyof DnsZoneUpdateBulkCommand;
export const KEY_DNS_ZONE_UPDATE_BULK_COMMAND_IDEMPOTENCY_KEY = 'idempotency_key' satisfies keyof DnsZoneUpdateBulkCommand;
export const KEY_DNS_ZONE_UPDATE_BULK_COMMAND_PAYLOAD = 'payload' satisfies keyof DnsZoneUpdateBulkCommand;
export const KEY_DNS_ZONE_UPDATE_BULK_COMMAND_VERSION = 'version' satisfies keyof DnsZoneUpdateBulkCommand;

export const KEYS_DNS_ZONE_UPDATE_BULK_COMMAND = [
  KEY_DNS_ZONE_UPDATE_BULK_COMMAND_COMMAND,
  KEY_DNS_ZONE_UPDATE_BULK_COMMAND_IDEMPOTENCY_KEY,
  KEY_DNS_ZONE_UPDATE_BULK_COMMAND_PAYLOAD,
  KEY_DNS_ZONE_UPDATE_BULK_COMMAND_VERSION,
] as const satisfies (keyof DnsZoneUpdateBulkCommand)[];

export const KEY_DNS_ZONE_UPDATE_BULK_INSTANCE_DNSSEC_STATUS = 'dnssec_status' satisfies keyof DnsZoneUpdateBulkInstance;
export const KEY_DNS_ZONE_UPDATE_BULK_INSTANCE_NAME = 'name' satisfies keyof DnsZoneUpdateBulkInstance;
export const KEY_DNS_ZONE_UPDATE_BULK_INSTANCE_RRSETS = 'rrsets' satisfies keyof DnsZoneUpdateBulkInstance;

export const KEYS_DNS_ZONE_UPDATE_BULK_INSTANCE = [
  KEY_DNS_ZONE_UPDATE_BULK_INSTANCE_DNSSEC_STATUS,
  KEY_DNS_ZONE_UPDATE_BULK_INSTANCE_NAME,
  KEY_DNS_ZONE_UPDATE_BULK_INSTANCE_RRSETS,
] as const satisfies (keyof DnsZoneUpdateBulkInstance)[];

export const KEY_DNS_ZONE_UPDATE_BULK_PAYLOAD_INSTANCES = 'instances' satisfies keyof DnsZoneUpdateBulkPayload;
export const KEY_DNS_ZONE_UPDATE_BULK_PAYLOAD_TEMPLATE = 'template' satisfies keyof DnsZoneUpdateBulkPayload;

export const KEYS_DNS_ZONE_UPDATE_BULK_PAYLOAD = [
  KEY_DNS_ZONE_UPDATE_BULK_PAYLOAD_INSTANCES,
  KEY_DNS_ZONE_UPDATE_BULK_PAYLOAD_TEMPLATE,
] as const satisfies (keyof DnsZoneUpdateBulkPayload)[];

export const KEY_DNS_ZONE_UPDATE_BULK_TEMPLATE_DNSSEC_STATUS = 'dnssec_status' satisfies keyof DnsZoneUpdateBulkTemplate;
export const KEY_DNS_ZONE_UPDATE_BULK_TEMPLATE_RRSETS = 'rrsets' satisfies keyof DnsZoneUpdateBulkTemplate;

export const KEYS_DNS_ZONE_UPDATE_BULK_TEMPLATE = [
  KEY_DNS_ZONE_UPDATE_BULK_TEMPLATE_DNSSEC_STATUS,
  KEY_DNS_ZONE_UPDATE_BULK_TEMPLATE_RRSETS,
] as const satisfies (keyof DnsZoneUpdateBulkTemplate)[];

export const KEY_DNS_ZONE_UPDATE_COMMAND_COMMAND = 'command' satisfies keyof DnsZoneUpdateCommand;
export const KEY_DNS_ZONE_UPDATE_COMMAND_IDEMPOTENCY_KEY = 'idempotency_key' satisfies keyof DnsZoneUpdateCommand;
export const KEY_DNS_ZONE_UPDATE_COMMAND_PAYLOAD = 'payload' satisfies keyof DnsZoneUpdateCommand;
export const KEY_DNS_ZONE_UPDATE_COMMAND_VERSION = 'version' satisfies keyof DnsZoneUpdateCommand;

export const KEYS_DNS_ZONE_UPDATE_COMMAND = [
  KEY_DNS_ZONE_UPDATE_COMMAND_COMMAND,
  KEY_DNS_ZONE_UPDATE_COMMAND_IDEMPOTENCY_KEY,
  KEY_DNS_ZONE_UPDATE_COMMAND_PAYLOAD,
  KEY_DNS_ZONE_UPDATE_COMMAND_VERSION,
] as const satisfies (keyof DnsZoneUpdateCommand)[];

export const KEY_DNS_ZONE_UPDATE_PAYLOAD_DATA_DNSSEC_STATUS = 'dnssec_status' satisfies keyof DnsZoneUpdatePayloadData;
export const KEY_DNS_ZONE_UPDATE_PAYLOAD_DATA_NAME = 'name' satisfies keyof DnsZoneUpdatePayloadData;
export const KEY_DNS_ZONE_UPDATE_PAYLOAD_DATA_RRSETS = 'rrsets' satisfies keyof DnsZoneUpdatePayloadData;
export const KEY_DNS_ZONE_UPDATE_PAYLOAD_DATA_VANITY_NAMESERVER_SET_ID = 'vanity_nameserver_set_id' satisfies keyof DnsZoneUpdatePayloadData;

export const KEYS_DNS_ZONE_UPDATE_PAYLOAD_DATA = [
  KEY_DNS_ZONE_UPDATE_PAYLOAD_DATA_DNSSEC_STATUS,
  KEY_DNS_ZONE_UPDATE_PAYLOAD_DATA_NAME,
  KEY_DNS_ZONE_UPDATE_PAYLOAD_DATA_RRSETS,
  KEY_DNS_ZONE_UPDATE_PAYLOAD_DATA_VANITY_NAMESERVER_SET_ID,
] as const satisfies (keyof DnsZoneUpdatePayloadData)[];

export const KEY_DNS_ZONE_UPDATE_WORKER_PAYLOAD_OPERATION = 'operation' satisfies keyof DnsZoneUpdateWorkerPayload;
export const KEY_DNS_ZONE_UPDATE_WORKER_PAYLOAD_TYPE = 'type' satisfies keyof DnsZoneUpdateWorkerPayload;
export const KEY_DNS_ZONE_UPDATE_WORKER_PAYLOAD_ZONE = 'zone' satisfies keyof DnsZoneUpdateWorkerPayload;

export const KEYS_DNS_ZONE_UPDATE_WORKER_PAYLOAD = [
  KEY_DNS_ZONE_UPDATE_WORKER_PAYLOAD_OPERATION,
  KEY_DNS_ZONE_UPDATE_WORKER_PAYLOAD_TYPE,
  KEY_DNS_ZONE_UPDATE_WORKER_PAYLOAD_ZONE,
] as const satisfies (keyof DnsZoneUpdateWorkerPayload)[];

export const KEY_DNS_ZONE_VANITY_SET_UPDATE_RES_ZONE = 'zone' satisfies keyof DnsZoneVanitySetUpdateRes;

export const KEYS_DNS_ZONE_VANITY_SET_UPDATE_RES = [
  KEY_DNS_ZONE_VANITY_SET_UPDATE_RES_ZONE,
] as const satisfies (keyof DnsZoneVanitySetUpdateRes)[];

export const KEY_DOMAIN_AMS_ACCOUNT_REGISTRY = 'registry' satisfies keyof DomainAmsAccount;
export const KEY_DOMAIN_AMS_ACCOUNT_REGISTRY_ACCOUNT_ID = 'registry_account_id' satisfies keyof DomainAmsAccount;
export const KEY_DOMAIN_AMS_ACCOUNT_TYPE = 'type' satisfies keyof DomainAmsAccount;

export const KEYS_DOMAIN_AMS_ACCOUNT = [
  KEY_DOMAIN_AMS_ACCOUNT_REGISTRY,
  KEY_DOMAIN_AMS_ACCOUNT_REGISTRY_ACCOUNT_ID,
  KEY_DOMAIN_AMS_ACCOUNT_TYPE,
] as const satisfies (keyof DomainAmsAccount)[];

export const KEY_DOMAIN_AUTH_CODE_AUTH_CODE = 'auth_code' satisfies keyof DomainAuthCode;
export const KEY_DOMAIN_AUTH_CODE_AUTH_CODE_EXPIRES_ON = 'auth_code_expires_on' satisfies keyof DomainAuthCode;
export const KEY_DOMAIN_AUTH_CODE_DELIVERY = 'delivery' satisfies keyof DomainAuthCode;
export const KEY_DOMAIN_AUTH_CODE_NAME = 'name' satisfies keyof DomainAuthCode;
export const KEY_DOMAIN_AUTH_CODE_RECIPIENTS = 'recipients' satisfies keyof DomainAuthCode;

export const KEYS_DOMAIN_AUTH_CODE = [
  KEY_DOMAIN_AUTH_CODE_AUTH_CODE,
  KEY_DOMAIN_AUTH_CODE_AUTH_CODE_EXPIRES_ON,
  KEY_DOMAIN_AUTH_CODE_DELIVERY,
  KEY_DOMAIN_AUTH_CODE_NAME,
  KEY_DOMAIN_AUTH_CODE_RECIPIENTS,
] as const satisfies (keyof DomainAuthCode)[];

export const KEY_DOMAIN_AUTHINFO2_NAME = 'name' satisfies keyof DomainAuthinfo2;
export const KEY_DOMAIN_AUTHINFO2_SUCCESS = 'success' satisfies keyof DomainAuthinfo2;

export const KEYS_DOMAIN_AUTHINFO2 = [
  KEY_DOMAIN_AUTHINFO2_NAME,
  KEY_DOMAIN_AUTHINFO2_SUCCESS,
] as const satisfies (keyof DomainAuthinfo2)[];

export const KEY_DOMAIN_AVAILABILITY_DOMAIN = 'domain' satisfies keyof DomainAvailability;
export const KEY_DOMAIN_AVAILABILITY_DOMAIN_ACE = 'domain_ace' satisfies keyof DomainAvailability;
export const KEY_DOMAIN_AVAILABILITY_DOMAIN_UNICODE = 'domain_unicode' satisfies keyof DomainAvailability;
export const KEY_DOMAIN_AVAILABILITY_ERROR = 'error' satisfies keyof DomainAvailability;
export const KEY_DOMAIN_AVAILABILITY_IS_PREMIUM = 'is_premium' satisfies keyof DomainAvailability;
export const KEY_DOMAIN_AVAILABILITY_MARKETPLACE = 'marketplace' satisfies keyof DomainAvailability;
export const KEY_DOMAIN_AVAILABILITY_STATUS = 'status' satisfies keyof DomainAvailability;

export const KEYS_DOMAIN_AVAILABILITY = [
  KEY_DOMAIN_AVAILABILITY_DOMAIN,
  KEY_DOMAIN_AVAILABILITY_DOMAIN_ACE,
  KEY_DOMAIN_AVAILABILITY_DOMAIN_UNICODE,
  KEY_DOMAIN_AVAILABILITY_ERROR,
  KEY_DOMAIN_AVAILABILITY_IS_PREMIUM,
  KEY_DOMAIN_AVAILABILITY_MARKETPLACE,
  KEY_DOMAIN_AVAILABILITY_STATUS,
] as const satisfies (keyof DomainAvailability)[];

export const KEY_DOMAIN_AVAILABILITY_ERROR_CODE = 'code' satisfies keyof DomainAvailabilityError;
export const KEY_DOMAIN_AVAILABILITY_ERROR_DETAIL = 'detail' satisfies keyof DomainAvailabilityError;
export const KEY_DOMAIN_AVAILABILITY_ERROR_ERRORS = 'errors' satisfies keyof DomainAvailabilityError;
export const KEY_DOMAIN_AVAILABILITY_ERROR_MESSAGE = 'message' satisfies keyof DomainAvailabilityError;
export const KEY_DOMAIN_AVAILABILITY_ERROR_STATUS = 'status' satisfies keyof DomainAvailabilityError;
export const KEY_DOMAIN_AVAILABILITY_ERROR_TITLE = 'title' satisfies keyof DomainAvailabilityError;
export const KEY_DOMAIN_AVAILABILITY_ERROR_TLD = 'tld' satisfies keyof DomainAvailabilityError;
export const KEY_DOMAIN_AVAILABILITY_ERROR_TYPE = 'type' satisfies keyof DomainAvailabilityError;

export const KEYS_DOMAIN_AVAILABILITY_ERROR = [
  KEY_DOMAIN_AVAILABILITY_ERROR_CODE,
  KEY_DOMAIN_AVAILABILITY_ERROR_DETAIL,
  KEY_DOMAIN_AVAILABILITY_ERROR_ERRORS,
  KEY_DOMAIN_AVAILABILITY_ERROR_MESSAGE,
  KEY_DOMAIN_AVAILABILITY_ERROR_STATUS,
  KEY_DOMAIN_AVAILABILITY_ERROR_TITLE,
  KEY_DOMAIN_AVAILABILITY_ERROR_TLD,
  KEY_DOMAIN_AVAILABILITY_ERROR_TYPE,
] as const satisfies (keyof DomainAvailabilityError)[];

export const KEY_DOMAIN_AVAILABILITY_META_PROCESSING_TIME_MS = 'processing_time_ms' satisfies keyof DomainAvailabilityMeta;
export const KEY_DOMAIN_AVAILABILITY_META_TOTAL = 'total' satisfies keyof DomainAvailabilityMeta;

export const KEYS_DOMAIN_AVAILABILITY_META = [
  KEY_DOMAIN_AVAILABILITY_META_PROCESSING_TIME_MS,
  KEY_DOMAIN_AVAILABILITY_META_TOTAL,
] as const satisfies (keyof DomainAvailabilityMeta)[];

export const KEY_DOMAIN_AVAILABILITY_REQUEST_DOMAINS = 'domains' satisfies keyof DomainAvailabilityRequest;
export const KEY_DOMAIN_AVAILABILITY_REQUEST_MARKETPLACES = 'marketplaces' satisfies keyof DomainAvailabilityRequest;

export const KEYS_DOMAIN_AVAILABILITY_REQUEST = [
  KEY_DOMAIN_AVAILABILITY_REQUEST_DOMAINS,
  KEY_DOMAIN_AVAILABILITY_REQUEST_MARKETPLACES,
] as const satisfies (keyof DomainAvailabilityRequest)[];

export const KEY_DOMAIN_BESTELLSYSTEM_CREDENTIAL_CREATE_CREDENTIALS = 'credentials' satisfies keyof DomainBestellsystemCredentialCreate;
export const KEY_DOMAIN_BESTELLSYSTEM_CREDENTIAL_CREATE_NAME = 'name' satisfies keyof DomainBestellsystemCredentialCreate;
export const KEY_DOMAIN_BESTELLSYSTEM_CREDENTIAL_CREATE_REGISTRAR = 'registrar' satisfies keyof DomainBestellsystemCredentialCreate;

export const KEYS_DOMAIN_BESTELLSYSTEM_CREDENTIAL_CREATE = [
  KEY_DOMAIN_BESTELLSYSTEM_CREDENTIAL_CREATE_CREDENTIALS,
  KEY_DOMAIN_BESTELLSYSTEM_CREDENTIAL_CREATE_NAME,
  KEY_DOMAIN_BESTELLSYSTEM_CREDENTIAL_CREATE_REGISTRAR,
] as const satisfies (keyof DomainBestellsystemCredentialCreate)[];

export const KEY_DOMAIN_BESTELLSYSTEM_CREDENTIAL_UPDATE_CREDENTIALS = 'credentials' satisfies keyof DomainBestellsystemCredentialUpdate;
export const KEY_DOMAIN_BESTELLSYSTEM_CREDENTIAL_UPDATE_REGISTRAR = 'registrar' satisfies keyof DomainBestellsystemCredentialUpdate;

export const KEYS_DOMAIN_BESTELLSYSTEM_CREDENTIAL_UPDATE = [
  KEY_DOMAIN_BESTELLSYSTEM_CREDENTIAL_UPDATE_CREDENTIALS,
  KEY_DOMAIN_BESTELLSYSTEM_CREDENTIAL_UPDATE_REGISTRAR,
] as const satisfies (keyof DomainBestellsystemCredentialUpdate)[];

export const KEY_DOMAIN_BESTELLSYSTEM_CREDENTIALS_PASSWORD = 'password' satisfies keyof DomainBestellsystemCredentials;
export const KEY_DOMAIN_BESTELLSYSTEM_CREDENTIALS_USERNAME = 'username' satisfies keyof DomainBestellsystemCredentials;

export const KEYS_DOMAIN_BESTELLSYSTEM_CREDENTIALS = [
  KEY_DOMAIN_BESTELLSYSTEM_CREDENTIALS_PASSWORD,
  KEY_DOMAIN_BESTELLSYSTEM_CREDENTIALS_USERNAME,
] as const satisfies (keyof DomainBestellsystemCredentials)[];

export const KEY_DOMAIN_CHECK_RESULTS = 'results' satisfies keyof DomainCheck;

export const KEYS_DOMAIN_CHECK = [
  KEY_DOMAIN_CHECK_RESULTS,
] as const satisfies (keyof DomainCheck)[];

export const KEY_DOMAIN_CONTACT_ATTRIBUTES = 'attributes' satisfies keyof DomainContact;
export const KEY_DOMAIN_CONTACT_CONTACT_ID = 'contact_id' satisfies keyof DomainContact;
export const KEY_DOMAIN_CONTACT_CONTACT_TYPE = 'contact_type' satisfies keyof DomainContact;

export const KEYS_DOMAIN_CONTACT = [
  KEY_DOMAIN_CONTACT_ATTRIBUTES,
  KEY_DOMAIN_CONTACT_CONTACT_ID,
  KEY_DOMAIN_CONTACT_CONTACT_TYPE,
] as const satisfies (keyof DomainContact)[];

export const KEY_DOMAIN_CREATE_ATTRIBUTES = 'attributes' satisfies keyof DomainCreate;
export const KEY_DOMAIN_CREATE_AUTH_CODE = 'auth_code' satisfies keyof DomainCreate;
export const KEY_DOMAIN_CREATE_CLAIMS_NOTICE_ACCEPTANCE_HASH = 'claims_notice_acceptance_hash' satisfies keyof DomainCreate;
export const KEY_DOMAIN_CREATE_CONTACTS = 'contacts' satisfies keyof DomainCreate;
export const KEY_DOMAIN_CREATE_CREATE_ZONE = 'create_zone' satisfies keyof DomainCreate;
export const KEY_DOMAIN_CREATE_CUSTOM_FIELDS = 'custom_fields' satisfies keyof DomainCreate;
export const KEY_DOMAIN_CREATE_EXPECTED_PRICE = 'expected_price' satisfies keyof DomainCreate;
export const KEY_DOMAIN_CREATE_NAME = 'name' satisfies keyof DomainCreate;
export const KEY_DOMAIN_CREATE_NAMESERVERS = 'nameservers' satisfies keyof DomainCreate;
export const KEY_DOMAIN_CREATE_PERIOD = 'period' satisfies keyof DomainCreate;
export const KEY_DOMAIN_CREATE_RENEWAL_MODE = 'renewal_mode' satisfies keyof DomainCreate;

export const KEYS_DOMAIN_CREATE = [
  KEY_DOMAIN_CREATE_ATTRIBUTES,
  KEY_DOMAIN_CREATE_AUTH_CODE,
  KEY_DOMAIN_CREATE_CLAIMS_NOTICE_ACCEPTANCE_HASH,
  KEY_DOMAIN_CREATE_CONTACTS,
  KEY_DOMAIN_CREATE_CREATE_ZONE,
  KEY_DOMAIN_CREATE_CUSTOM_FIELDS,
  KEY_DOMAIN_CREATE_EXPECTED_PRICE,
  KEY_DOMAIN_CREATE_NAME,
  KEY_DOMAIN_CREATE_NAMESERVERS,
  KEY_DOMAIN_CREATE_PERIOD,
  KEY_DOMAIN_CREATE_RENEWAL_MODE,
] as const satisfies (keyof DomainCreate)[];

export const KEY_DOMAIN_CREATE_BULK_COMMAND_COMMAND = 'command' satisfies keyof DomainCreateBulkCommand;
export const KEY_DOMAIN_CREATE_BULK_COMMAND_IDEMPOTENCY_KEY = 'idempotency_key' satisfies keyof DomainCreateBulkCommand;
export const KEY_DOMAIN_CREATE_BULK_COMMAND_PAYLOAD = 'payload' satisfies keyof DomainCreateBulkCommand;
export const KEY_DOMAIN_CREATE_BULK_COMMAND_VERSION = 'version' satisfies keyof DomainCreateBulkCommand;

export const KEYS_DOMAIN_CREATE_BULK_COMMAND = [
  KEY_DOMAIN_CREATE_BULK_COMMAND_COMMAND,
  KEY_DOMAIN_CREATE_BULK_COMMAND_IDEMPOTENCY_KEY,
  KEY_DOMAIN_CREATE_BULK_COMMAND_PAYLOAD,
  KEY_DOMAIN_CREATE_BULK_COMMAND_VERSION,
] as const satisfies (keyof DomainCreateBulkCommand)[];

export const KEY_DOMAIN_CREATE_BULK_INSTANCE_ATTRIBUTES = 'attributes' satisfies keyof DomainCreateBulkInstance;
export const KEY_DOMAIN_CREATE_BULK_INSTANCE_AUTH_CODE = 'auth_code' satisfies keyof DomainCreateBulkInstance;
export const KEY_DOMAIN_CREATE_BULK_INSTANCE_CONTACTS = 'contacts' satisfies keyof DomainCreateBulkInstance;
export const KEY_DOMAIN_CREATE_BULK_INSTANCE_CREATE_ZONE = 'create_zone' satisfies keyof DomainCreateBulkInstance;
export const KEY_DOMAIN_CREATE_BULK_INSTANCE_CUSTOM_FIELDS = 'custom_fields' satisfies keyof DomainCreateBulkInstance;
export const KEY_DOMAIN_CREATE_BULK_INSTANCE_EXPECTED_PRICE = 'expected_price' satisfies keyof DomainCreateBulkInstance;
export const KEY_DOMAIN_CREATE_BULK_INSTANCE_NAME = 'name' satisfies keyof DomainCreateBulkInstance;
export const KEY_DOMAIN_CREATE_BULK_INSTANCE_NAMESERVERS = 'nameservers' satisfies keyof DomainCreateBulkInstance;
export const KEY_DOMAIN_CREATE_BULK_INSTANCE_PERIOD = 'period' satisfies keyof DomainCreateBulkInstance;
export const KEY_DOMAIN_CREATE_BULK_INSTANCE_RENEWAL_MODE = 'renewal_mode' satisfies keyof DomainCreateBulkInstance;

export const KEYS_DOMAIN_CREATE_BULK_INSTANCE = [
  KEY_DOMAIN_CREATE_BULK_INSTANCE_ATTRIBUTES,
  KEY_DOMAIN_CREATE_BULK_INSTANCE_AUTH_CODE,
  KEY_DOMAIN_CREATE_BULK_INSTANCE_CONTACTS,
  KEY_DOMAIN_CREATE_BULK_INSTANCE_CREATE_ZONE,
  KEY_DOMAIN_CREATE_BULK_INSTANCE_CUSTOM_FIELDS,
  KEY_DOMAIN_CREATE_BULK_INSTANCE_EXPECTED_PRICE,
  KEY_DOMAIN_CREATE_BULK_INSTANCE_NAME,
  KEY_DOMAIN_CREATE_BULK_INSTANCE_NAMESERVERS,
  KEY_DOMAIN_CREATE_BULK_INSTANCE_PERIOD,
  KEY_DOMAIN_CREATE_BULK_INSTANCE_RENEWAL_MODE,
] as const satisfies (keyof DomainCreateBulkInstance)[];

export const KEY_DOMAIN_CREATE_BULK_PAYLOAD_INSTANCES = 'instances' satisfies keyof DomainCreateBulkPayload;
export const KEY_DOMAIN_CREATE_BULK_PAYLOAD_TEMPLATE = 'template' satisfies keyof DomainCreateBulkPayload;

export const KEYS_DOMAIN_CREATE_BULK_PAYLOAD = [
  KEY_DOMAIN_CREATE_BULK_PAYLOAD_INSTANCES,
  KEY_DOMAIN_CREATE_BULK_PAYLOAD_TEMPLATE,
] as const satisfies (keyof DomainCreateBulkPayload)[];

export const KEY_DOMAIN_CREATE_BULK_TEMPLATE_ATTRIBUTES = 'attributes' satisfies keyof DomainCreateBulkTemplate;
export const KEY_DOMAIN_CREATE_BULK_TEMPLATE_AUTH_CODE = 'auth_code' satisfies keyof DomainCreateBulkTemplate;
export const KEY_DOMAIN_CREATE_BULK_TEMPLATE_CONTACTS = 'contacts' satisfies keyof DomainCreateBulkTemplate;
export const KEY_DOMAIN_CREATE_BULK_TEMPLATE_CREATE_ZONE = 'create_zone' satisfies keyof DomainCreateBulkTemplate;
export const KEY_DOMAIN_CREATE_BULK_TEMPLATE_CUSTOM_FIELDS = 'custom_fields' satisfies keyof DomainCreateBulkTemplate;
export const KEY_DOMAIN_CREATE_BULK_TEMPLATE_NAMESERVERS = 'nameservers' satisfies keyof DomainCreateBulkTemplate;
export const KEY_DOMAIN_CREATE_BULK_TEMPLATE_PERIOD = 'period' satisfies keyof DomainCreateBulkTemplate;
export const KEY_DOMAIN_CREATE_BULK_TEMPLATE_RENEWAL_MODE = 'renewal_mode' satisfies keyof DomainCreateBulkTemplate;

export const KEYS_DOMAIN_CREATE_BULK_TEMPLATE = [
  KEY_DOMAIN_CREATE_BULK_TEMPLATE_ATTRIBUTES,
  KEY_DOMAIN_CREATE_BULK_TEMPLATE_AUTH_CODE,
  KEY_DOMAIN_CREATE_BULK_TEMPLATE_CONTACTS,
  KEY_DOMAIN_CREATE_BULK_TEMPLATE_CREATE_ZONE,
  KEY_DOMAIN_CREATE_BULK_TEMPLATE_CUSTOM_FIELDS,
  KEY_DOMAIN_CREATE_BULK_TEMPLATE_NAMESERVERS,
  KEY_DOMAIN_CREATE_BULK_TEMPLATE_PERIOD,
  KEY_DOMAIN_CREATE_BULK_TEMPLATE_RENEWAL_MODE,
] as const satisfies (keyof DomainCreateBulkTemplate)[];

export const KEY_DOMAIN_CREATE_COMMAND_COMMAND = 'command' satisfies keyof DomainCreateCommand;
export const KEY_DOMAIN_CREATE_COMMAND_IDEMPOTENCY_KEY = 'idempotency_key' satisfies keyof DomainCreateCommand;
export const KEY_DOMAIN_CREATE_COMMAND_PAYLOAD = 'payload' satisfies keyof DomainCreateCommand;
export const KEY_DOMAIN_CREATE_COMMAND_VERSION = 'version' satisfies keyof DomainCreateCommand;

export const KEYS_DOMAIN_CREATE_COMMAND = [
  KEY_DOMAIN_CREATE_COMMAND_COMMAND,
  KEY_DOMAIN_CREATE_COMMAND_IDEMPOTENCY_KEY,
  KEY_DOMAIN_CREATE_COMMAND_PAYLOAD,
  KEY_DOMAIN_CREATE_COMMAND_VERSION,
] as const satisfies (keyof DomainCreateCommand)[];

export const KEY_DOMAIN_CREATE_PAYLOAD_DATA_ATTRIBUTES = 'attributes' satisfies keyof DomainCreatePayloadData;
export const KEY_DOMAIN_CREATE_PAYLOAD_DATA_AUTH_CODE = 'auth_code' satisfies keyof DomainCreatePayloadData;
export const KEY_DOMAIN_CREATE_PAYLOAD_DATA_CLAIMS_NOTICE_ACCEPTANCE_HASH = 'claims_notice_acceptance_hash' satisfies keyof DomainCreatePayloadData;
export const KEY_DOMAIN_CREATE_PAYLOAD_DATA_CONTACTS = 'contacts' satisfies keyof DomainCreatePayloadData;
export const KEY_DOMAIN_CREATE_PAYLOAD_DATA_CREATE_ZONE = 'create_zone' satisfies keyof DomainCreatePayloadData;
export const KEY_DOMAIN_CREATE_PAYLOAD_DATA_CUSTOM_FIELDS = 'custom_fields' satisfies keyof DomainCreatePayloadData;
export const KEY_DOMAIN_CREATE_PAYLOAD_DATA_EXPECTED_PRICE = 'expected_price' satisfies keyof DomainCreatePayloadData;
export const KEY_DOMAIN_CREATE_PAYLOAD_DATA_NAME = 'name' satisfies keyof DomainCreatePayloadData;
export const KEY_DOMAIN_CREATE_PAYLOAD_DATA_NAMESERVERS = 'nameservers' satisfies keyof DomainCreatePayloadData;
export const KEY_DOMAIN_CREATE_PAYLOAD_DATA_PERIOD = 'period' satisfies keyof DomainCreatePayloadData;
export const KEY_DOMAIN_CREATE_PAYLOAD_DATA_RENEWAL_MODE = 'renewal_mode' satisfies keyof DomainCreatePayloadData;

export const KEYS_DOMAIN_CREATE_PAYLOAD_DATA = [
  KEY_DOMAIN_CREATE_PAYLOAD_DATA_ATTRIBUTES,
  KEY_DOMAIN_CREATE_PAYLOAD_DATA_AUTH_CODE,
  KEY_DOMAIN_CREATE_PAYLOAD_DATA_CLAIMS_NOTICE_ACCEPTANCE_HASH,
  KEY_DOMAIN_CREATE_PAYLOAD_DATA_CONTACTS,
  KEY_DOMAIN_CREATE_PAYLOAD_DATA_CREATE_ZONE,
  KEY_DOMAIN_CREATE_PAYLOAD_DATA_CUSTOM_FIELDS,
  KEY_DOMAIN_CREATE_PAYLOAD_DATA_EXPECTED_PRICE,
  KEY_DOMAIN_CREATE_PAYLOAD_DATA_NAME,
  KEY_DOMAIN_CREATE_PAYLOAD_DATA_NAMESERVERS,
  KEY_DOMAIN_CREATE_PAYLOAD_DATA_PERIOD,
  KEY_DOMAIN_CREATE_PAYLOAD_DATA_RENEWAL_MODE,
] as const satisfies (keyof DomainCreatePayloadData)[];

export const KEY_DOMAIN_CREATE_WORKER_PAYLOAD_DOMAIN = 'domain' satisfies keyof DomainCreateWorkerPayload;
export const KEY_DOMAIN_CREATE_WORKER_PAYLOAD_OPERATION = 'operation' satisfies keyof DomainCreateWorkerPayload;
export const KEY_DOMAIN_CREATE_WORKER_PAYLOAD_TYPE = 'type' satisfies keyof DomainCreateWorkerPayload;

export const KEYS_DOMAIN_CREATE_WORKER_PAYLOAD = [
  KEY_DOMAIN_CREATE_WORKER_PAYLOAD_DOMAIN,
  KEY_DOMAIN_CREATE_WORKER_PAYLOAD_OPERATION,
  KEY_DOMAIN_CREATE_WORKER_PAYLOAD_TYPE,
] as const satisfies (keyof DomainCreateWorkerPayload)[];

export const KEY_DOMAIN_CREATE_WORKER_RESULT_DOMAIN_ID = 'domain_id' satisfies keyof DomainCreateWorkerResult;
export const KEY_DOMAIN_CREATE_WORKER_RESULT_TYPE = 'type' satisfies keyof DomainCreateWorkerResult;

export const KEYS_DOMAIN_CREATE_WORKER_RESULT = [
  KEY_DOMAIN_CREATE_WORKER_RESULT_DOMAIN_ID,
  KEY_DOMAIN_CREATE_WORKER_RESULT_TYPE,
] as const satisfies (keyof DomainCreateWorkerResult)[];

export const KEY_DOMAIN_DNSSEC_DATA_CREATE_ALGORITHM = 'algorithm' satisfies keyof DomainDnssecDataCreate;
export const KEY_DOMAIN_DNSSEC_DATA_CREATE_DIGEST = 'digest' satisfies keyof DomainDnssecDataCreate;
export const KEY_DOMAIN_DNSSEC_DATA_CREATE_DIGEST_TYPE = 'digest_type' satisfies keyof DomainDnssecDataCreate;
export const KEY_DOMAIN_DNSSEC_DATA_CREATE_FLAGS = 'flags' satisfies keyof DomainDnssecDataCreate;
export const KEY_DOMAIN_DNSSEC_DATA_CREATE_KEY_TAG = 'key_tag' satisfies keyof DomainDnssecDataCreate;
export const KEY_DOMAIN_DNSSEC_DATA_CREATE_PROTOCOL = 'protocol' satisfies keyof DomainDnssecDataCreate;
export const KEY_DOMAIN_DNSSEC_DATA_CREATE_PUBLIC_KEY = 'public_key' satisfies keyof DomainDnssecDataCreate;
export const KEY_DOMAIN_DNSSEC_DATA_CREATE_RECORD_TYPE = 'record_type' satisfies keyof DomainDnssecDataCreate;

export const KEYS_DOMAIN_DNSSEC_DATA_CREATE = [
  KEY_DOMAIN_DNSSEC_DATA_CREATE_ALGORITHM,
  KEY_DOMAIN_DNSSEC_DATA_CREATE_DIGEST,
  KEY_DOMAIN_DNSSEC_DATA_CREATE_DIGEST_TYPE,
  KEY_DOMAIN_DNSSEC_DATA_CREATE_FLAGS,
  KEY_DOMAIN_DNSSEC_DATA_CREATE_KEY_TAG,
  KEY_DOMAIN_DNSSEC_DATA_CREATE_PROTOCOL,
  KEY_DOMAIN_DNSSEC_DATA_CREATE_PUBLIC_KEY,
  KEY_DOMAIN_DNSSEC_DATA_CREATE_RECORD_TYPE,
] as const satisfies (keyof DomainDnssecDataCreate)[];

export const KEY_DOMAIN_DNSSEC_DATA_ALGORITHM = 'algorithm' satisfies keyof DomainDnssecData;
export const KEY_DOMAIN_DNSSEC_DATA_CREATED_ON = 'created_on' satisfies keyof DomainDnssecData;
export const KEY_DOMAIN_DNSSEC_DATA_DIGEST = 'digest' satisfies keyof DomainDnssecData;
export const KEY_DOMAIN_DNSSEC_DATA_DIGEST_TYPE = 'digest_type' satisfies keyof DomainDnssecData;
export const KEY_DOMAIN_DNSSEC_DATA_DOMAIN_DNSSEC_DATA_ID = 'domain_dnssec_data_id' satisfies keyof DomainDnssecData;
export const KEY_DOMAIN_DNSSEC_DATA_DOMAIN_ID = 'domain_id' satisfies keyof DomainDnssecData;
export const KEY_DOMAIN_DNSSEC_DATA_FLAGS = 'flags' satisfies keyof DomainDnssecData;
export const KEY_DOMAIN_DNSSEC_DATA_KEY_TAG = 'key_tag' satisfies keyof DomainDnssecData;
export const KEY_DOMAIN_DNSSEC_DATA_PROTOCOL = 'protocol' satisfies keyof DomainDnssecData;
export const KEY_DOMAIN_DNSSEC_DATA_PUBLIC_KEY = 'public_key' satisfies keyof DomainDnssecData;
export const KEY_DOMAIN_DNSSEC_DATA_RECORD_TYPE = 'record_type' satisfies keyof DomainDnssecData;
export const KEY_DOMAIN_DNSSEC_DATA_UPDATED_ON = 'updated_on' satisfies keyof DomainDnssecData;

export const KEYS_DOMAIN_DNSSEC_DATA = [
  KEY_DOMAIN_DNSSEC_DATA_ALGORITHM,
  KEY_DOMAIN_DNSSEC_DATA_CREATED_ON,
  KEY_DOMAIN_DNSSEC_DATA_DIGEST,
  KEY_DOMAIN_DNSSEC_DATA_DIGEST_TYPE,
  KEY_DOMAIN_DNSSEC_DATA_DOMAIN_DNSSEC_DATA_ID,
  KEY_DOMAIN_DNSSEC_DATA_DOMAIN_ID,
  KEY_DOMAIN_DNSSEC_DATA_FLAGS,
  KEY_DOMAIN_DNSSEC_DATA_KEY_TAG,
  KEY_DOMAIN_DNSSEC_DATA_PROTOCOL,
  KEY_DOMAIN_DNSSEC_DATA_PUBLIC_KEY,
  KEY_DOMAIN_DNSSEC_DATA_RECORD_TYPE,
  KEY_DOMAIN_DNSSEC_DATA_UPDATED_ON,
] as const satisfies (keyof DomainDnssecData)[];

export const KEY_DOMAIN_FORWARD_CREATED_ON = 'created_on' satisfies keyof DomainForward;
export const KEY_DOMAIN_FORWARD_DOMAIN_FORWARD_ID = 'domain_forward_id' satisfies keyof DomainForward;
export const KEY_DOMAIN_FORWARD_ENABLED = 'enabled' satisfies keyof DomainForward;
export const KEY_DOMAIN_FORWARD_HOSTNAME = 'hostname' satisfies keyof DomainForward;
export const KEY_DOMAIN_FORWARD_HTTP = 'http' satisfies keyof DomainForward;
export const KEY_DOMAIN_FORWARD_HTTPS = 'https' satisfies keyof DomainForward;
export const KEY_DOMAIN_FORWARD_PARKING_ID = 'parking_id' satisfies keyof DomainForward;
export const KEY_DOMAIN_FORWARD_UPDATED_ON = 'updated_on' satisfies keyof DomainForward;

export const KEYS_DOMAIN_FORWARD = [
  KEY_DOMAIN_FORWARD_CREATED_ON,
  KEY_DOMAIN_FORWARD_DOMAIN_FORWARD_ID,
  KEY_DOMAIN_FORWARD_ENABLED,
  KEY_DOMAIN_FORWARD_HOSTNAME,
  KEY_DOMAIN_FORWARD_HTTP,
  KEY_DOMAIN_FORWARD_HTTPS,
  KEY_DOMAIN_FORWARD_PARKING_ID,
  KEY_DOMAIN_FORWARD_UPDATED_ON,
] as const satisfies (keyof DomainForward)[];

export const KEY_DOMAIN_FORWARD_CREATE_BULK_COMMAND_COMMAND = 'command' satisfies keyof DomainForwardCreateBulkCommand;
export const KEY_DOMAIN_FORWARD_CREATE_BULK_COMMAND_IDEMPOTENCY_KEY = 'idempotency_key' satisfies keyof DomainForwardCreateBulkCommand;
export const KEY_DOMAIN_FORWARD_CREATE_BULK_COMMAND_PAYLOAD = 'payload' satisfies keyof DomainForwardCreateBulkCommand;
export const KEY_DOMAIN_FORWARD_CREATE_BULK_COMMAND_VERSION = 'version' satisfies keyof DomainForwardCreateBulkCommand;

export const KEYS_DOMAIN_FORWARD_CREATE_BULK_COMMAND = [
  KEY_DOMAIN_FORWARD_CREATE_BULK_COMMAND_COMMAND,
  KEY_DOMAIN_FORWARD_CREATE_BULK_COMMAND_IDEMPOTENCY_KEY,
  KEY_DOMAIN_FORWARD_CREATE_BULK_COMMAND_PAYLOAD,
  KEY_DOMAIN_FORWARD_CREATE_BULK_COMMAND_VERSION,
] as const satisfies (keyof DomainForwardCreateBulkCommand)[];

export const KEY_DOMAIN_FORWARD_CREATE_BULK_INSTANCE_ENABLED = 'enabled' satisfies keyof DomainForwardCreateBulkInstance;
export const KEY_DOMAIN_FORWARD_CREATE_BULK_INSTANCE_HOSTNAME = 'hostname' satisfies keyof DomainForwardCreateBulkInstance;
export const KEY_DOMAIN_FORWARD_CREATE_BULK_INSTANCE_HTTP = 'http' satisfies keyof DomainForwardCreateBulkInstance;
export const KEY_DOMAIN_FORWARD_CREATE_BULK_INSTANCE_HTTPS = 'https' satisfies keyof DomainForwardCreateBulkInstance;

export const KEYS_DOMAIN_FORWARD_CREATE_BULK_INSTANCE = [
  KEY_DOMAIN_FORWARD_CREATE_BULK_INSTANCE_ENABLED,
  KEY_DOMAIN_FORWARD_CREATE_BULK_INSTANCE_HOSTNAME,
  KEY_DOMAIN_FORWARD_CREATE_BULK_INSTANCE_HTTP,
  KEY_DOMAIN_FORWARD_CREATE_BULK_INSTANCE_HTTPS,
] as const satisfies (keyof DomainForwardCreateBulkInstance)[];

export const KEY_DOMAIN_FORWARD_CREATE_BULK_PAYLOAD_INSTANCES = 'instances' satisfies keyof DomainForwardCreateBulkPayload;
export const KEY_DOMAIN_FORWARD_CREATE_BULK_PAYLOAD_TEMPLATE = 'template' satisfies keyof DomainForwardCreateBulkPayload;

export const KEYS_DOMAIN_FORWARD_CREATE_BULK_PAYLOAD = [
  KEY_DOMAIN_FORWARD_CREATE_BULK_PAYLOAD_INSTANCES,
  KEY_DOMAIN_FORWARD_CREATE_BULK_PAYLOAD_TEMPLATE,
] as const satisfies (keyof DomainForwardCreateBulkPayload)[];

export const KEY_DOMAIN_FORWARD_CREATE_BULK_TEMPLATE_AUTO_CREATE_ZONE = 'auto_create_zone' satisfies keyof DomainForwardCreateBulkTemplate;
export const KEY_DOMAIN_FORWARD_CREATE_BULK_TEMPLATE_ENABLED = 'enabled' satisfies keyof DomainForwardCreateBulkTemplate;
export const KEY_DOMAIN_FORWARD_CREATE_BULK_TEMPLATE_HTTP = 'http' satisfies keyof DomainForwardCreateBulkTemplate;
export const KEY_DOMAIN_FORWARD_CREATE_BULK_TEMPLATE_HTTPS = 'https' satisfies keyof DomainForwardCreateBulkTemplate;

export const KEYS_DOMAIN_FORWARD_CREATE_BULK_TEMPLATE = [
  KEY_DOMAIN_FORWARD_CREATE_BULK_TEMPLATE_AUTO_CREATE_ZONE,
  KEY_DOMAIN_FORWARD_CREATE_BULK_TEMPLATE_ENABLED,
  KEY_DOMAIN_FORWARD_CREATE_BULK_TEMPLATE_HTTP,
  KEY_DOMAIN_FORWARD_CREATE_BULK_TEMPLATE_HTTPS,
] as const satisfies (keyof DomainForwardCreateBulkTemplate)[];

export const KEY_DOMAIN_FORWARD_CREATE_REQUEST_ENABLED = 'enabled' satisfies keyof DomainForwardCreateRequest;
export const KEY_DOMAIN_FORWARD_CREATE_REQUEST_HOSTNAME = 'hostname' satisfies keyof DomainForwardCreateRequest;
export const KEY_DOMAIN_FORWARD_CREATE_REQUEST_HTTP = 'http' satisfies keyof DomainForwardCreateRequest;
export const KEY_DOMAIN_FORWARD_CREATE_REQUEST_HTTPS = 'https' satisfies keyof DomainForwardCreateRequest;

export const KEYS_DOMAIN_FORWARD_CREATE_REQUEST = [
  KEY_DOMAIN_FORWARD_CREATE_REQUEST_ENABLED,
  KEY_DOMAIN_FORWARD_CREATE_REQUEST_HOSTNAME,
  KEY_DOMAIN_FORWARD_CREATE_REQUEST_HTTP,
  KEY_DOMAIN_FORWARD_CREATE_REQUEST_HTTPS,
] as const satisfies (keyof DomainForwardCreateRequest)[];

export const KEY_DOMAIN_FORWARD_DELETE_BULK_COMMAND_COMMAND = 'command' satisfies keyof DomainForwardDeleteBulkCommand;
export const KEY_DOMAIN_FORWARD_DELETE_BULK_COMMAND_IDEMPOTENCY_KEY = 'idempotency_key' satisfies keyof DomainForwardDeleteBulkCommand;
export const KEY_DOMAIN_FORWARD_DELETE_BULK_COMMAND_PAYLOAD = 'payload' satisfies keyof DomainForwardDeleteBulkCommand;
export const KEY_DOMAIN_FORWARD_DELETE_BULK_COMMAND_VERSION = 'version' satisfies keyof DomainForwardDeleteBulkCommand;

export const KEYS_DOMAIN_FORWARD_DELETE_BULK_COMMAND = [
  KEY_DOMAIN_FORWARD_DELETE_BULK_COMMAND_COMMAND,
  KEY_DOMAIN_FORWARD_DELETE_BULK_COMMAND_IDEMPOTENCY_KEY,
  KEY_DOMAIN_FORWARD_DELETE_BULK_COMMAND_PAYLOAD,
  KEY_DOMAIN_FORWARD_DELETE_BULK_COMMAND_VERSION,
] as const satisfies (keyof DomainForwardDeleteBulkCommand)[];

export const KEY_DOMAIN_FORWARD_DELETE_BULK_INSTANCE_HOSTNAME = 'hostname' satisfies keyof DomainForwardDeleteBulkInstance;

export const KEYS_DOMAIN_FORWARD_DELETE_BULK_INSTANCE = [
  KEY_DOMAIN_FORWARD_DELETE_BULK_INSTANCE_HOSTNAME,
] as const satisfies (keyof DomainForwardDeleteBulkInstance)[];

export const KEY_DOMAIN_FORWARD_DELETE_BULK_PAYLOAD_INSTANCES = 'instances' satisfies keyof DomainForwardDeleteBulkPayload;

export const KEYS_DOMAIN_FORWARD_DELETE_BULK_PAYLOAD = [
  KEY_DOMAIN_FORWARD_DELETE_BULK_PAYLOAD_INSTANCES,
] as const satisfies (keyof DomainForwardDeleteBulkPayload)[];

export const KEY_DOMAIN_FORWARD_DISABLE_BULK_COMMAND_COMMAND = 'command' satisfies keyof DomainForwardDisableBulkCommand;
export const KEY_DOMAIN_FORWARD_DISABLE_BULK_COMMAND_IDEMPOTENCY_KEY = 'idempotency_key' satisfies keyof DomainForwardDisableBulkCommand;
export const KEY_DOMAIN_FORWARD_DISABLE_BULK_COMMAND_PAYLOAD = 'payload' satisfies keyof DomainForwardDisableBulkCommand;
export const KEY_DOMAIN_FORWARD_DISABLE_BULK_COMMAND_VERSION = 'version' satisfies keyof DomainForwardDisableBulkCommand;

export const KEYS_DOMAIN_FORWARD_DISABLE_BULK_COMMAND = [
  KEY_DOMAIN_FORWARD_DISABLE_BULK_COMMAND_COMMAND,
  KEY_DOMAIN_FORWARD_DISABLE_BULK_COMMAND_IDEMPOTENCY_KEY,
  KEY_DOMAIN_FORWARD_DISABLE_BULK_COMMAND_PAYLOAD,
  KEY_DOMAIN_FORWARD_DISABLE_BULK_COMMAND_VERSION,
] as const satisfies (keyof DomainForwardDisableBulkCommand)[];

export const KEY_DOMAIN_FORWARD_DISABLE_BULK_INSTANCE_HOSTNAME = 'hostname' satisfies keyof DomainForwardDisableBulkInstance;

export const KEYS_DOMAIN_FORWARD_DISABLE_BULK_INSTANCE = [
  KEY_DOMAIN_FORWARD_DISABLE_BULK_INSTANCE_HOSTNAME,
] as const satisfies (keyof DomainForwardDisableBulkInstance)[];

export const KEY_DOMAIN_FORWARD_DISABLE_BULK_PAYLOAD_INSTANCES = 'instances' satisfies keyof DomainForwardDisableBulkPayload;

export const KEYS_DOMAIN_FORWARD_DISABLE_BULK_PAYLOAD = [
  KEY_DOMAIN_FORWARD_DISABLE_BULK_PAYLOAD_INSTANCES,
] as const satisfies (keyof DomainForwardDisableBulkPayload)[];

export const KEY_DOMAIN_FORWARD_ENABLE_BULK_COMMAND_COMMAND = 'command' satisfies keyof DomainForwardEnableBulkCommand;
export const KEY_DOMAIN_FORWARD_ENABLE_BULK_COMMAND_IDEMPOTENCY_KEY = 'idempotency_key' satisfies keyof DomainForwardEnableBulkCommand;
export const KEY_DOMAIN_FORWARD_ENABLE_BULK_COMMAND_PAYLOAD = 'payload' satisfies keyof DomainForwardEnableBulkCommand;
export const KEY_DOMAIN_FORWARD_ENABLE_BULK_COMMAND_VERSION = 'version' satisfies keyof DomainForwardEnableBulkCommand;

export const KEYS_DOMAIN_FORWARD_ENABLE_BULK_COMMAND = [
  KEY_DOMAIN_FORWARD_ENABLE_BULK_COMMAND_COMMAND,
  KEY_DOMAIN_FORWARD_ENABLE_BULK_COMMAND_IDEMPOTENCY_KEY,
  KEY_DOMAIN_FORWARD_ENABLE_BULK_COMMAND_PAYLOAD,
  KEY_DOMAIN_FORWARD_ENABLE_BULK_COMMAND_VERSION,
] as const satisfies (keyof DomainForwardEnableBulkCommand)[];

export const KEY_DOMAIN_FORWARD_ENABLE_BULK_INSTANCE_HOSTNAME = 'hostname' satisfies keyof DomainForwardEnableBulkInstance;

export const KEYS_DOMAIN_FORWARD_ENABLE_BULK_INSTANCE = [
  KEY_DOMAIN_FORWARD_ENABLE_BULK_INSTANCE_HOSTNAME,
] as const satisfies (keyof DomainForwardEnableBulkInstance)[];

export const KEY_DOMAIN_FORWARD_ENABLE_BULK_PAYLOAD_INSTANCES = 'instances' satisfies keyof DomainForwardEnableBulkPayload;

export const KEYS_DOMAIN_FORWARD_ENABLE_BULK_PAYLOAD = [
  KEY_DOMAIN_FORWARD_ENABLE_BULK_PAYLOAD_INSTANCES,
] as const satisfies (keyof DomainForwardEnableBulkPayload)[];

export const KEY_DOMAIN_FORWARD_MOVER_CHANGE = 'change' satisfies keyof DomainForwardMover;
export const KEY_DOMAIN_FORWARD_MOVER_CHANGE_RATIO = 'change_ratio' satisfies keyof DomainForwardMover;
export const KEY_DOMAIN_FORWARD_MOVER_DOMAIN = 'domain' satisfies keyof DomainForwardMover;
export const KEY_DOMAIN_FORWARD_MOVER_ORGANIZATION_ID = 'organization_id' satisfies keyof DomainForwardMover;
export const KEY_DOMAIN_FORWARD_MOVER_PREVIOUS_TOTAL_VISITS = 'previous_total_visits' satisfies keyof DomainForwardMover;
export const KEY_DOMAIN_FORWARD_MOVER_TOTAL_VISITS = 'total_visits' satisfies keyof DomainForwardMover;

export const KEYS_DOMAIN_FORWARD_MOVER = [
  KEY_DOMAIN_FORWARD_MOVER_CHANGE,
  KEY_DOMAIN_FORWARD_MOVER_CHANGE_RATIO,
  KEY_DOMAIN_FORWARD_MOVER_DOMAIN,
  KEY_DOMAIN_FORWARD_MOVER_ORGANIZATION_ID,
  KEY_DOMAIN_FORWARD_MOVER_PREVIOUS_TOTAL_VISITS,
  KEY_DOMAIN_FORWARD_MOVER_TOTAL_VISITS,
] as const satisfies (keyof DomainForwardMover)[];

export const KEY_DOMAIN_FORWARD_MOVERS_COMPLETE = 'complete' satisfies keyof DomainForwardMovers;
export const KEY_DOMAIN_FORWARD_MOVERS_DATA_AVAILABLE_FROM = 'data_available_from' satisfies keyof DomainForwardMovers;
export const KEY_DOMAIN_FORWARD_MOVERS_DATA_AVAILABLE_TO = 'data_available_to' satisfies keyof DomainForwardMovers;
export const KEY_DOMAIN_FORWARD_MOVERS_DIRECTION = 'direction' satisfies keyof DomainForwardMovers;
export const KEY_DOMAIN_FORWARD_MOVERS_PERIOD = 'period' satisfies keyof DomainForwardMovers;
export const KEY_DOMAIN_FORWARD_MOVERS_PERIOD_END = 'period_end' satisfies keyof DomainForwardMovers;
export const KEY_DOMAIN_FORWARD_MOVERS_PERIOD_START = 'period_start' satisfies keyof DomainForwardMovers;
export const KEY_DOMAIN_FORWARD_MOVERS_PREVIOUS_PERIOD_END = 'previous_period_end' satisfies keyof DomainForwardMovers;
export const KEY_DOMAIN_FORWARD_MOVERS_PREVIOUS_PERIOD_START = 'previous_period_start' satisfies keyof DomainForwardMovers;
export const KEY_DOMAIN_FORWARD_MOVERS_RESULTS = 'results' satisfies keyof DomainForwardMovers;

export const KEYS_DOMAIN_FORWARD_MOVERS = [
  KEY_DOMAIN_FORWARD_MOVERS_COMPLETE,
  KEY_DOMAIN_FORWARD_MOVERS_DATA_AVAILABLE_FROM,
  KEY_DOMAIN_FORWARD_MOVERS_DATA_AVAILABLE_TO,
  KEY_DOMAIN_FORWARD_MOVERS_DIRECTION,
  KEY_DOMAIN_FORWARD_MOVERS_PERIOD,
  KEY_DOMAIN_FORWARD_MOVERS_PERIOD_END,
  KEY_DOMAIN_FORWARD_MOVERS_PERIOD_START,
  KEY_DOMAIN_FORWARD_MOVERS_PREVIOUS_PERIOD_END,
  KEY_DOMAIN_FORWARD_MOVERS_PREVIOUS_PERIOD_START,
  KEY_DOMAIN_FORWARD_MOVERS_RESULTS,
] as const satisfies (keyof DomainForwardMovers)[];

export const KEY_DOMAIN_FORWARD_PATCH_OP_OP = 'op' satisfies keyof DomainForwardPatchOp;
export const KEY_DOMAIN_FORWARD_PATCH_OP_REDIRECT = 'redirect' satisfies keyof DomainForwardPatchOp;

export const KEYS_DOMAIN_FORWARD_PATCH_OP = [
  KEY_DOMAIN_FORWARD_PATCH_OP_OP,
  KEY_DOMAIN_FORWARD_PATCH_OP_REDIRECT,
] as const satisfies (keyof DomainForwardPatchOp)[];

export const KEY_DOMAIN_FORWARD_PATCH_OPS_OPS = 'ops' satisfies keyof DomainForwardPatchOps;

export const KEYS_DOMAIN_FORWARD_PATCH_OPS = [
  KEY_DOMAIN_FORWARD_PATCH_OPS_OPS,
] as const satisfies (keyof DomainForwardPatchOps)[];

export const KEY_DOMAIN_FORWARD_PROTOCOL_SET_REQUEST_REDIRECTS = 'redirects' satisfies keyof DomainForwardProtocolSetRequest;

export const KEYS_DOMAIN_FORWARD_PROTOCOL_SET_REQUEST = [
  KEY_DOMAIN_FORWARD_PROTOCOL_SET_REQUEST_REDIRECTS,
] as const satisfies (keyof DomainForwardProtocolSetRequest)[];

export const KEY_DOMAIN_FORWARD_PROTOCOL_SET_CREATED_ON = 'created_on' satisfies keyof DomainForwardProtocolSet;
export const KEY_DOMAIN_FORWARD_PROTOCOL_SET_REDIRECTS = 'redirects' satisfies keyof DomainForwardProtocolSet;
export const KEY_DOMAIN_FORWARD_PROTOCOL_SET_UPDATED_ON = 'updated_on' satisfies keyof DomainForwardProtocolSet;

export const KEYS_DOMAIN_FORWARD_PROTOCOL_SET = [
  KEY_DOMAIN_FORWARD_PROTOCOL_SET_CREATED_ON,
  KEY_DOMAIN_FORWARD_PROTOCOL_SET_REDIRECTS,
  KEY_DOMAIN_FORWARD_PROTOCOL_SET_UPDATED_ON,
] as const satisfies (keyof DomainForwardProtocolSet)[];

export const KEY_DOMAIN_FORWARD_SET_CREATE_REQUEST_PROTOCOL = 'protocol' satisfies keyof DomainForwardSetCreateRequest;
export const KEY_DOMAIN_FORWARD_SET_CREATE_REQUEST_REDIRECTS = 'redirects' satisfies keyof DomainForwardSetCreateRequest;

export const KEYS_DOMAIN_FORWARD_SET_CREATE_REQUEST = [
  KEY_DOMAIN_FORWARD_SET_CREATE_REQUEST_PROTOCOL,
  KEY_DOMAIN_FORWARD_SET_CREATE_REQUEST_REDIRECTS,
] as const satisfies (keyof DomainForwardSetCreateRequest)[];

export const KEY_DOMAIN_FORWARD_SET_REQUEST_REDIRECTS = 'redirects' satisfies keyof DomainForwardSetRequest;

export const KEYS_DOMAIN_FORWARD_SET_REQUEST = [
  KEY_DOMAIN_FORWARD_SET_REQUEST_REDIRECTS,
] as const satisfies (keyof DomainForwardSetRequest)[];

export const KEY_DOMAIN_FORWARD_SET_CREATED_ON = 'created_on' satisfies keyof DomainForwardSet;
export const KEY_DOMAIN_FORWARD_SET_HOSTNAME = 'hostname' satisfies keyof DomainForwardSet;
export const KEY_DOMAIN_FORWARD_SET_PROTOCOL = 'protocol' satisfies keyof DomainForwardSet;
export const KEY_DOMAIN_FORWARD_SET_REDIRECTS = 'redirects' satisfies keyof DomainForwardSet;
export const KEY_DOMAIN_FORWARD_SET_UPDATED_ON = 'updated_on' satisfies keyof DomainForwardSet;

export const KEYS_DOMAIN_FORWARD_SET = [
  KEY_DOMAIN_FORWARD_SET_CREATED_ON,
  KEY_DOMAIN_FORWARD_SET_HOSTNAME,
  KEY_DOMAIN_FORWARD_SET_PROTOCOL,
  KEY_DOMAIN_FORWARD_SET_REDIRECTS,
  KEY_DOMAIN_FORWARD_SET_UPDATED_ON,
] as const satisfies (keyof DomainForwardSet)[];

export const KEY_DOMAIN_FORWARD_STATISTICS_BREAKDOWN_ROW_KEY = 'key' satisfies keyof DomainForwardStatisticsBreakdownRow;
export const KEY_DOMAIN_FORWARD_STATISTICS_BREAKDOWN_ROW_TOTAL_VISITS = 'total_visits' satisfies keyof DomainForwardStatisticsBreakdownRow;
export const KEY_DOMAIN_FORWARD_STATISTICS_BREAKDOWN_ROW_UNIQUE_VISITS = 'unique_visits' satisfies keyof DomainForwardStatisticsBreakdownRow;

export const KEYS_DOMAIN_FORWARD_STATISTICS_BREAKDOWN_ROW = [
  KEY_DOMAIN_FORWARD_STATISTICS_BREAKDOWN_ROW_KEY,
  KEY_DOMAIN_FORWARD_STATISTICS_BREAKDOWN_ROW_TOTAL_VISITS,
  KEY_DOMAIN_FORWARD_STATISTICS_BREAKDOWN_ROW_UNIQUE_VISITS,
] as const satisfies (keyof DomainForwardStatisticsBreakdownRow)[];

export const KEY_DOMAIN_FORWARD_STATISTICS_BUCKET_COVERED_FROM = 'covered_from' satisfies keyof DomainForwardStatisticsBucket;
export const KEY_DOMAIN_FORWARD_STATISTICS_BUCKET_COVERED_TO = 'covered_to' satisfies keyof DomainForwardStatisticsBucket;
export const KEY_DOMAIN_FORWARD_STATISTICS_BUCKET_END = 'end' satisfies keyof DomainForwardStatisticsBucket;
export const KEY_DOMAIN_FORWARD_STATISTICS_BUCKET_PARTIAL = 'partial' satisfies keyof DomainForwardStatisticsBucket;
export const KEY_DOMAIN_FORWARD_STATISTICS_BUCKET_PERIOD_END = 'period_end' satisfies keyof DomainForwardStatisticsBucket;
export const KEY_DOMAIN_FORWARD_STATISTICS_BUCKET_PERIOD_START = 'period_start' satisfies keyof DomainForwardStatisticsBucket;
export const KEY_DOMAIN_FORWARD_STATISTICS_BUCKET_START = 'start' satisfies keyof DomainForwardStatisticsBucket;
export const KEY_DOMAIN_FORWARD_STATISTICS_BUCKET_TOTAL_VISITS = 'total_visits' satisfies keyof DomainForwardStatisticsBucket;
export const KEY_DOMAIN_FORWARD_STATISTICS_BUCKET_UNIQUE_VISITS = 'unique_visits' satisfies keyof DomainForwardStatisticsBucket;

export const KEYS_DOMAIN_FORWARD_STATISTICS_BUCKET = [
  KEY_DOMAIN_FORWARD_STATISTICS_BUCKET_COVERED_FROM,
  KEY_DOMAIN_FORWARD_STATISTICS_BUCKET_COVERED_TO,
  KEY_DOMAIN_FORWARD_STATISTICS_BUCKET_END,
  KEY_DOMAIN_FORWARD_STATISTICS_BUCKET_PARTIAL,
  KEY_DOMAIN_FORWARD_STATISTICS_BUCKET_PERIOD_END,
  KEY_DOMAIN_FORWARD_STATISTICS_BUCKET_PERIOD_START,
  KEY_DOMAIN_FORWARD_STATISTICS_BUCKET_START,
  KEY_DOMAIN_FORWARD_STATISTICS_BUCKET_TOTAL_VISITS,
  KEY_DOMAIN_FORWARD_STATISTICS_BUCKET_UNIQUE_VISITS,
] as const satisfies (keyof DomainForwardStatisticsBucket)[];

export const KEY_DOMAIN_FORWARD_STATISTICS_BREAKDOWN = 'breakdown' satisfies keyof DomainForwardStatistics;
export const KEY_DOMAIN_FORWARD_STATISTICS_BREAKDOWN_APPROXIMATE = 'breakdown_approximate' satisfies keyof DomainForwardStatistics;
export const KEY_DOMAIN_FORWARD_STATISTICS_BUCKETS = 'buckets' satisfies keyof DomainForwardStatistics;
export const KEY_DOMAIN_FORWARD_STATISTICS_DATA_AVAILABLE_FROM = 'data_available_from' satisfies keyof DomainForwardStatistics;
export const KEY_DOMAIN_FORWARD_STATISTICS_DATA_AVAILABLE_TO = 'data_available_to' satisfies keyof DomainForwardStatistics;
export const KEY_DOMAIN_FORWARD_STATISTICS_END = 'end' satisfies keyof DomainForwardStatistics;
export const KEY_DOMAIN_FORWARD_STATISTICS_END_DATE = 'end_date' satisfies keyof DomainForwardStatistics;
export const KEY_DOMAIN_FORWARD_STATISTICS_GRANULARITY = 'granularity' satisfies keyof DomainForwardStatistics;
export const KEY_DOMAIN_FORWARD_STATISTICS_START = 'start' satisfies keyof DomainForwardStatistics;
export const KEY_DOMAIN_FORWARD_STATISTICS_START_DATE = 'start_date' satisfies keyof DomainForwardStatistics;
export const KEY_DOMAIN_FORWARD_STATISTICS_TOTALS = 'totals' satisfies keyof DomainForwardStatistics;

export const KEYS_DOMAIN_FORWARD_STATISTICS = [
  KEY_DOMAIN_FORWARD_STATISTICS_BREAKDOWN,
  KEY_DOMAIN_FORWARD_STATISTICS_BREAKDOWN_APPROXIMATE,
  KEY_DOMAIN_FORWARD_STATISTICS_BUCKETS,
  KEY_DOMAIN_FORWARD_STATISTICS_DATA_AVAILABLE_FROM,
  KEY_DOMAIN_FORWARD_STATISTICS_DATA_AVAILABLE_TO,
  KEY_DOMAIN_FORWARD_STATISTICS_END,
  KEY_DOMAIN_FORWARD_STATISTICS_END_DATE,
  KEY_DOMAIN_FORWARD_STATISTICS_GRANULARITY,
  KEY_DOMAIN_FORWARD_STATISTICS_START,
  KEY_DOMAIN_FORWARD_STATISTICS_START_DATE,
  KEY_DOMAIN_FORWARD_STATISTICS_TOTALS,
] as const satisfies (keyof DomainForwardStatistics)[];

export const KEY_DOMAIN_FORWARD_STATISTICS_TOTALS_CONFIGURED_FORWARDS = 'configured_forwards' satisfies keyof DomainForwardStatisticsTotals;
export const KEY_DOMAIN_FORWARD_STATISTICS_TOTALS_INVOKED_FORWARDS = 'invoked_forwards' satisfies keyof DomainForwardStatisticsTotals;
export const KEY_DOMAIN_FORWARD_STATISTICS_TOTALS_TOTAL_VISITS = 'total_visits' satisfies keyof DomainForwardStatisticsTotals;
export const KEY_DOMAIN_FORWARD_STATISTICS_TOTALS_UNIQUE_VISITS = 'unique_visits' satisfies keyof DomainForwardStatisticsTotals;

export const KEYS_DOMAIN_FORWARD_STATISTICS_TOTALS = [
  KEY_DOMAIN_FORWARD_STATISTICS_TOTALS_CONFIGURED_FORWARDS,
  KEY_DOMAIN_FORWARD_STATISTICS_TOTALS_INVOKED_FORWARDS,
  KEY_DOMAIN_FORWARD_STATISTICS_TOTALS_TOTAL_VISITS,
  KEY_DOMAIN_FORWARD_STATISTICS_TOTALS_UNIQUE_VISITS,
] as const satisfies (keyof DomainForwardStatisticsTotals)[];

export const KEY_DOMAIN_FORWARD_UPDATE_BULK_COMMAND_COMMAND = 'command' satisfies keyof DomainForwardUpdateBulkCommand;
export const KEY_DOMAIN_FORWARD_UPDATE_BULK_COMMAND_IDEMPOTENCY_KEY = 'idempotency_key' satisfies keyof DomainForwardUpdateBulkCommand;
export const KEY_DOMAIN_FORWARD_UPDATE_BULK_COMMAND_PAYLOAD = 'payload' satisfies keyof DomainForwardUpdateBulkCommand;
export const KEY_DOMAIN_FORWARD_UPDATE_BULK_COMMAND_VERSION = 'version' satisfies keyof DomainForwardUpdateBulkCommand;

export const KEYS_DOMAIN_FORWARD_UPDATE_BULK_COMMAND = [
  KEY_DOMAIN_FORWARD_UPDATE_BULK_COMMAND_COMMAND,
  KEY_DOMAIN_FORWARD_UPDATE_BULK_COMMAND_IDEMPOTENCY_KEY,
  KEY_DOMAIN_FORWARD_UPDATE_BULK_COMMAND_PAYLOAD,
  KEY_DOMAIN_FORWARD_UPDATE_BULK_COMMAND_VERSION,
] as const satisfies (keyof DomainForwardUpdateBulkCommand)[];

export const KEY_DOMAIN_FORWARD_UPDATE_BULK_INSTANCE_ENABLED = 'enabled' satisfies keyof DomainForwardUpdateBulkInstance;
export const KEY_DOMAIN_FORWARD_UPDATE_BULK_INSTANCE_HOSTNAME = 'hostname' satisfies keyof DomainForwardUpdateBulkInstance;
export const KEY_DOMAIN_FORWARD_UPDATE_BULK_INSTANCE_HTTP = 'http' satisfies keyof DomainForwardUpdateBulkInstance;
export const KEY_DOMAIN_FORWARD_UPDATE_BULK_INSTANCE_HTTPS = 'https' satisfies keyof DomainForwardUpdateBulkInstance;

export const KEYS_DOMAIN_FORWARD_UPDATE_BULK_INSTANCE = [
  KEY_DOMAIN_FORWARD_UPDATE_BULK_INSTANCE_ENABLED,
  KEY_DOMAIN_FORWARD_UPDATE_BULK_INSTANCE_HOSTNAME,
  KEY_DOMAIN_FORWARD_UPDATE_BULK_INSTANCE_HTTP,
  KEY_DOMAIN_FORWARD_UPDATE_BULK_INSTANCE_HTTPS,
] as const satisfies (keyof DomainForwardUpdateBulkInstance)[];

export const KEY_DOMAIN_FORWARD_UPDATE_BULK_PAYLOAD_INSTANCES = 'instances' satisfies keyof DomainForwardUpdateBulkPayload;
export const KEY_DOMAIN_FORWARD_UPDATE_BULK_PAYLOAD_TEMPLATE = 'template' satisfies keyof DomainForwardUpdateBulkPayload;

export const KEYS_DOMAIN_FORWARD_UPDATE_BULK_PAYLOAD = [
  KEY_DOMAIN_FORWARD_UPDATE_BULK_PAYLOAD_INSTANCES,
  KEY_DOMAIN_FORWARD_UPDATE_BULK_PAYLOAD_TEMPLATE,
] as const satisfies (keyof DomainForwardUpdateBulkPayload)[];

export const KEY_DOMAIN_FORWARD_UPDATE_BULK_TEMPLATE_ENABLED = 'enabled' satisfies keyof DomainForwardUpdateBulkTemplate;
export const KEY_DOMAIN_FORWARD_UPDATE_BULK_TEMPLATE_HTTP = 'http' satisfies keyof DomainForwardUpdateBulkTemplate;
export const KEY_DOMAIN_FORWARD_UPDATE_BULK_TEMPLATE_HTTPS = 'https' satisfies keyof DomainForwardUpdateBulkTemplate;

export const KEYS_DOMAIN_FORWARD_UPDATE_BULK_TEMPLATE = [
  KEY_DOMAIN_FORWARD_UPDATE_BULK_TEMPLATE_ENABLED,
  KEY_DOMAIN_FORWARD_UPDATE_BULK_TEMPLATE_HTTP,
  KEY_DOMAIN_FORWARD_UPDATE_BULK_TEMPLATE_HTTPS,
] as const satisfies (keyof DomainForwardUpdateBulkTemplate)[];

export const KEY_DOMAIN_FORWARD_ZONE_DOMAIN_FORWARDS = 'domain_forwards' satisfies keyof DomainForwardZone;
export const KEY_DOMAIN_FORWARD_ZONE_ZONE_ID = 'zone_id' satisfies keyof DomainForwardZone;
export const KEY_DOMAIN_FORWARD_ZONE_ZONE_NAME = 'zone_name' satisfies keyof DomainForwardZone;

export const KEYS_DOMAIN_FORWARD_ZONE = [
  KEY_DOMAIN_FORWARD_ZONE_DOMAIN_FORWARDS,
  KEY_DOMAIN_FORWARD_ZONE_ZONE_ID,
  KEY_DOMAIN_FORWARD_ZONE_ZONE_NAME,
] as const satisfies (keyof DomainForwardZone)[];

export const KEY_DOMAIN_FORWARDS_CONTEXT_CONTEXT_ID = 'context_id' satisfies keyof DomainForwardsContext;
export const KEY_DOMAIN_FORWARDS_CONTEXT_CONVERSATION_ID = 'conversation_id' satisfies keyof DomainForwardsContext;
export const KEY_DOMAIN_FORWARDS_CONTEXT_CREATED_AT = 'created_at' satisfies keyof DomainForwardsContext;
export const KEY_DOMAIN_FORWARDS_CONTEXT_KIND = 'kind' satisfies keyof DomainForwardsContext;
export const KEY_DOMAIN_FORWARDS_CONTEXT_ORGANIZATION_ID = 'organization_id' satisfies keyof DomainForwardsContext;
export const KEY_DOMAIN_FORWARDS_CONTEXT_PAYLOAD = 'payload' satisfies keyof DomainForwardsContext;
export const KEY_DOMAIN_FORWARDS_CONTEXT_USER_ID = 'user_id' satisfies keyof DomainForwardsContext;

export const KEYS_DOMAIN_FORWARDS_CONTEXT = [
  KEY_DOMAIN_FORWARDS_CONTEXT_CONTEXT_ID,
  KEY_DOMAIN_FORWARDS_CONTEXT_CONVERSATION_ID,
  KEY_DOMAIN_FORWARDS_CONTEXT_CREATED_AT,
  KEY_DOMAIN_FORWARDS_CONTEXT_KIND,
  KEY_DOMAIN_FORWARDS_CONTEXT_ORGANIZATION_ID,
  KEY_DOMAIN_FORWARDS_CONTEXT_PAYLOAD,
  KEY_DOMAIN_FORWARDS_CONTEXT_USER_ID,
] as const satisfies (keyof DomainForwardsContext)[];

export const KEY_DOMAIN_FORWARDS_CONTEXT_CREATE_KIND = 'kind' satisfies keyof DomainForwardsContextCreate;
export const KEY_DOMAIN_FORWARDS_CONTEXT_CREATE_PAYLOAD = 'payload' satisfies keyof DomainForwardsContextCreate;

export const KEYS_DOMAIN_FORWARDS_CONTEXT_CREATE = [
  KEY_DOMAIN_FORWARDS_CONTEXT_CREATE_KIND,
  KEY_DOMAIN_FORWARDS_CONTEXT_CREATE_PAYLOAD,
] as const satisfies (keyof DomainForwardsContextCreate)[];

export const KEY_DOMAIN_HOST_HOST_ID = 'host_id' satisfies keyof DomainHost;

export const KEYS_DOMAIN_HOST = [
  KEY_DOMAIN_HOST_HOST_ID,
] as const satisfies (keyof DomainHost)[];

export const KEY_DOMAIN_LIFECYCLE_BASE_ADD_GRACE_PERIOD = 'add_grace_period' satisfies keyof DomainLifecycleBase;
export const KEY_DOMAIN_LIFECYCLE_BASE_AUTO_RENEW_BEFORE_EXPIRATION = 'auto_renew_before_expiration' satisfies keyof DomainLifecycleBase;
export const KEY_DOMAIN_LIFECYCLE_BASE_DEFAULT_TRANSFER_RENEWAL_PERIOD = 'default_transfer_renewal_period' satisfies keyof DomainLifecycleBase;
export const KEY_DOMAIN_LIFECYCLE_BASE_DELETE_BEFORE_EXPIRATION = 'delete_before_expiration' satisfies keyof DomainLifecycleBase;
export const KEY_DOMAIN_LIFECYCLE_BASE_DELETE_POLICY = 'delete_policy' satisfies keyof DomainLifecycleBase;
export const KEY_DOMAIN_LIFECYCLE_BASE_EXPLICIT_RENEW = 'explicit_renew' satisfies keyof DomainLifecycleBase;
export const KEY_DOMAIN_LIFECYCLE_BASE_GRACE_PERIOD = 'grace_period' satisfies keyof DomainLifecycleBase;
export const KEY_DOMAIN_LIFECYCLE_BASE_PENDING_DELETE = 'pending_delete' satisfies keyof DomainLifecycleBase;
export const KEY_DOMAIN_LIFECYCLE_BASE_REDEMPTION_PERIOD = 'redemption_period' satisfies keyof DomainLifecycleBase;
export const KEY_DOMAIN_LIFECYCLE_BASE_REGISTRATION_PERIODS = 'registration_periods' satisfies keyof DomainLifecycleBase;
export const KEY_DOMAIN_LIFECYCLE_BASE_REGISTRY_AUTO_RENEW = 'registry_auto_renew' satisfies keyof DomainLifecycleBase;
export const KEY_DOMAIN_LIFECYCLE_BASE_RENEWAL_PERIODS = 'renewal_periods' satisfies keyof DomainLifecycleBase;
export const KEY_DOMAIN_LIFECYCLE_BASE_RESTORE_TRIGGERS_RENEWAL = 'restore_triggers_renewal' satisfies keyof DomainLifecycleBase;
export const KEY_DOMAIN_LIFECYCLE_BASE_RGP_OPERATIONS = 'rgp_operations' satisfies keyof DomainLifecycleBase;
export const KEY_DOMAIN_LIFECYCLE_BASE_SYNC_AFTER_OPERATIONS = 'sync_after_operations' satisfies keyof DomainLifecycleBase;
export const KEY_DOMAIN_LIFECYCLE_BASE_TRANSFER_GRACE_PERIOD = 'transfer_grace_period' satisfies keyof DomainLifecycleBase;
export const KEY_DOMAIN_LIFECYCLE_BASE_TRANSFER_RENEWAL_PERIODS = 'transfer_renewal_periods' satisfies keyof DomainLifecycleBase;

export const KEYS_DOMAIN_LIFECYCLE_BASE = [
  KEY_DOMAIN_LIFECYCLE_BASE_ADD_GRACE_PERIOD,
  KEY_DOMAIN_LIFECYCLE_BASE_AUTO_RENEW_BEFORE_EXPIRATION,
  KEY_DOMAIN_LIFECYCLE_BASE_DEFAULT_TRANSFER_RENEWAL_PERIOD,
  KEY_DOMAIN_LIFECYCLE_BASE_DELETE_BEFORE_EXPIRATION,
  KEY_DOMAIN_LIFECYCLE_BASE_DELETE_POLICY,
  KEY_DOMAIN_LIFECYCLE_BASE_EXPLICIT_RENEW,
  KEY_DOMAIN_LIFECYCLE_BASE_GRACE_PERIOD,
  KEY_DOMAIN_LIFECYCLE_BASE_PENDING_DELETE,
  KEY_DOMAIN_LIFECYCLE_BASE_REDEMPTION_PERIOD,
  KEY_DOMAIN_LIFECYCLE_BASE_REGISTRATION_PERIODS,
  KEY_DOMAIN_LIFECYCLE_BASE_REGISTRY_AUTO_RENEW,
  KEY_DOMAIN_LIFECYCLE_BASE_RENEWAL_PERIODS,
  KEY_DOMAIN_LIFECYCLE_BASE_RESTORE_TRIGGERS_RENEWAL,
  KEY_DOMAIN_LIFECYCLE_BASE_RGP_OPERATIONS,
  KEY_DOMAIN_LIFECYCLE_BASE_SYNC_AFTER_OPERATIONS,
  KEY_DOMAIN_LIFECYCLE_BASE_TRANSFER_GRACE_PERIOD,
  KEY_DOMAIN_LIFECYCLE_BASE_TRANSFER_RENEWAL_PERIODS,
] as const satisfies (keyof DomainLifecycleBase)[];

export const KEY_DOMAIN_MARKETPLACE_LISTING_CURRENCY = 'currency' satisfies keyof DomainMarketplaceListing;
export const KEY_DOMAIN_MARKETPLACE_LISTING_LISTING_ID = 'listing_id' satisfies keyof DomainMarketplaceListing;
export const KEY_DOMAIN_MARKETPLACE_LISTING_MARKETPLACE = 'marketplace' satisfies keyof DomainMarketplaceListing;
export const KEY_DOMAIN_MARKETPLACE_LISTING_PRICE = 'price' satisfies keyof DomainMarketplaceListing;
export const KEY_DOMAIN_MARKETPLACE_LISTING_STATUS = 'status' satisfies keyof DomainMarketplaceListing;

export const KEYS_DOMAIN_MARKETPLACE_LISTING = [
  KEY_DOMAIN_MARKETPLACE_LISTING_CURRENCY,
  KEY_DOMAIN_MARKETPLACE_LISTING_LISTING_ID,
  KEY_DOMAIN_MARKETPLACE_LISTING_MARKETPLACE,
  KEY_DOMAIN_MARKETPLACE_LISTING_PRICE,
  KEY_DOMAIN_MARKETPLACE_LISTING_STATUS,
] as const satisfies (keyof DomainMarketplaceListing)[];

export const KEY_DOMAIN_MODIFICATION_DETAILS_DETAIL_TYPE = 'detail_type' satisfies keyof DomainModificationDetails;
export const KEY_DOMAIN_MODIFICATION_DETAILS_PART = 'part' satisfies keyof DomainModificationDetails;
export const KEY_DOMAIN_MODIFICATION_DETAILS_REQUEST_ID = 'request_id' satisfies keyof DomainModificationDetails;

export const KEYS_DOMAIN_MODIFICATION_DETAILS = [
  KEY_DOMAIN_MODIFICATION_DETAILS_DETAIL_TYPE,
  KEY_DOMAIN_MODIFICATION_DETAILS_PART,
  KEY_DOMAIN_MODIFICATION_DETAILS_REQUEST_ID,
] as const satisfies (keyof DomainModificationDetails)[];

export const KEY_DOMAIN_MODIFICATION_PART_AFTER = 'after' satisfies keyof DomainModificationPart;
export const KEY_DOMAIN_MODIFICATION_PART_BEFORE = 'before' satisfies keyof DomainModificationPart;
export const KEY_DOMAIN_MODIFICATION_PART_FIELDS = 'fields' satisfies keyof DomainModificationPart;
export const KEY_DOMAIN_MODIFICATION_PART_MESSAGE = 'message' satisfies keyof DomainModificationPart;
export const KEY_DOMAIN_MODIFICATION_PART_STATUS = 'status' satisfies keyof DomainModificationPart;

export const KEYS_DOMAIN_MODIFICATION_PART = [
  KEY_DOMAIN_MODIFICATION_PART_AFTER,
  KEY_DOMAIN_MODIFICATION_PART_BEFORE,
  KEY_DOMAIN_MODIFICATION_PART_FIELDS,
  KEY_DOMAIN_MODIFICATION_PART_MESSAGE,
  KEY_DOMAIN_MODIFICATION_PART_STATUS,
] as const satisfies (keyof DomainModificationPart)[];

export const KEY_DOMAIN_NAME_PARTS_DOMAIN = 'domain' satisfies keyof DomainNameParts;
export const KEY_DOMAIN_NAME_PARTS_SUBDOMAIN = 'subdomain' satisfies keyof DomainNameParts;
export const KEY_DOMAIN_NAME_PARTS_SUFFIX = 'suffix' satisfies keyof DomainNameParts;

export const KEYS_DOMAIN_NAME_PARTS = [
  KEY_DOMAIN_NAME_PARTS_DOMAIN,
  KEY_DOMAIN_NAME_PARTS_SUBDOMAIN,
  KEY_DOMAIN_NAME_PARTS_SUFFIX,
] as const satisfies (keyof DomainNameParts)[];

export const KEY_DOMAIN_PERIOD_UNIT = 'unit' satisfies keyof DomainPeriod;
export const KEY_DOMAIN_PERIOD_VALUE = 'value' satisfies keyof DomainPeriod;

export const KEYS_DOMAIN_PERIOD = [
  KEY_DOMAIN_PERIOD_UNIT,
  KEY_DOMAIN_PERIOD_VALUE,
] as const satisfies (keyof DomainPeriod)[];

export const KEY_DOMAIN_PRE_REGISTRATION_DETAIL_CONTACTS = 'contacts' satisfies keyof DomainPreRegistrationDetail;
export const KEY_DOMAIN_PRE_REGISTRATION_DETAIL_DOMAIN = 'domain' satisfies keyof DomainPreRegistrationDetail;
export const KEY_DOMAIN_PRE_REGISTRATION_DETAIL_DOMAIN_ID = 'domain_id' satisfies keyof DomainPreRegistrationDetail;
export const KEY_DOMAIN_PRE_REGISTRATION_DETAIL_ELIGIBLE_FROM = 'eligible_from' satisfies keyof DomainPreRegistrationDetail;
export const KEY_DOMAIN_PRE_REGISTRATION_DETAIL_HOLD_ON = 'hold_on' satisfies keyof DomainPreRegistrationDetail;
export const KEY_DOMAIN_PRE_REGISTRATION_DETAIL_MATCHING_DOMAIN = 'matching_domain' satisfies keyof DomainPreRegistrationDetail;
export const KEY_DOMAIN_PRE_REGISTRATION_DETAIL_MISSING_CONFIRMATIONS = 'missing_confirmations' satisfies keyof DomainPreRegistrationDetail;
export const KEY_DOMAIN_PRE_REGISTRATION_DETAIL_MISSING_CONTACTS = 'missing_contacts' satisfies keyof DomainPreRegistrationDetail;
export const KEY_DOMAIN_PRE_REGISTRATION_DETAIL_NEEDS_ACTION = 'needs_action' satisfies keyof DomainPreRegistrationDetail;
export const KEY_DOMAIN_PRE_REGISTRATION_DETAIL_NEW_PRICE = 'new_price' satisfies keyof DomainPreRegistrationDetail;
export const KEY_DOMAIN_PRE_REGISTRATION_DETAIL_NEW_PRICE_CURRENCY = 'new_price_currency' satisfies keyof DomainPreRegistrationDetail;
export const KEY_DOMAIN_PRE_REGISTRATION_DETAIL_PHASE = 'phase' satisfies keyof DomainPreRegistrationDetail;
export const KEY_DOMAIN_PRE_REGISTRATION_DETAIL_PHASE_STARTS_ON = 'phase_starts_on' satisfies keyof DomainPreRegistrationDetail;
export const KEY_DOMAIN_PRE_REGISTRATION_DETAIL_PREMIUM = 'premium' satisfies keyof DomainPreRegistrationDetail;
export const KEY_DOMAIN_PRE_REGISTRATION_DETAIL_SIGNED_MARK_STATUS = 'signed_mark_status' satisfies keyof DomainPreRegistrationDetail;
export const KEY_DOMAIN_PRE_REGISTRATION_DETAIL_STAGE = 'stage' satisfies keyof DomainPreRegistrationDetail;

export const KEYS_DOMAIN_PRE_REGISTRATION_DETAIL = [
  KEY_DOMAIN_PRE_REGISTRATION_DETAIL_CONTACTS,
  KEY_DOMAIN_PRE_REGISTRATION_DETAIL_DOMAIN,
  KEY_DOMAIN_PRE_REGISTRATION_DETAIL_DOMAIN_ID,
  KEY_DOMAIN_PRE_REGISTRATION_DETAIL_ELIGIBLE_FROM,
  KEY_DOMAIN_PRE_REGISTRATION_DETAIL_HOLD_ON,
  KEY_DOMAIN_PRE_REGISTRATION_DETAIL_MATCHING_DOMAIN,
  KEY_DOMAIN_PRE_REGISTRATION_DETAIL_MISSING_CONFIRMATIONS,
  KEY_DOMAIN_PRE_REGISTRATION_DETAIL_MISSING_CONTACTS,
  KEY_DOMAIN_PRE_REGISTRATION_DETAIL_NEEDS_ACTION,
  KEY_DOMAIN_PRE_REGISTRATION_DETAIL_NEW_PRICE,
  KEY_DOMAIN_PRE_REGISTRATION_DETAIL_NEW_PRICE_CURRENCY,
  KEY_DOMAIN_PRE_REGISTRATION_DETAIL_PHASE,
  KEY_DOMAIN_PRE_REGISTRATION_DETAIL_PHASE_STARTS_ON,
  KEY_DOMAIN_PRE_REGISTRATION_DETAIL_PREMIUM,
  KEY_DOMAIN_PRE_REGISTRATION_DETAIL_SIGNED_MARK_STATUS,
  KEY_DOMAIN_PRE_REGISTRATION_DETAIL_STAGE,
] as const satisfies (keyof DomainPreRegistrationDetail)[];

export const KEY_DOMAIN_PRE_REGISTRATION_ITEM_CREATE_DOMAIN = 'domain' satisfies keyof DomainPreRegistrationItemCreate;
export const KEY_DOMAIN_PRE_REGISTRATION_ITEM_CREATE_EXPECTED_PRICE = 'expected_price' satisfies keyof DomainPreRegistrationItemCreate;
export const KEY_DOMAIN_PRE_REGISTRATION_ITEM_CREATE_PHASE = 'phase' satisfies keyof DomainPreRegistrationItemCreate;
export const KEY_DOMAIN_PRE_REGISTRATION_ITEM_CREATE_REGISTRATION = 'registration' satisfies keyof DomainPreRegistrationItemCreate;
export const KEY_DOMAIN_PRE_REGISTRATION_ITEM_CREATE_SIGNED_MARK = 'signed_mark' satisfies keyof DomainPreRegistrationItemCreate;
export const KEY_DOMAIN_PRE_REGISTRATION_ITEM_CREATE_TYPE = 'type' satisfies keyof DomainPreRegistrationItemCreate;

export const KEYS_DOMAIN_PRE_REGISTRATION_ITEM_CREATE = [
  KEY_DOMAIN_PRE_REGISTRATION_ITEM_CREATE_DOMAIN,
  KEY_DOMAIN_PRE_REGISTRATION_ITEM_CREATE_EXPECTED_PRICE,
  KEY_DOMAIN_PRE_REGISTRATION_ITEM_CREATE_PHASE,
  KEY_DOMAIN_PRE_REGISTRATION_ITEM_CREATE_REGISTRATION,
  KEY_DOMAIN_PRE_REGISTRATION_ITEM_CREATE_SIGNED_MARK,
  KEY_DOMAIN_PRE_REGISTRATION_ITEM_CREATE_TYPE,
] as const satisfies (keyof DomainPreRegistrationItemCreate)[];

export const KEY_DOMAIN_PRE_REGISTRATION_ITEM_UPDATE_EXPECTED_PRICE = 'expected_price' satisfies keyof DomainPreRegistrationItemUpdate;
export const KEY_DOMAIN_PRE_REGISTRATION_ITEM_UPDATE_PHASE = 'phase' satisfies keyof DomainPreRegistrationItemUpdate;
export const KEY_DOMAIN_PRE_REGISTRATION_ITEM_UPDATE_REGISTRATION = 'registration' satisfies keyof DomainPreRegistrationItemUpdate;
export const KEY_DOMAIN_PRE_REGISTRATION_ITEM_UPDATE_SIGNED_MARK = 'signed_mark' satisfies keyof DomainPreRegistrationItemUpdate;
export const KEY_DOMAIN_PRE_REGISTRATION_ITEM_UPDATE_TYPE = 'type' satisfies keyof DomainPreRegistrationItemUpdate;

export const KEYS_DOMAIN_PRE_REGISTRATION_ITEM_UPDATE = [
  KEY_DOMAIN_PRE_REGISTRATION_ITEM_UPDATE_EXPECTED_PRICE,
  KEY_DOMAIN_PRE_REGISTRATION_ITEM_UPDATE_PHASE,
  KEY_DOMAIN_PRE_REGISTRATION_ITEM_UPDATE_REGISTRATION,
  KEY_DOMAIN_PRE_REGISTRATION_ITEM_UPDATE_SIGNED_MARK,
  KEY_DOMAIN_PRE_REGISTRATION_ITEM_UPDATE_TYPE,
] as const satisfies (keyof DomainPreRegistrationItemUpdate)[];

export const KEY_DOMAIN_PRE_REGISTRATION_REGISTRATION_ATTRIBUTES = 'attributes' satisfies keyof DomainPreRegistrationRegistration;
export const KEY_DOMAIN_PRE_REGISTRATION_REGISTRATION_CONTACTS = 'contacts' satisfies keyof DomainPreRegistrationRegistration;
export const KEY_DOMAIN_PRE_REGISTRATION_REGISTRATION_CREATE_ZONE = 'create_zone' satisfies keyof DomainPreRegistrationRegistration;
export const KEY_DOMAIN_PRE_REGISTRATION_REGISTRATION_NAMESERVERS = 'nameservers' satisfies keyof DomainPreRegistrationRegistration;
export const KEY_DOMAIN_PRE_REGISTRATION_REGISTRATION_PERIOD = 'period' satisfies keyof DomainPreRegistrationRegistration;
export const KEY_DOMAIN_PRE_REGISTRATION_REGISTRATION_RENEWAL_MODE = 'renewal_mode' satisfies keyof DomainPreRegistrationRegistration;

export const KEYS_DOMAIN_PRE_REGISTRATION_REGISTRATION = [
  KEY_DOMAIN_PRE_REGISTRATION_REGISTRATION_ATTRIBUTES,
  KEY_DOMAIN_PRE_REGISTRATION_REGISTRATION_CONTACTS,
  KEY_DOMAIN_PRE_REGISTRATION_REGISTRATION_CREATE_ZONE,
  KEY_DOMAIN_PRE_REGISTRATION_REGISTRATION_NAMESERVERS,
  KEY_DOMAIN_PRE_REGISTRATION_REGISTRATION_PERIOD,
  KEY_DOMAIN_PRE_REGISTRATION_REGISTRATION_RENEWAL_MODE,
] as const satisfies (keyof DomainPreRegistrationRegistration)[];

export const KEY_DOMAIN_PRE_REGISTRATION_REGISTRATION_UPDATE_ATTRIBUTES = 'attributes' satisfies keyof DomainPreRegistrationRegistrationUpdate;
export const KEY_DOMAIN_PRE_REGISTRATION_REGISTRATION_UPDATE_CONTACTS = 'contacts' satisfies keyof DomainPreRegistrationRegistrationUpdate;
export const KEY_DOMAIN_PRE_REGISTRATION_REGISTRATION_UPDATE_CREATE_ZONE = 'create_zone' satisfies keyof DomainPreRegistrationRegistrationUpdate;
export const KEY_DOMAIN_PRE_REGISTRATION_REGISTRATION_UPDATE_NAMESERVERS = 'nameservers' satisfies keyof DomainPreRegistrationRegistrationUpdate;
export const KEY_DOMAIN_PRE_REGISTRATION_REGISTRATION_UPDATE_PERIOD = 'period' satisfies keyof DomainPreRegistrationRegistrationUpdate;
export const KEY_DOMAIN_PRE_REGISTRATION_REGISTRATION_UPDATE_RENEWAL_MODE = 'renewal_mode' satisfies keyof DomainPreRegistrationRegistrationUpdate;

export const KEYS_DOMAIN_PRE_REGISTRATION_REGISTRATION_UPDATE = [
  KEY_DOMAIN_PRE_REGISTRATION_REGISTRATION_UPDATE_ATTRIBUTES,
  KEY_DOMAIN_PRE_REGISTRATION_REGISTRATION_UPDATE_CONTACTS,
  KEY_DOMAIN_PRE_REGISTRATION_REGISTRATION_UPDATE_CREATE_ZONE,
  KEY_DOMAIN_PRE_REGISTRATION_REGISTRATION_UPDATE_NAMESERVERS,
  KEY_DOMAIN_PRE_REGISTRATION_REGISTRATION_UPDATE_PERIOD,
  KEY_DOMAIN_PRE_REGISTRATION_REGISTRATION_UPDATE_RENEWAL_MODE,
] as const satisfies (keyof DomainPreRegistrationRegistrationUpdate)[];

export const KEY_DOMAIN_RECOMMENDATIONS_CONTEXT_CONTEXT_ID = 'context_id' satisfies keyof DomainRecommendationsContext;
export const KEY_DOMAIN_RECOMMENDATIONS_CONTEXT_CONVERSATION_ID = 'conversation_id' satisfies keyof DomainRecommendationsContext;
export const KEY_DOMAIN_RECOMMENDATIONS_CONTEXT_CREATED_AT = 'created_at' satisfies keyof DomainRecommendationsContext;
export const KEY_DOMAIN_RECOMMENDATIONS_CONTEXT_KIND = 'kind' satisfies keyof DomainRecommendationsContext;
export const KEY_DOMAIN_RECOMMENDATIONS_CONTEXT_ORGANIZATION_ID = 'organization_id' satisfies keyof DomainRecommendationsContext;
export const KEY_DOMAIN_RECOMMENDATIONS_CONTEXT_PAYLOAD = 'payload' satisfies keyof DomainRecommendationsContext;
export const KEY_DOMAIN_RECOMMENDATIONS_CONTEXT_USER_ID = 'user_id' satisfies keyof DomainRecommendationsContext;

export const KEYS_DOMAIN_RECOMMENDATIONS_CONTEXT = [
  KEY_DOMAIN_RECOMMENDATIONS_CONTEXT_CONTEXT_ID,
  KEY_DOMAIN_RECOMMENDATIONS_CONTEXT_CONVERSATION_ID,
  KEY_DOMAIN_RECOMMENDATIONS_CONTEXT_CREATED_AT,
  KEY_DOMAIN_RECOMMENDATIONS_CONTEXT_KIND,
  KEY_DOMAIN_RECOMMENDATIONS_CONTEXT_ORGANIZATION_ID,
  KEY_DOMAIN_RECOMMENDATIONS_CONTEXT_PAYLOAD,
  KEY_DOMAIN_RECOMMENDATIONS_CONTEXT_USER_ID,
] as const satisfies (keyof DomainRecommendationsContext)[];

export const KEY_DOMAIN_RECOMMENDATIONS_CONTEXT_CREATE_KIND = 'kind' satisfies keyof DomainRecommendationsContextCreate;
export const KEY_DOMAIN_RECOMMENDATIONS_CONTEXT_CREATE_PAYLOAD = 'payload' satisfies keyof DomainRecommendationsContextCreate;

export const KEYS_DOMAIN_RECOMMENDATIONS_CONTEXT_CREATE = [
  KEY_DOMAIN_RECOMMENDATIONS_CONTEXT_CREATE_KIND,
  KEY_DOMAIN_RECOMMENDATIONS_CONTEXT_CREATE_PAYLOAD,
] as const satisfies (keyof DomainRecommendationsContextCreate)[];

export const KEY_DOMAIN_REGISTRANT_CHANGE_BULK_COMMAND_COMMAND = 'command' satisfies keyof DomainRegistrantChangeBulkCommand;
export const KEY_DOMAIN_REGISTRANT_CHANGE_BULK_COMMAND_IDEMPOTENCY_KEY = 'idempotency_key' satisfies keyof DomainRegistrantChangeBulkCommand;
export const KEY_DOMAIN_REGISTRANT_CHANGE_BULK_COMMAND_PAYLOAD = 'payload' satisfies keyof DomainRegistrantChangeBulkCommand;
export const KEY_DOMAIN_REGISTRANT_CHANGE_BULK_COMMAND_VERSION = 'version' satisfies keyof DomainRegistrantChangeBulkCommand;

export const KEYS_DOMAIN_REGISTRANT_CHANGE_BULK_COMMAND = [
  KEY_DOMAIN_REGISTRANT_CHANGE_BULK_COMMAND_COMMAND,
  KEY_DOMAIN_REGISTRANT_CHANGE_BULK_COMMAND_IDEMPOTENCY_KEY,
  KEY_DOMAIN_REGISTRANT_CHANGE_BULK_COMMAND_PAYLOAD,
  KEY_DOMAIN_REGISTRANT_CHANGE_BULK_COMMAND_VERSION,
] as const satisfies (keyof DomainRegistrantChangeBulkCommand)[];

export const KEY_DOMAIN_REGISTRANT_CHANGE_BULK_INSTANCE_ATTRIBUTES = 'attributes' satisfies keyof DomainRegistrantChangeBulkInstance;
export const KEY_DOMAIN_REGISTRANT_CHANGE_BULK_INSTANCE_CONTACTS = 'contacts' satisfies keyof DomainRegistrantChangeBulkInstance;
export const KEY_DOMAIN_REGISTRANT_CHANGE_BULK_INSTANCE_DOMAIN_ID = 'domain_id' satisfies keyof DomainRegistrantChangeBulkInstance;
export const KEY_DOMAIN_REGISTRANT_CHANGE_BULK_INSTANCE_NAME = 'name' satisfies keyof DomainRegistrantChangeBulkInstance;
export const KEY_DOMAIN_REGISTRANT_CHANGE_BULK_INSTANCE_REGISTRANT = 'registrant' satisfies keyof DomainRegistrantChangeBulkInstance;
export const KEY_DOMAIN_REGISTRANT_CHANGE_BULK_INSTANCE_TRANSFER_LOCK_OPT_OUT = 'transfer_lock_opt_out' satisfies keyof DomainRegistrantChangeBulkInstance;

export const KEYS_DOMAIN_REGISTRANT_CHANGE_BULK_INSTANCE = [
  KEY_DOMAIN_REGISTRANT_CHANGE_BULK_INSTANCE_ATTRIBUTES,
  KEY_DOMAIN_REGISTRANT_CHANGE_BULK_INSTANCE_CONTACTS,
  KEY_DOMAIN_REGISTRANT_CHANGE_BULK_INSTANCE_DOMAIN_ID,
  KEY_DOMAIN_REGISTRANT_CHANGE_BULK_INSTANCE_NAME,
  KEY_DOMAIN_REGISTRANT_CHANGE_BULK_INSTANCE_REGISTRANT,
  KEY_DOMAIN_REGISTRANT_CHANGE_BULK_INSTANCE_TRANSFER_LOCK_OPT_OUT,
] as const satisfies (keyof DomainRegistrantChangeBulkInstance)[];

export const KEY_DOMAIN_REGISTRANT_CHANGE_BULK_PAYLOAD_INSTANCES = 'instances' satisfies keyof DomainRegistrantChangeBulkPayload;
export const KEY_DOMAIN_REGISTRANT_CHANGE_BULK_PAYLOAD_TEMPLATE = 'template' satisfies keyof DomainRegistrantChangeBulkPayload;

export const KEYS_DOMAIN_REGISTRANT_CHANGE_BULK_PAYLOAD = [
  KEY_DOMAIN_REGISTRANT_CHANGE_BULK_PAYLOAD_INSTANCES,
  KEY_DOMAIN_REGISTRANT_CHANGE_BULK_PAYLOAD_TEMPLATE,
] as const satisfies (keyof DomainRegistrantChangeBulkPayload)[];

export const KEY_DOMAIN_REGISTRANT_CHANGE_BULK_TEMPLATE_ATTRIBUTES = 'attributes' satisfies keyof DomainRegistrantChangeBulkTemplate;
export const KEY_DOMAIN_REGISTRANT_CHANGE_BULK_TEMPLATE_CONTACTS = 'contacts' satisfies keyof DomainRegistrantChangeBulkTemplate;
export const KEY_DOMAIN_REGISTRANT_CHANGE_BULK_TEMPLATE_REGISTRANT = 'registrant' satisfies keyof DomainRegistrantChangeBulkTemplate;
export const KEY_DOMAIN_REGISTRANT_CHANGE_BULK_TEMPLATE_TRANSFER_LOCK_OPT_OUT = 'transfer_lock_opt_out' satisfies keyof DomainRegistrantChangeBulkTemplate;

export const KEYS_DOMAIN_REGISTRANT_CHANGE_BULK_TEMPLATE = [
  KEY_DOMAIN_REGISTRANT_CHANGE_BULK_TEMPLATE_ATTRIBUTES,
  KEY_DOMAIN_REGISTRANT_CHANGE_BULK_TEMPLATE_CONTACTS,
  KEY_DOMAIN_REGISTRANT_CHANGE_BULK_TEMPLATE_REGISTRANT,
  KEY_DOMAIN_REGISTRANT_CHANGE_BULK_TEMPLATE_TRANSFER_LOCK_OPT_OUT,
] as const satisfies (keyof DomainRegistrantChangeBulkTemplate)[];

export const KEY_DOMAIN_REGISTRANT_CHANGE_CONFIRMATION_FIELDS = 'fields' satisfies keyof DomainRegistrantChangeConfirmation;

export const KEYS_DOMAIN_REGISTRANT_CHANGE_CONFIRMATION = [
  KEY_DOMAIN_REGISTRANT_CHANGE_CONFIRMATION_FIELDS,
] as const satisfies (keyof DomainRegistrantChangeConfirmation)[];

export const KEY_DOMAIN_REGISTRANT_CHANGE_REQUEST_ATTRIBUTES = 'attributes' satisfies keyof DomainRegistrantChangeRequest;
export const KEY_DOMAIN_REGISTRANT_CHANGE_REQUEST_CONTACTS = 'contacts' satisfies keyof DomainRegistrantChangeRequest;
export const KEY_DOMAIN_REGISTRANT_CHANGE_REQUEST_FIELDS = 'fields' satisfies keyof DomainRegistrantChangeRequest;
export const KEY_DOMAIN_REGISTRANT_CHANGE_REQUEST_REGISTRANT = 'registrant' satisfies keyof DomainRegistrantChangeRequest;
export const KEY_DOMAIN_REGISTRANT_CHANGE_REQUEST_TRANSFER_LOCK_OPT_OUT = 'transfer_lock_opt_out' satisfies keyof DomainRegistrantChangeRequest;

export const KEYS_DOMAIN_REGISTRANT_CHANGE_REQUEST = [
  KEY_DOMAIN_REGISTRANT_CHANGE_REQUEST_ATTRIBUTES,
  KEY_DOMAIN_REGISTRANT_CHANGE_REQUEST_CONTACTS,
  KEY_DOMAIN_REGISTRANT_CHANGE_REQUEST_FIELDS,
  KEY_DOMAIN_REGISTRANT_CHANGE_REQUEST_REGISTRANT,
  KEY_DOMAIN_REGISTRANT_CHANGE_REQUEST_TRANSFER_LOCK_OPT_OUT,
] as const satisfies (keyof DomainRegistrantChangeRequest)[];

export const KEY_DOMAIN_REGISTRANT_CHANGE_CONFIRMATION_DEADLINE = 'confirmation_deadline' satisfies keyof DomainRegistrantChange;
export const KEY_DOMAIN_REGISTRANT_CHANGE_CONFIRMATION_METHOD = 'confirmation_method' satisfies keyof DomainRegistrantChange;
export const KEY_DOMAIN_REGISTRANT_CHANGE_CREATED_ON = 'created_on' satisfies keyof DomainRegistrantChange;
export const KEY_DOMAIN_REGISTRANT_CHANGE_DOMAIN_ID = 'domain_id' satisfies keyof DomainRegistrantChange;
export const KEY_DOMAIN_REGISTRANT_CHANGE_FAILURE_REASON = 'failure_reason' satisfies keyof DomainRegistrantChange;
export const KEY_DOMAIN_REGISTRANT_CHANGE_MATERIAL = 'material' satisfies keyof DomainRegistrantChange;
export const KEY_DOMAIN_REGISTRANT_CHANGE_NEW_REGISTRANT = 'new_registrant' satisfies keyof DomainRegistrantChange;
export const KEY_DOMAIN_REGISTRANT_CHANGE_PREVIOUS_REGISTRANT = 'previous_registrant' satisfies keyof DomainRegistrantChange;
export const KEY_DOMAIN_REGISTRANT_CHANGE_REGISTRANT_CHANGE_ID = 'registrant_change_id' satisfies keyof DomainRegistrantChange;
export const KEY_DOMAIN_REGISTRANT_CHANGE_STATUS = 'status' satisfies keyof DomainRegistrantChange;
export const KEY_DOMAIN_REGISTRANT_CHANGE_TRANSFER_LOCK_OPT_OUT = 'transfer_lock_opt_out' satisfies keyof DomainRegistrantChange;
export const KEY_DOMAIN_REGISTRANT_CHANGE_TRANSFER_LOCK_UNTIL = 'transfer_lock_until' satisfies keyof DomainRegistrantChange;

export const KEYS_DOMAIN_REGISTRANT_CHANGE = [
  KEY_DOMAIN_REGISTRANT_CHANGE_CONFIRMATION_DEADLINE,
  KEY_DOMAIN_REGISTRANT_CHANGE_CONFIRMATION_METHOD,
  KEY_DOMAIN_REGISTRANT_CHANGE_CREATED_ON,
  KEY_DOMAIN_REGISTRANT_CHANGE_DOMAIN_ID,
  KEY_DOMAIN_REGISTRANT_CHANGE_FAILURE_REASON,
  KEY_DOMAIN_REGISTRANT_CHANGE_MATERIAL,
  KEY_DOMAIN_REGISTRANT_CHANGE_NEW_REGISTRANT,
  KEY_DOMAIN_REGISTRANT_CHANGE_PREVIOUS_REGISTRANT,
  KEY_DOMAIN_REGISTRANT_CHANGE_REGISTRANT_CHANGE_ID,
  KEY_DOMAIN_REGISTRANT_CHANGE_STATUS,
  KEY_DOMAIN_REGISTRANT_CHANGE_TRANSFER_LOCK_OPT_OUT,
  KEY_DOMAIN_REGISTRANT_CHANGE_TRANSFER_LOCK_UNTIL,
] as const satisfies (keyof DomainRegistrantChange)[];

export const KEY_DOMAIN_REGISTRAR_CREDENTIAL_NAME = 'name' satisfies keyof DomainRegistrarCredential;
export const KEY_DOMAIN_REGISTRAR_CREDENTIAL_REGISTRAR = 'registrar' satisfies keyof DomainRegistrarCredential;
export const KEY_DOMAIN_REGISTRAR_CREDENTIAL_REGISTRAR_CREDENTIAL_ID = 'registrar_credential_id' satisfies keyof DomainRegistrarCredential;
export const KEY_DOMAIN_REGISTRAR_CREDENTIAL_TRANSFER_ON_RENEWAL = 'transfer_on_renewal' satisfies keyof DomainRegistrarCredential;
export const KEY_DOMAIN_REGISTRAR_CREDENTIAL_TYPE = 'type' satisfies keyof DomainRegistrarCredential;

export const KEYS_DOMAIN_REGISTRAR_CREDENTIAL = [
  KEY_DOMAIN_REGISTRAR_CREDENTIAL_NAME,
  KEY_DOMAIN_REGISTRAR_CREDENTIAL_REGISTRAR,
  KEY_DOMAIN_REGISTRAR_CREDENTIAL_REGISTRAR_CREDENTIAL_ID,
  KEY_DOMAIN_REGISTRAR_CREDENTIAL_TRANSFER_ON_RENEWAL,
  KEY_DOMAIN_REGISTRAR_CREDENTIAL_TYPE,
] as const satisfies (keyof DomainRegistrarCredential)[];

export const KEY_DOMAIN_RENEW_REQUEST_CURRENT_EXPIRY_DATE = 'current_expiry_date' satisfies keyof DomainRenewRequest;
export const KEY_DOMAIN_RENEW_REQUEST_EXPECTED_PRICE = 'expected_price' satisfies keyof DomainRenewRequest;
export const KEY_DOMAIN_RENEW_REQUEST_PERIOD = 'period' satisfies keyof DomainRenewRequest;

export const KEYS_DOMAIN_RENEW_REQUEST = [
  KEY_DOMAIN_RENEW_REQUEST_CURRENT_EXPIRY_DATE,
  KEY_DOMAIN_RENEW_REQUEST_EXPECTED_PRICE,
  KEY_DOMAIN_RENEW_REQUEST_PERIOD,
] as const satisfies (keyof DomainRenewRequest)[];

export const KEY_DOMAIN_RENEW_METHOD = 'method' satisfies keyof DomainRenew;
export const KEY_DOMAIN_RENEW_NAME = 'name' satisfies keyof DomainRenew;
export const KEY_DOMAIN_RENEW_NEW_EXPIRY_DATE = 'new_expiry_date' satisfies keyof DomainRenew;
export const KEY_DOMAIN_RENEW_PERIOD_EXTENDED = 'period_extended' satisfies keyof DomainRenew;
export const KEY_DOMAIN_RENEW_REQUEST_ID = 'request_id' satisfies keyof DomainRenew;
export const KEY_DOMAIN_RENEW_STATUS = 'status' satisfies keyof DomainRenew;

export const KEYS_DOMAIN_RENEW = [
  KEY_DOMAIN_RENEW_METHOD,
  KEY_DOMAIN_RENEW_NAME,
  KEY_DOMAIN_RENEW_NEW_EXPIRY_DATE,
  KEY_DOMAIN_RENEW_PERIOD_EXTENDED,
  KEY_DOMAIN_RENEW_REQUEST_ID,
  KEY_DOMAIN_RENEW_STATUS,
] as const satisfies (keyof DomainRenew)[];

export const KEY_DOMAIN_RENEWAL_DETAILS_DETAIL_TYPE = 'detail_type' satisfies keyof DomainRenewalDetails;
export const KEY_DOMAIN_RENEWAL_DETAILS_EXPIRES_ON = 'expires_on' satisfies keyof DomainRenewalDetails;

export const KEYS_DOMAIN_RENEWAL_DETAILS = [
  KEY_DOMAIN_RENEWAL_DETAILS_DETAIL_TYPE,
  KEY_DOMAIN_RENEWAL_DETAILS_EXPIRES_ON,
] as const satisfies (keyof DomainRenewalDetails)[];

export const KEY_DOMAIN_RENEWAL_PRICE_CURRENCY = 'currency' satisfies keyof DomainRenewalPrice;
export const KEY_DOMAIN_RENEWAL_PRICE_IS_PREMIUM = 'is_premium' satisfies keyof DomainRenewalPrice;
export const KEY_DOMAIN_RENEWAL_PRICE_PERIOD = 'period' satisfies keyof DomainRenewalPrice;
export const KEY_DOMAIN_RENEWAL_PRICE_PRICE = 'price' satisfies keyof DomainRenewalPrice;

export const KEYS_DOMAIN_RENEWAL_PRICE = [
  KEY_DOMAIN_RENEWAL_PRICE_CURRENCY,
  KEY_DOMAIN_RENEWAL_PRICE_IS_PREMIUM,
  KEY_DOMAIN_RENEWAL_PRICE_PERIOD,
  KEY_DOMAIN_RENEWAL_PRICE_PRICE,
] as const satisfies (keyof DomainRenewalPrice)[];

export const KEY_DOMAIN_ACTIVE_VERIFICATIONS = 'active_verifications' satisfies keyof Domain;
export const KEY_DOMAIN_AUTH_CODE = 'auth_code' satisfies keyof Domain;
export const KEY_DOMAIN_AUTH_CODE_EXPIRES_ON = 'auth_code_expires_on' satisfies keyof Domain;
export const KEY_DOMAIN_CANCELED_ON = 'canceled_on' satisfies keyof Domain;
export const KEY_DOMAIN_CONNECTED_ACCOUNT = 'connected_account' satisfies keyof Domain;
export const KEY_DOMAIN_CONTACTS = 'contacts' satisfies keyof Domain;
export const KEY_DOMAIN_CREATED_ON = 'created_on' satisfies keyof Domain;
export const KEY_DOMAIN_CUSTOM_FIELDS = 'custom_fields' satisfies keyof Domain;
export const KEY_DOMAIN_DELETED_ON = 'deleted_on' satisfies keyof Domain;
export const KEY_DOMAIN_DOMAIN_ID = 'domain_id' satisfies keyof Domain;
export const KEY_DOMAIN_EXPIRES_ON = 'expires_on' satisfies keyof Domain;
export const KEY_DOMAIN_HOSTS = 'hosts' satisfies keyof Domain;
export const KEY_DOMAIN_IS_PREMIUM = 'is_premium' satisfies keyof Domain;
export const KEY_DOMAIN_MARKETPLACE_LISTINGS = 'marketplace_listings' satisfies keyof Domain;
export const KEY_DOMAIN_NAME = 'name' satisfies keyof Domain;
export const KEY_DOMAIN_NAME_ACE = 'name_ace' satisfies keyof Domain;
export const KEY_DOMAIN_NAME_UNICODE = 'name_unicode' satisfies keyof Domain;
export const KEY_DOMAIN_NAMESERVERS = 'nameservers' satisfies keyof Domain;
export const KEY_DOMAIN_NEXT_ACTION_ON = 'next_action_on' satisfies keyof Domain;
export const KEY_DOMAIN_NEXT_ACTION_TYPE = 'next_action_type' satisfies keyof Domain;
export const KEY_DOMAIN_OWNER_ID = 'owner_id' satisfies keyof Domain;
export const KEY_DOMAIN_READ_ONLY = 'read_only' satisfies keyof Domain;
export const KEY_DOMAIN_REGISTERED_ON = 'registered_on' satisfies keyof Domain;
export const KEY_DOMAIN_REGISTRANT_CHANGE = 'registrant_change' satisfies keyof Domain;
export const KEY_DOMAIN_REGISTRY_ACCOUNT_ID = 'registry_account_id' satisfies keyof Domain;
export const KEY_DOMAIN_REGISTRY_STATUSES = 'registry_statuses' satisfies keyof Domain;
export const KEY_DOMAIN_RENEWAL_MODE = 'renewal_mode' satisfies keyof Domain;
export const KEY_DOMAIN_RENEWAL_PERIOD = 'renewal_period' satisfies keyof Domain;
export const KEY_DOMAIN_RENEWAL_PRICE = 'renewal_price' satisfies keyof Domain;
export const KEY_DOMAIN_ROID = 'roid' satisfies keyof Domain;
export const KEY_DOMAIN_SLD = 'sld' satisfies keyof Domain;
export const KEY_DOMAIN_STATUS_TAGS = 'status_tags' satisfies keyof Domain;
export const KEY_DOMAIN_TAGS = 'tags' satisfies keyof Domain;
export const KEY_DOMAIN_TLD = 'tld' satisfies keyof Domain;
export const KEY_DOMAIN_TRANSFER_LOCK = 'transfer_lock' satisfies keyof Domain;
export const KEY_DOMAIN_TRANSFERRED_ON = 'transferred_on' satisfies keyof Domain;
export const KEY_DOMAIN_UPDATED_ON = 'updated_on' satisfies keyof Domain;
export const KEY_DOMAIN_VERIFICATION_REQUIRED = 'verification_required' satisfies keyof Domain;

export const KEYS_DOMAIN = [
  KEY_DOMAIN_ACTIVE_VERIFICATIONS,
  KEY_DOMAIN_AUTH_CODE,
  KEY_DOMAIN_AUTH_CODE_EXPIRES_ON,
  KEY_DOMAIN_CANCELED_ON,
  KEY_DOMAIN_CONNECTED_ACCOUNT,
  KEY_DOMAIN_CONTACTS,
  KEY_DOMAIN_CREATED_ON,
  KEY_DOMAIN_CUSTOM_FIELDS,
  KEY_DOMAIN_DELETED_ON,
  KEY_DOMAIN_DOMAIN_ID,
  KEY_DOMAIN_EXPIRES_ON,
  KEY_DOMAIN_HOSTS,
  KEY_DOMAIN_IS_PREMIUM,
  KEY_DOMAIN_MARKETPLACE_LISTINGS,
  KEY_DOMAIN_NAME,
  KEY_DOMAIN_NAME_ACE,
  KEY_DOMAIN_NAME_UNICODE,
  KEY_DOMAIN_NAMESERVERS,
  KEY_DOMAIN_NEXT_ACTION_ON,
  KEY_DOMAIN_NEXT_ACTION_TYPE,
  KEY_DOMAIN_OWNER_ID,
  KEY_DOMAIN_READ_ONLY,
  KEY_DOMAIN_REGISTERED_ON,
  KEY_DOMAIN_REGISTRANT_CHANGE,
  KEY_DOMAIN_REGISTRY_ACCOUNT_ID,
  KEY_DOMAIN_REGISTRY_STATUSES,
  KEY_DOMAIN_RENEWAL_MODE,
  KEY_DOMAIN_RENEWAL_PERIOD,
  KEY_DOMAIN_RENEWAL_PRICE,
  KEY_DOMAIN_ROID,
  KEY_DOMAIN_SLD,
  KEY_DOMAIN_STATUS_TAGS,
  KEY_DOMAIN_TAGS,
  KEY_DOMAIN_TLD,
  KEY_DOMAIN_TRANSFER_LOCK,
  KEY_DOMAIN_TRANSFERRED_ON,
  KEY_DOMAIN_UPDATED_ON,
  KEY_DOMAIN_VERIFICATION_REQUIRED,
] as const satisfies (keyof Domain)[];

export const KEY_DOMAIN_RESTORE_REQUEST_ADDITIONAL_INFO = 'additional_info' satisfies keyof DomainRestoreRequest;
export const KEY_DOMAIN_RESTORE_REQUEST_EXPECTED_PRICE = 'expected_price' satisfies keyof DomainRestoreRequest;
export const KEY_DOMAIN_RESTORE_REQUEST_REASON = 'reason' satisfies keyof DomainRestoreRequest;

export const KEYS_DOMAIN_RESTORE_REQUEST = [
  KEY_DOMAIN_RESTORE_REQUEST_ADDITIONAL_INFO,
  KEY_DOMAIN_RESTORE_REQUEST_EXPECTED_PRICE,
  KEY_DOMAIN_RESTORE_REQUEST_REASON,
] as const satisfies (keyof DomainRestoreRequest)[];

export const KEY_DOMAIN_RESTORE_DOMAIN_ID = 'domain_id' satisfies keyof DomainRestore;
export const KEY_DOMAIN_RESTORE_NAME = 'name' satisfies keyof DomainRestore;
export const KEY_DOMAIN_RESTORE_RESTORED_AT = 'restored_at' satisfies keyof DomainRestore;

export const KEYS_DOMAIN_RESTORE = [
  KEY_DOMAIN_RESTORE_DOMAIN_ID,
  KEY_DOMAIN_RESTORE_NAME,
  KEY_DOMAIN_RESTORE_RESTORED_AT,
] as const satisfies (keyof DomainRestore)[];

export const KEY_DOMAIN_SEARCH_META_PROCESSING_TIME_MS = 'processing_time_ms' satisfies keyof DomainSearchMeta;
export const KEY_DOMAIN_SEARCH_META_TOTAL = 'total' satisfies keyof DomainSearchMeta;

export const KEYS_DOMAIN_SEARCH_META = [
  KEY_DOMAIN_SEARCH_META_PROCESSING_TIME_MS,
  KEY_DOMAIN_SEARCH_META_TOTAL,
] as const satisfies (keyof DomainSearchMeta)[];

export const KEY_DOMAIN_SEARCH_META = 'meta' satisfies keyof DomainSearch;
export const KEY_DOMAIN_SEARCH_RESULTS = 'results' satisfies keyof DomainSearch;

export const KEYS_DOMAIN_SEARCH = [
  KEY_DOMAIN_SEARCH_META,
  KEY_DOMAIN_SEARCH_RESULTS,
] as const satisfies (keyof DomainSearch)[];

export const KEY_DOMAIN_SEARCH_SUGGESTION_PRICE_DATA_AMOUNT = 'amount' satisfies keyof DomainSearchSuggestionPriceData;
export const KEY_DOMAIN_SEARCH_SUGGESTION_PRICE_DATA_CURRENCY = 'currency' satisfies keyof DomainSearchSuggestionPriceData;
export const KEY_DOMAIN_SEARCH_SUGGESTION_PRICE_DATA_PERIOD = 'period' satisfies keyof DomainSearchSuggestionPriceData;

export const KEYS_DOMAIN_SEARCH_SUGGESTION_PRICE_DATA = [
  KEY_DOMAIN_SEARCH_SUGGESTION_PRICE_DATA_AMOUNT,
  KEY_DOMAIN_SEARCH_SUGGESTION_PRICE_DATA_CURRENCY,
  KEY_DOMAIN_SEARCH_SUGGESTION_PRICE_DATA_PERIOD,
] as const satisfies (keyof DomainSearchSuggestionPriceData)[];

export const KEY_DOMAIN_SEARCH_SUGGESTION_WITH_PRICE_AVAILABLE = 'available' satisfies keyof DomainSearchSuggestionWithPrice;
export const KEY_DOMAIN_SEARCH_SUGGESTION_WITH_PRICE_CONNECTED_ACCOUNT = 'connected_account' satisfies keyof DomainSearchSuggestionWithPrice;
export const KEY_DOMAIN_SEARCH_SUGGESTION_WITH_PRICE_DOMAIN = 'domain' satisfies keyof DomainSearchSuggestionWithPrice;
export const KEY_DOMAIN_SEARCH_SUGGESTION_WITH_PRICE_ERROR = 'error' satisfies keyof DomainSearchSuggestionWithPrice;
export const KEY_DOMAIN_SEARCH_SUGGESTION_WITH_PRICE_MARKETPLACE = 'marketplace' satisfies keyof DomainSearchSuggestionWithPrice;
export const KEY_DOMAIN_SEARCH_SUGGESTION_WITH_PRICE_PREMIUM = 'premium' satisfies keyof DomainSearchSuggestionWithPrice;
export const KEY_DOMAIN_SEARCH_SUGGESTION_WITH_PRICE_PRICE = 'price' satisfies keyof DomainSearchSuggestionWithPrice;
export const KEY_DOMAIN_SEARCH_SUGGESTION_WITH_PRICE_RENEWAL_PRICE = 'renewal_price' satisfies keyof DomainSearchSuggestionWithPrice;

export const KEYS_DOMAIN_SEARCH_SUGGESTION_WITH_PRICE = [
  KEY_DOMAIN_SEARCH_SUGGESTION_WITH_PRICE_AVAILABLE,
  KEY_DOMAIN_SEARCH_SUGGESTION_WITH_PRICE_CONNECTED_ACCOUNT,
  KEY_DOMAIN_SEARCH_SUGGESTION_WITH_PRICE_DOMAIN,
  KEY_DOMAIN_SEARCH_SUGGESTION_WITH_PRICE_ERROR,
  KEY_DOMAIN_SEARCH_SUGGESTION_WITH_PRICE_MARKETPLACE,
  KEY_DOMAIN_SEARCH_SUGGESTION_WITH_PRICE_PREMIUM,
  KEY_DOMAIN_SEARCH_SUGGESTION_WITH_PRICE_PRICE,
  KEY_DOMAIN_SEARCH_SUGGESTION_WITH_PRICE_RENEWAL_PRICE,
] as const satisfies (keyof DomainSearchSuggestionWithPrice)[];

export const KEY_DOMAIN_STATISTICS_BREAKDOWN_ROW_CREATE = 'create' satisfies keyof DomainStatisticsBreakdownRow;
export const KEY_DOMAIN_STATISTICS_BREAKDOWN_ROW_DELETE = 'delete' satisfies keyof DomainStatisticsBreakdownRow;
export const KEY_DOMAIN_STATISTICS_BREAKDOWN_ROW_KEY = 'key' satisfies keyof DomainStatisticsBreakdownRow;
export const KEY_DOMAIN_STATISTICS_BREAKDOWN_ROW_LABEL = 'label' satisfies keyof DomainStatisticsBreakdownRow;
export const KEY_DOMAIN_STATISTICS_BREAKDOWN_ROW_NET = 'net' satisfies keyof DomainStatisticsBreakdownRow;
export const KEY_DOMAIN_STATISTICS_BREAKDOWN_ROW_RENEW = 'renew' satisfies keyof DomainStatisticsBreakdownRow;
export const KEY_DOMAIN_STATISTICS_BREAKDOWN_ROW_RESTORE = 'restore' satisfies keyof DomainStatisticsBreakdownRow;
export const KEY_DOMAIN_STATISTICS_BREAKDOWN_ROW_TOTAL = 'total' satisfies keyof DomainStatisticsBreakdownRow;
export const KEY_DOMAIN_STATISTICS_BREAKDOWN_ROW_TRANSFER = 'transfer' satisfies keyof DomainStatisticsBreakdownRow;
export const KEY_DOMAIN_STATISTICS_BREAKDOWN_ROW_TRANSFER_OUT = 'transfer_out' satisfies keyof DomainStatisticsBreakdownRow;

export const KEYS_DOMAIN_STATISTICS_BREAKDOWN_ROW = [
  KEY_DOMAIN_STATISTICS_BREAKDOWN_ROW_CREATE,
  KEY_DOMAIN_STATISTICS_BREAKDOWN_ROW_DELETE,
  KEY_DOMAIN_STATISTICS_BREAKDOWN_ROW_KEY,
  KEY_DOMAIN_STATISTICS_BREAKDOWN_ROW_LABEL,
  KEY_DOMAIN_STATISTICS_BREAKDOWN_ROW_NET,
  KEY_DOMAIN_STATISTICS_BREAKDOWN_ROW_RENEW,
  KEY_DOMAIN_STATISTICS_BREAKDOWN_ROW_RESTORE,
  KEY_DOMAIN_STATISTICS_BREAKDOWN_ROW_TOTAL,
  KEY_DOMAIN_STATISTICS_BREAKDOWN_ROW_TRANSFER,
  KEY_DOMAIN_STATISTICS_BREAKDOWN_ROW_TRANSFER_OUT,
] as const satisfies (keyof DomainStatisticsBreakdownRow)[];

export const KEY_DOMAIN_STATISTICS_BUCKET_COVERED_FROM = 'covered_from' satisfies keyof DomainStatisticsBucket;
export const KEY_DOMAIN_STATISTICS_BUCKET_COVERED_TO = 'covered_to' satisfies keyof DomainStatisticsBucket;
export const KEY_DOMAIN_STATISTICS_BUCKET_CREATE = 'create' satisfies keyof DomainStatisticsBucket;
export const KEY_DOMAIN_STATISTICS_BUCKET_DELETE = 'delete' satisfies keyof DomainStatisticsBucket;
export const KEY_DOMAIN_STATISTICS_BUCKET_NET = 'net' satisfies keyof DomainStatisticsBucket;
export const KEY_DOMAIN_STATISTICS_BUCKET_PARTIAL = 'partial' satisfies keyof DomainStatisticsBucket;
export const KEY_DOMAIN_STATISTICS_BUCKET_PERIOD_END = 'period_end' satisfies keyof DomainStatisticsBucket;
export const KEY_DOMAIN_STATISTICS_BUCKET_PERIOD_START = 'period_start' satisfies keyof DomainStatisticsBucket;
export const KEY_DOMAIN_STATISTICS_BUCKET_RENEW = 'renew' satisfies keyof DomainStatisticsBucket;
export const KEY_DOMAIN_STATISTICS_BUCKET_RESTORE = 'restore' satisfies keyof DomainStatisticsBucket;
export const KEY_DOMAIN_STATISTICS_BUCKET_TRANSFER = 'transfer' satisfies keyof DomainStatisticsBucket;
export const KEY_DOMAIN_STATISTICS_BUCKET_TRANSFER_OUT = 'transfer_out' satisfies keyof DomainStatisticsBucket;

export const KEYS_DOMAIN_STATISTICS_BUCKET = [
  KEY_DOMAIN_STATISTICS_BUCKET_COVERED_FROM,
  KEY_DOMAIN_STATISTICS_BUCKET_COVERED_TO,
  KEY_DOMAIN_STATISTICS_BUCKET_CREATE,
  KEY_DOMAIN_STATISTICS_BUCKET_DELETE,
  KEY_DOMAIN_STATISTICS_BUCKET_NET,
  KEY_DOMAIN_STATISTICS_BUCKET_PARTIAL,
  KEY_DOMAIN_STATISTICS_BUCKET_PERIOD_END,
  KEY_DOMAIN_STATISTICS_BUCKET_PERIOD_START,
  KEY_DOMAIN_STATISTICS_BUCKET_RENEW,
  KEY_DOMAIN_STATISTICS_BUCKET_RESTORE,
  KEY_DOMAIN_STATISTICS_BUCKET_TRANSFER,
  KEY_DOMAIN_STATISTICS_BUCKET_TRANSFER_OUT,
] as const satisfies (keyof DomainStatisticsBucket)[];

export const KEY_DOMAIN_STATISTICS_BREAKDOWN = 'breakdown' satisfies keyof DomainStatistics;
export const KEY_DOMAIN_STATISTICS_BUCKETS = 'buckets' satisfies keyof DomainStatistics;
export const KEY_DOMAIN_STATISTICS_DATA_AVAILABLE_FROM = 'data_available_from' satisfies keyof DomainStatistics;
export const KEY_DOMAIN_STATISTICS_DATA_AVAILABLE_TO = 'data_available_to' satisfies keyof DomainStatistics;
export const KEY_DOMAIN_STATISTICS_END_DATE = 'end_date' satisfies keyof DomainStatistics;
export const KEY_DOMAIN_STATISTICS_GRANULARITY = 'granularity' satisfies keyof DomainStatistics;
export const KEY_DOMAIN_STATISTICS_ORGANIZATION_ID = 'organization_id' satisfies keyof DomainStatistics;
export const KEY_DOMAIN_STATISTICS_START_DATE = 'start_date' satisfies keyof DomainStatistics;
export const KEY_DOMAIN_STATISTICS_TOTALS = 'totals' satisfies keyof DomainStatistics;

export const KEYS_DOMAIN_STATISTICS = [
  KEY_DOMAIN_STATISTICS_BREAKDOWN,
  KEY_DOMAIN_STATISTICS_BUCKETS,
  KEY_DOMAIN_STATISTICS_DATA_AVAILABLE_FROM,
  KEY_DOMAIN_STATISTICS_DATA_AVAILABLE_TO,
  KEY_DOMAIN_STATISTICS_END_DATE,
  KEY_DOMAIN_STATISTICS_GRANULARITY,
  KEY_DOMAIN_STATISTICS_ORGANIZATION_ID,
  KEY_DOMAIN_STATISTICS_START_DATE,
  KEY_DOMAIN_STATISTICS_TOTALS,
] as const satisfies (keyof DomainStatistics)[];

export const KEY_DOMAIN_STATISTICS_TOTALS_CREATE = 'create' satisfies keyof DomainStatisticsTotals;
export const KEY_DOMAIN_STATISTICS_TOTALS_DELETE = 'delete' satisfies keyof DomainStatisticsTotals;
export const KEY_DOMAIN_STATISTICS_TOTALS_NET = 'net' satisfies keyof DomainStatisticsTotals;
export const KEY_DOMAIN_STATISTICS_TOTALS_RENEW = 'renew' satisfies keyof DomainStatisticsTotals;
export const KEY_DOMAIN_STATISTICS_TOTALS_RESTORE = 'restore' satisfies keyof DomainStatisticsTotals;
export const KEY_DOMAIN_STATISTICS_TOTALS_TOTAL = 'total' satisfies keyof DomainStatisticsTotals;
export const KEY_DOMAIN_STATISTICS_TOTALS_TRANSFER = 'transfer' satisfies keyof DomainStatisticsTotals;
export const KEY_DOMAIN_STATISTICS_TOTALS_TRANSFER_OUT = 'transfer_out' satisfies keyof DomainStatisticsTotals;

export const KEYS_DOMAIN_STATISTICS_TOTALS = [
  KEY_DOMAIN_STATISTICS_TOTALS_CREATE,
  KEY_DOMAIN_STATISTICS_TOTALS_DELETE,
  KEY_DOMAIN_STATISTICS_TOTALS_NET,
  KEY_DOMAIN_STATISTICS_TOTALS_RENEW,
  KEY_DOMAIN_STATISTICS_TOTALS_RESTORE,
  KEY_DOMAIN_STATISTICS_TOTALS_TOTAL,
  KEY_DOMAIN_STATISTICS_TOTALS_TRANSFER,
  KEY_DOMAIN_STATISTICS_TOTALS_TRANSFER_OUT,
] as const satisfies (keyof DomainStatisticsTotals)[];

export const KEY_DOMAIN_STATUS_RESPONSE_STATUS = 'status' satisfies keyof DomainStatusResponse;

export const KEYS_DOMAIN_STATUS_RESPONSE = [
  KEY_DOMAIN_STATUS_RESPONSE_STATUS,
] as const satisfies (keyof DomainStatusResponse)[];

export const KEY_DOMAIN_STATUSES_BASE_DEFAULT = 'default' satisfies keyof DomainStatusesBase;
export const KEY_DOMAIN_STATUSES_BASE_STATUS_MAPPING = 'status_mapping' satisfies keyof DomainStatusesBase;
export const KEY_DOMAIN_STATUSES_BASE_SUPPORTED_STATUSES = 'supported_statuses' satisfies keyof DomainStatusesBase;

export const KEYS_DOMAIN_STATUSES_BASE = [
  KEY_DOMAIN_STATUSES_BASE_DEFAULT,
  KEY_DOMAIN_STATUSES_BASE_STATUS_MAPPING,
  KEY_DOMAIN_STATUSES_BASE_SUPPORTED_STATUSES,
] as const satisfies (keyof DomainStatusesBase)[];

export const KEY_DOMAIN_SUMMARY_DATA_BY_ACCOUNT_TYPE = 'by_account_type' satisfies keyof DomainSummaryData;
export const KEY_DOMAIN_SUMMARY_DATA_BY_ORGANIZATION = 'by_organization' satisfies keyof DomainSummaryData;
export const KEY_DOMAIN_SUMMARY_DATA_BY_STATUS = 'by_status' satisfies keyof DomainSummaryData;
export const KEY_DOMAIN_SUMMARY_DATA_BY_STATUS_TAG = 'by_status_tag' satisfies keyof DomainSummaryData;
export const KEY_DOMAIN_SUMMARY_DATA_BY_TLD = 'by_tld' satisfies keyof DomainSummaryData;
export const KEY_DOMAIN_SUMMARY_DATA_EXPIRING_SOON = 'expiring_soon' satisfies keyof DomainSummaryData;
export const KEY_DOMAIN_SUMMARY_DATA_TOTAL_COUNT = 'total_count' satisfies keyof DomainSummaryData;

export const KEYS_DOMAIN_SUMMARY_DATA = [
  KEY_DOMAIN_SUMMARY_DATA_BY_ACCOUNT_TYPE,
  KEY_DOMAIN_SUMMARY_DATA_BY_ORGANIZATION,
  KEY_DOMAIN_SUMMARY_DATA_BY_STATUS,
  KEY_DOMAIN_SUMMARY_DATA_BY_STATUS_TAG,
  KEY_DOMAIN_SUMMARY_DATA_BY_TLD,
  KEY_DOMAIN_SUMMARY_DATA_EXPIRING_SOON,
  KEY_DOMAIN_SUMMARY_DATA_TOTAL_COUNT,
] as const satisfies (keyof DomainSummaryData)[];

export const KEY_DOMAIN_SUMMARY_DOMAINS = 'domains' satisfies keyof DomainSummary;
export const KEY_DOMAIN_SUMMARY_ORGANIZATION_ID = 'organization_id' satisfies keyof DomainSummary;

export const KEYS_DOMAIN_SUMMARY = [
  KEY_DOMAIN_SUMMARY_DOMAINS,
  KEY_DOMAIN_SUMMARY_ORGANIZATION_ID,
] as const satisfies (keyof DomainSummary)[];

export const KEY_DOMAIN_TRANSFER_BULK_COMMAND_COMMAND = 'command' satisfies keyof DomainTransferBulkCommand;
export const KEY_DOMAIN_TRANSFER_BULK_COMMAND_IDEMPOTENCY_KEY = 'idempotency_key' satisfies keyof DomainTransferBulkCommand;
export const KEY_DOMAIN_TRANSFER_BULK_COMMAND_PAYLOAD = 'payload' satisfies keyof DomainTransferBulkCommand;
export const KEY_DOMAIN_TRANSFER_BULK_COMMAND_VERSION = 'version' satisfies keyof DomainTransferBulkCommand;

export const KEYS_DOMAIN_TRANSFER_BULK_COMMAND = [
  KEY_DOMAIN_TRANSFER_BULK_COMMAND_COMMAND,
  KEY_DOMAIN_TRANSFER_BULK_COMMAND_IDEMPOTENCY_KEY,
  KEY_DOMAIN_TRANSFER_BULK_COMMAND_PAYLOAD,
  KEY_DOMAIN_TRANSFER_BULK_COMMAND_VERSION,
] as const satisfies (keyof DomainTransferBulkCommand)[];

export const KEY_DOMAIN_TRANSFER_BULK_INSTANCE_ATTRIBUTES = 'attributes' satisfies keyof DomainTransferBulkInstance;
export const KEY_DOMAIN_TRANSFER_BULK_INSTANCE_AUTH_CODE = 'auth_code' satisfies keyof DomainTransferBulkInstance;
export const KEY_DOMAIN_TRANSFER_BULK_INSTANCE_CONTACTS = 'contacts' satisfies keyof DomainTransferBulkInstance;
export const KEY_DOMAIN_TRANSFER_BULK_INSTANCE_CREATE_ZONE = 'create_zone' satisfies keyof DomainTransferBulkInstance;
export const KEY_DOMAIN_TRANSFER_BULK_INSTANCE_CUSTOM_FIELDS = 'custom_fields' satisfies keyof DomainTransferBulkInstance;
export const KEY_DOMAIN_TRANSFER_BULK_INSTANCE_EXPECTED_PRICE = 'expected_price' satisfies keyof DomainTransferBulkInstance;
export const KEY_DOMAIN_TRANSFER_BULK_INSTANCE_NAME = 'name' satisfies keyof DomainTransferBulkInstance;
export const KEY_DOMAIN_TRANSFER_BULK_INSTANCE_NAMESERVERS = 'nameservers' satisfies keyof DomainTransferBulkInstance;
export const KEY_DOMAIN_TRANSFER_BULK_INSTANCE_PERIOD = 'period' satisfies keyof DomainTransferBulkInstance;
export const KEY_DOMAIN_TRANSFER_BULK_INSTANCE_RENEWAL_MODE = 'renewal_mode' satisfies keyof DomainTransferBulkInstance;

export const KEYS_DOMAIN_TRANSFER_BULK_INSTANCE = [
  KEY_DOMAIN_TRANSFER_BULK_INSTANCE_ATTRIBUTES,
  KEY_DOMAIN_TRANSFER_BULK_INSTANCE_AUTH_CODE,
  KEY_DOMAIN_TRANSFER_BULK_INSTANCE_CONTACTS,
  KEY_DOMAIN_TRANSFER_BULK_INSTANCE_CREATE_ZONE,
  KEY_DOMAIN_TRANSFER_BULK_INSTANCE_CUSTOM_FIELDS,
  KEY_DOMAIN_TRANSFER_BULK_INSTANCE_EXPECTED_PRICE,
  KEY_DOMAIN_TRANSFER_BULK_INSTANCE_NAME,
  KEY_DOMAIN_TRANSFER_BULK_INSTANCE_NAMESERVERS,
  KEY_DOMAIN_TRANSFER_BULK_INSTANCE_PERIOD,
  KEY_DOMAIN_TRANSFER_BULK_INSTANCE_RENEWAL_MODE,
] as const satisfies (keyof DomainTransferBulkInstance)[];

export const KEY_DOMAIN_TRANSFER_BULK_PAYLOAD_INSTANCES = 'instances' satisfies keyof DomainTransferBulkPayload;
export const KEY_DOMAIN_TRANSFER_BULK_PAYLOAD_TEMPLATE = 'template' satisfies keyof DomainTransferBulkPayload;

export const KEYS_DOMAIN_TRANSFER_BULK_PAYLOAD = [
  KEY_DOMAIN_TRANSFER_BULK_PAYLOAD_INSTANCES,
  KEY_DOMAIN_TRANSFER_BULK_PAYLOAD_TEMPLATE,
] as const satisfies (keyof DomainTransferBulkPayload)[];

export const KEY_DOMAIN_TRANSFER_BULK_TEMPLATE_ATTRIBUTES = 'attributes' satisfies keyof DomainTransferBulkTemplate;
export const KEY_DOMAIN_TRANSFER_BULK_TEMPLATE_CONTACTS = 'contacts' satisfies keyof DomainTransferBulkTemplate;
export const KEY_DOMAIN_TRANSFER_BULK_TEMPLATE_CREATE_ZONE = 'create_zone' satisfies keyof DomainTransferBulkTemplate;
export const KEY_DOMAIN_TRANSFER_BULK_TEMPLATE_CUSTOM_FIELDS = 'custom_fields' satisfies keyof DomainTransferBulkTemplate;
export const KEY_DOMAIN_TRANSFER_BULK_TEMPLATE_NAMESERVERS = 'nameservers' satisfies keyof DomainTransferBulkTemplate;
export const KEY_DOMAIN_TRANSFER_BULK_TEMPLATE_PERIOD = 'period' satisfies keyof DomainTransferBulkTemplate;
export const KEY_DOMAIN_TRANSFER_BULK_TEMPLATE_RENEWAL_MODE = 'renewal_mode' satisfies keyof DomainTransferBulkTemplate;

export const KEYS_DOMAIN_TRANSFER_BULK_TEMPLATE = [
  KEY_DOMAIN_TRANSFER_BULK_TEMPLATE_ATTRIBUTES,
  KEY_DOMAIN_TRANSFER_BULK_TEMPLATE_CONTACTS,
  KEY_DOMAIN_TRANSFER_BULK_TEMPLATE_CREATE_ZONE,
  KEY_DOMAIN_TRANSFER_BULK_TEMPLATE_CUSTOM_FIELDS,
  KEY_DOMAIN_TRANSFER_BULK_TEMPLATE_NAMESERVERS,
  KEY_DOMAIN_TRANSFER_BULK_TEMPLATE_PERIOD,
  KEY_DOMAIN_TRANSFER_BULK_TEMPLATE_RENEWAL_MODE,
] as const satisfies (keyof DomainTransferBulkTemplate)[];

export const KEY_DOMAIN_TRANSFER_COMMAND_COMMAND = 'command' satisfies keyof DomainTransferCommand;
export const KEY_DOMAIN_TRANSFER_COMMAND_IDEMPOTENCY_KEY = 'idempotency_key' satisfies keyof DomainTransferCommand;
export const KEY_DOMAIN_TRANSFER_COMMAND_PAYLOAD = 'payload' satisfies keyof DomainTransferCommand;
export const KEY_DOMAIN_TRANSFER_COMMAND_VERSION = 'version' satisfies keyof DomainTransferCommand;

export const KEYS_DOMAIN_TRANSFER_COMMAND = [
  KEY_DOMAIN_TRANSFER_COMMAND_COMMAND,
  KEY_DOMAIN_TRANSFER_COMMAND_IDEMPOTENCY_KEY,
  KEY_DOMAIN_TRANSFER_COMMAND_PAYLOAD,
  KEY_DOMAIN_TRANSFER_COMMAND_VERSION,
] as const satisfies (keyof DomainTransferCommand)[];

export const KEY_DOMAIN_TRANSFER_IN_ATTRIBUTES = 'attributes' satisfies keyof DomainTransferIn;
export const KEY_DOMAIN_TRANSFER_IN_AUTH_CODE = 'auth_code' satisfies keyof DomainTransferIn;
export const KEY_DOMAIN_TRANSFER_IN_CONTACTS = 'contacts' satisfies keyof DomainTransferIn;
export const KEY_DOMAIN_TRANSFER_IN_CREATE_ZONE = 'create_zone' satisfies keyof DomainTransferIn;
export const KEY_DOMAIN_TRANSFER_IN_CUSTOM_FIELDS = 'custom_fields' satisfies keyof DomainTransferIn;
export const KEY_DOMAIN_TRANSFER_IN_EXPECTED_PRICE = 'expected_price' satisfies keyof DomainTransferIn;
export const KEY_DOMAIN_TRANSFER_IN_NAME = 'name' satisfies keyof DomainTransferIn;
export const KEY_DOMAIN_TRANSFER_IN_NAMESERVERS = 'nameservers' satisfies keyof DomainTransferIn;
export const KEY_DOMAIN_TRANSFER_IN_PERIOD = 'period' satisfies keyof DomainTransferIn;
export const KEY_DOMAIN_TRANSFER_IN_RENEWAL_MODE = 'renewal_mode' satisfies keyof DomainTransferIn;

export const KEYS_DOMAIN_TRANSFER_IN = [
  KEY_DOMAIN_TRANSFER_IN_ATTRIBUTES,
  KEY_DOMAIN_TRANSFER_IN_AUTH_CODE,
  KEY_DOMAIN_TRANSFER_IN_CONTACTS,
  KEY_DOMAIN_TRANSFER_IN_CREATE_ZONE,
  KEY_DOMAIN_TRANSFER_IN_CUSTOM_FIELDS,
  KEY_DOMAIN_TRANSFER_IN_EXPECTED_PRICE,
  KEY_DOMAIN_TRANSFER_IN_NAME,
  KEY_DOMAIN_TRANSFER_IN_NAMESERVERS,
  KEY_DOMAIN_TRANSFER_IN_PERIOD,
  KEY_DOMAIN_TRANSFER_IN_RENEWAL_MODE,
] as const satisfies (keyof DomainTransferIn)[];

export const KEY_DOMAIN_TRANSFER_PAYLOAD_DATA_ATTRIBUTES = 'attributes' satisfies keyof DomainTransferPayloadData;
export const KEY_DOMAIN_TRANSFER_PAYLOAD_DATA_AUTH_CODE = 'auth_code' satisfies keyof DomainTransferPayloadData;
export const KEY_DOMAIN_TRANSFER_PAYLOAD_DATA_CONTACTS = 'contacts' satisfies keyof DomainTransferPayloadData;
export const KEY_DOMAIN_TRANSFER_PAYLOAD_DATA_CREATE_ZONE = 'create_zone' satisfies keyof DomainTransferPayloadData;
export const KEY_DOMAIN_TRANSFER_PAYLOAD_DATA_CUSTOM_FIELDS = 'custom_fields' satisfies keyof DomainTransferPayloadData;
export const KEY_DOMAIN_TRANSFER_PAYLOAD_DATA_EXPECTED_PRICE = 'expected_price' satisfies keyof DomainTransferPayloadData;
export const KEY_DOMAIN_TRANSFER_PAYLOAD_DATA_NAME = 'name' satisfies keyof DomainTransferPayloadData;
export const KEY_DOMAIN_TRANSFER_PAYLOAD_DATA_NAMESERVERS = 'nameservers' satisfies keyof DomainTransferPayloadData;
export const KEY_DOMAIN_TRANSFER_PAYLOAD_DATA_PERIOD = 'period' satisfies keyof DomainTransferPayloadData;
export const KEY_DOMAIN_TRANSFER_PAYLOAD_DATA_RENEWAL_MODE = 'renewal_mode' satisfies keyof DomainTransferPayloadData;

export const KEYS_DOMAIN_TRANSFER_PAYLOAD_DATA = [
  KEY_DOMAIN_TRANSFER_PAYLOAD_DATA_ATTRIBUTES,
  KEY_DOMAIN_TRANSFER_PAYLOAD_DATA_AUTH_CODE,
  KEY_DOMAIN_TRANSFER_PAYLOAD_DATA_CONTACTS,
  KEY_DOMAIN_TRANSFER_PAYLOAD_DATA_CREATE_ZONE,
  KEY_DOMAIN_TRANSFER_PAYLOAD_DATA_CUSTOM_FIELDS,
  KEY_DOMAIN_TRANSFER_PAYLOAD_DATA_EXPECTED_PRICE,
  KEY_DOMAIN_TRANSFER_PAYLOAD_DATA_NAME,
  KEY_DOMAIN_TRANSFER_PAYLOAD_DATA_NAMESERVERS,
  KEY_DOMAIN_TRANSFER_PAYLOAD_DATA_PERIOD,
  KEY_DOMAIN_TRANSFER_PAYLOAD_DATA_RENEWAL_MODE,
] as const satisfies (keyof DomainTransferPayloadData)[];

export const KEY_DOMAIN_TRANSFER_WORKER_PAYLOAD_DOMAIN = 'domain' satisfies keyof DomainTransferWorkerPayload;
export const KEY_DOMAIN_TRANSFER_WORKER_PAYLOAD_OPERATION = 'operation' satisfies keyof DomainTransferWorkerPayload;
export const KEY_DOMAIN_TRANSFER_WORKER_PAYLOAD_TYPE = 'type' satisfies keyof DomainTransferWorkerPayload;

export const KEYS_DOMAIN_TRANSFER_WORKER_PAYLOAD = [
  KEY_DOMAIN_TRANSFER_WORKER_PAYLOAD_DOMAIN,
  KEY_DOMAIN_TRANSFER_WORKER_PAYLOAD_OPERATION,
  KEY_DOMAIN_TRANSFER_WORKER_PAYLOAD_TYPE,
] as const satisfies (keyof DomainTransferWorkerPayload)[];

export const KEY_DOMAIN_TRANSIT_REQUEST_DISCONNECT = 'disconnect' satisfies keyof DomainTransitRequest;

export const KEYS_DOMAIN_TRANSIT_REQUEST = [
  KEY_DOMAIN_TRANSIT_REQUEST_DISCONNECT,
] as const satisfies (keyof DomainTransitRequest)[];

export const KEY_DOMAIN_TRANSIT_NAME = 'name' satisfies keyof DomainTransit;
export const KEY_DOMAIN_TRANSIT_SUCCESS = 'success' satisfies keyof DomainTransit;

export const KEYS_DOMAIN_TRANSIT = [
  KEY_DOMAIN_TRANSIT_NAME,
  KEY_DOMAIN_TRANSIT_SUCCESS,
] as const satisfies (keyof DomainTransit)[];

export const KEY_DOMAIN_UPDATE_ATTRIBUTES = 'attributes' satisfies keyof DomainUpdate;
export const KEY_DOMAIN_UPDATE_AUTH_CODE = 'auth_code' satisfies keyof DomainUpdate;
export const KEY_DOMAIN_UPDATE_CONTACTS = 'contacts' satisfies keyof DomainUpdate;
export const KEY_DOMAIN_UPDATE_CUSTOM_FIELDS = 'custom_fields' satisfies keyof DomainUpdate;
export const KEY_DOMAIN_UPDATE_NAMESERVERS = 'nameservers' satisfies keyof DomainUpdate;
export const KEY_DOMAIN_UPDATE_RENEWAL_MODE = 'renewal_mode' satisfies keyof DomainUpdate;
export const KEY_DOMAIN_UPDATE_STATUS_CHANGES = 'status_changes' satisfies keyof DomainUpdate;
export const KEY_DOMAIN_UPDATE_STATUSES = 'statuses' satisfies keyof DomainUpdate;

export const KEYS_DOMAIN_UPDATE = [
  KEY_DOMAIN_UPDATE_ATTRIBUTES,
  KEY_DOMAIN_UPDATE_AUTH_CODE,
  KEY_DOMAIN_UPDATE_CONTACTS,
  KEY_DOMAIN_UPDATE_CUSTOM_FIELDS,
  KEY_DOMAIN_UPDATE_NAMESERVERS,
  KEY_DOMAIN_UPDATE_RENEWAL_MODE,
  KEY_DOMAIN_UPDATE_STATUS_CHANGES,
  KEY_DOMAIN_UPDATE_STATUSES,
] as const satisfies (keyof DomainUpdate)[];

export const KEY_DOMAIN_UPDATE_BULK_COMMAND_COMMAND = 'command' satisfies keyof DomainUpdateBulkCommand;
export const KEY_DOMAIN_UPDATE_BULK_COMMAND_IDEMPOTENCY_KEY = 'idempotency_key' satisfies keyof DomainUpdateBulkCommand;
export const KEY_DOMAIN_UPDATE_BULK_COMMAND_PAYLOAD = 'payload' satisfies keyof DomainUpdateBulkCommand;
export const KEY_DOMAIN_UPDATE_BULK_COMMAND_VERSION = 'version' satisfies keyof DomainUpdateBulkCommand;

export const KEYS_DOMAIN_UPDATE_BULK_COMMAND = [
  KEY_DOMAIN_UPDATE_BULK_COMMAND_COMMAND,
  KEY_DOMAIN_UPDATE_BULK_COMMAND_IDEMPOTENCY_KEY,
  KEY_DOMAIN_UPDATE_BULK_COMMAND_PAYLOAD,
  KEY_DOMAIN_UPDATE_BULK_COMMAND_VERSION,
] as const satisfies (keyof DomainUpdateBulkCommand)[];

export const KEY_DOMAIN_UPDATE_BULK_INSTANCE_ATTRIBUTES = 'attributes' satisfies keyof DomainUpdateBulkInstance;
export const KEY_DOMAIN_UPDATE_BULK_INSTANCE_AUTH_CODE = 'auth_code' satisfies keyof DomainUpdateBulkInstance;
export const KEY_DOMAIN_UPDATE_BULK_INSTANCE_CONTACTS = 'contacts' satisfies keyof DomainUpdateBulkInstance;
export const KEY_DOMAIN_UPDATE_BULK_INSTANCE_CUSTOM_FIELDS = 'custom_fields' satisfies keyof DomainUpdateBulkInstance;
export const KEY_DOMAIN_UPDATE_BULK_INSTANCE_DOMAIN_ID = 'domain_id' satisfies keyof DomainUpdateBulkInstance;
export const KEY_DOMAIN_UPDATE_BULK_INSTANCE_NAME = 'name' satisfies keyof DomainUpdateBulkInstance;
export const KEY_DOMAIN_UPDATE_BULK_INSTANCE_NAMESERVERS = 'nameservers' satisfies keyof DomainUpdateBulkInstance;
export const KEY_DOMAIN_UPDATE_BULK_INSTANCE_RENEWAL_MODE = 'renewal_mode' satisfies keyof DomainUpdateBulkInstance;
export const KEY_DOMAIN_UPDATE_BULK_INSTANCE_STATUS_CHANGES = 'status_changes' satisfies keyof DomainUpdateBulkInstance;
export const KEY_DOMAIN_UPDATE_BULK_INSTANCE_STATUSES = 'statuses' satisfies keyof DomainUpdateBulkInstance;

export const KEYS_DOMAIN_UPDATE_BULK_INSTANCE = [
  KEY_DOMAIN_UPDATE_BULK_INSTANCE_ATTRIBUTES,
  KEY_DOMAIN_UPDATE_BULK_INSTANCE_AUTH_CODE,
  KEY_DOMAIN_UPDATE_BULK_INSTANCE_CONTACTS,
  KEY_DOMAIN_UPDATE_BULK_INSTANCE_CUSTOM_FIELDS,
  KEY_DOMAIN_UPDATE_BULK_INSTANCE_DOMAIN_ID,
  KEY_DOMAIN_UPDATE_BULK_INSTANCE_NAME,
  KEY_DOMAIN_UPDATE_BULK_INSTANCE_NAMESERVERS,
  KEY_DOMAIN_UPDATE_BULK_INSTANCE_RENEWAL_MODE,
  KEY_DOMAIN_UPDATE_BULK_INSTANCE_STATUS_CHANGES,
  KEY_DOMAIN_UPDATE_BULK_INSTANCE_STATUSES,
] as const satisfies (keyof DomainUpdateBulkInstance)[];

export const KEY_DOMAIN_UPDATE_BULK_PAYLOAD_INSTANCES = 'instances' satisfies keyof DomainUpdateBulkPayload;
export const KEY_DOMAIN_UPDATE_BULK_PAYLOAD_TEMPLATE = 'template' satisfies keyof DomainUpdateBulkPayload;

export const KEYS_DOMAIN_UPDATE_BULK_PAYLOAD = [
  KEY_DOMAIN_UPDATE_BULK_PAYLOAD_INSTANCES,
  KEY_DOMAIN_UPDATE_BULK_PAYLOAD_TEMPLATE,
] as const satisfies (keyof DomainUpdateBulkPayload)[];

export const KEY_DOMAIN_UPDATE_BULK_TEMPLATE_ATTRIBUTES = 'attributes' satisfies keyof DomainUpdateBulkTemplate;
export const KEY_DOMAIN_UPDATE_BULK_TEMPLATE_CONTACTS = 'contacts' satisfies keyof DomainUpdateBulkTemplate;
export const KEY_DOMAIN_UPDATE_BULK_TEMPLATE_CUSTOM_FIELDS = 'custom_fields' satisfies keyof DomainUpdateBulkTemplate;
export const KEY_DOMAIN_UPDATE_BULK_TEMPLATE_NAMESERVERS = 'nameservers' satisfies keyof DomainUpdateBulkTemplate;
export const KEY_DOMAIN_UPDATE_BULK_TEMPLATE_RENEWAL_MODE = 'renewal_mode' satisfies keyof DomainUpdateBulkTemplate;
export const KEY_DOMAIN_UPDATE_BULK_TEMPLATE_STATUS_CHANGES = 'status_changes' satisfies keyof DomainUpdateBulkTemplate;
export const KEY_DOMAIN_UPDATE_BULK_TEMPLATE_STATUSES = 'statuses' satisfies keyof DomainUpdateBulkTemplate;

export const KEYS_DOMAIN_UPDATE_BULK_TEMPLATE = [
  KEY_DOMAIN_UPDATE_BULK_TEMPLATE_ATTRIBUTES,
  KEY_DOMAIN_UPDATE_BULK_TEMPLATE_CONTACTS,
  KEY_DOMAIN_UPDATE_BULK_TEMPLATE_CUSTOM_FIELDS,
  KEY_DOMAIN_UPDATE_BULK_TEMPLATE_NAMESERVERS,
  KEY_DOMAIN_UPDATE_BULK_TEMPLATE_RENEWAL_MODE,
  KEY_DOMAIN_UPDATE_BULK_TEMPLATE_STATUS_CHANGES,
  KEY_DOMAIN_UPDATE_BULK_TEMPLATE_STATUSES,
] as const satisfies (keyof DomainUpdateBulkTemplate)[];

export const KEY_DOMAIN_UPDATE_COMMAND_COMMAND = 'command' satisfies keyof DomainUpdateCommand;
export const KEY_DOMAIN_UPDATE_COMMAND_IDEMPOTENCY_KEY = 'idempotency_key' satisfies keyof DomainUpdateCommand;
export const KEY_DOMAIN_UPDATE_COMMAND_PAYLOAD = 'payload' satisfies keyof DomainUpdateCommand;
export const KEY_DOMAIN_UPDATE_COMMAND_VERSION = 'version' satisfies keyof DomainUpdateCommand;

export const KEYS_DOMAIN_UPDATE_COMMAND = [
  KEY_DOMAIN_UPDATE_COMMAND_COMMAND,
  KEY_DOMAIN_UPDATE_COMMAND_IDEMPOTENCY_KEY,
  KEY_DOMAIN_UPDATE_COMMAND_PAYLOAD,
  KEY_DOMAIN_UPDATE_COMMAND_VERSION,
] as const satisfies (keyof DomainUpdateCommand)[];

export const KEY_DOMAIN_UPDATE_PAYLOAD_DATA_ATTRIBUTES = 'attributes' satisfies keyof DomainUpdatePayloadData;
export const KEY_DOMAIN_UPDATE_PAYLOAD_DATA_AUTH_CODE = 'auth_code' satisfies keyof DomainUpdatePayloadData;
export const KEY_DOMAIN_UPDATE_PAYLOAD_DATA_CONTACTS = 'contacts' satisfies keyof DomainUpdatePayloadData;
export const KEY_DOMAIN_UPDATE_PAYLOAD_DATA_CUSTOM_FIELDS = 'custom_fields' satisfies keyof DomainUpdatePayloadData;
export const KEY_DOMAIN_UPDATE_PAYLOAD_DATA_DOMAIN_ID = 'domain_id' satisfies keyof DomainUpdatePayloadData;
export const KEY_DOMAIN_UPDATE_PAYLOAD_DATA_NAMESERVERS = 'nameservers' satisfies keyof DomainUpdatePayloadData;
export const KEY_DOMAIN_UPDATE_PAYLOAD_DATA_RENEWAL_MODE = 'renewal_mode' satisfies keyof DomainUpdatePayloadData;
export const KEY_DOMAIN_UPDATE_PAYLOAD_DATA_STATUS_CHANGES = 'status_changes' satisfies keyof DomainUpdatePayloadData;
export const KEY_DOMAIN_UPDATE_PAYLOAD_DATA_STATUSES = 'statuses' satisfies keyof DomainUpdatePayloadData;

export const KEYS_DOMAIN_UPDATE_PAYLOAD_DATA = [
  KEY_DOMAIN_UPDATE_PAYLOAD_DATA_ATTRIBUTES,
  KEY_DOMAIN_UPDATE_PAYLOAD_DATA_AUTH_CODE,
  KEY_DOMAIN_UPDATE_PAYLOAD_DATA_CONTACTS,
  KEY_DOMAIN_UPDATE_PAYLOAD_DATA_CUSTOM_FIELDS,
  KEY_DOMAIN_UPDATE_PAYLOAD_DATA_DOMAIN_ID,
  KEY_DOMAIN_UPDATE_PAYLOAD_DATA_NAMESERVERS,
  KEY_DOMAIN_UPDATE_PAYLOAD_DATA_RENEWAL_MODE,
  KEY_DOMAIN_UPDATE_PAYLOAD_DATA_STATUS_CHANGES,
  KEY_DOMAIN_UPDATE_PAYLOAD_DATA_STATUSES,
] as const satisfies (keyof DomainUpdatePayloadData)[];

export const KEY_DOMAIN_UPDATE_WORKER_PAYLOAD_DOMAIN = 'domain' satisfies keyof DomainUpdateWorkerPayload;
export const KEY_DOMAIN_UPDATE_WORKER_PAYLOAD_OPERATION = 'operation' satisfies keyof DomainUpdateWorkerPayload;
export const KEY_DOMAIN_UPDATE_WORKER_PAYLOAD_TYPE = 'type' satisfies keyof DomainUpdateWorkerPayload;

export const KEYS_DOMAIN_UPDATE_WORKER_PAYLOAD = [
  KEY_DOMAIN_UPDATE_WORKER_PAYLOAD_DOMAIN,
  KEY_DOMAIN_UPDATE_WORKER_PAYLOAD_OPERATION,
  KEY_DOMAIN_UPDATE_WORKER_PAYLOAD_TYPE,
] as const satisfies (keyof DomainUpdateWorkerPayload)[];

export const KEY_DOMAIN_VALIDATION_ISSUE_CHARACTER = 'character' satisfies keyof DomainValidationIssue;
export const KEY_DOMAIN_VALIDATION_ISSUE_CODE = 'code' satisfies keyof DomainValidationIssue;
export const KEY_DOMAIN_VALIDATION_ISSUE_CODEPOINT = 'codepoint' satisfies keyof DomainValidationIssue;
export const KEY_DOMAIN_VALIDATION_ISSUE_DETAIL = 'detail' satisfies keyof DomainValidationIssue;
export const KEY_DOMAIN_VALIDATION_ISSUE_LABEL = 'label' satisfies keyof DomainValidationIssue;
export const KEY_DOMAIN_VALIDATION_ISSUE_LIMIT = 'limit' satisfies keyof DomainValidationIssue;
export const KEY_DOMAIN_VALIDATION_ISSUE_POSITION = 'position' satisfies keyof DomainValidationIssue;

export const KEYS_DOMAIN_VALIDATION_ISSUE = [
  KEY_DOMAIN_VALIDATION_ISSUE_CHARACTER,
  KEY_DOMAIN_VALIDATION_ISSUE_CODE,
  KEY_DOMAIN_VALIDATION_ISSUE_CODEPOINT,
  KEY_DOMAIN_VALIDATION_ISSUE_DETAIL,
  KEY_DOMAIN_VALIDATION_ISSUE_LABEL,
  KEY_DOMAIN_VALIDATION_ISSUE_LIMIT,
  KEY_DOMAIN_VALIDATION_ISSUE_POSITION,
] as const satisfies (keyof DomainValidationIssue)[];

export const KEY_DOMAIN_VERIFICATION_DETAILS_DETAIL_TYPE = 'detail_type' satisfies keyof DomainVerificationDetails;
export const KEY_DOMAIN_VERIFICATION_DETAILS_DOMAIN_ID = 'domain_id' satisfies keyof DomainVerificationDetails;
export const KEY_DOMAIN_VERIFICATION_DETAILS_REGISTRANTS = 'registrants' satisfies keyof DomainVerificationDetails;
export const KEY_DOMAIN_VERIFICATION_DETAILS_SOURCE = 'source' satisfies keyof DomainVerificationDetails;
export const KEY_DOMAIN_VERIFICATION_DETAILS_VERIFICATION_CLAIMS = 'verification_claims' satisfies keyof DomainVerificationDetails;
export const KEY_DOMAIN_VERIFICATION_DETAILS_VERIFICATION_DEADLINES = 'verification_deadlines' satisfies keyof DomainVerificationDetails;
export const KEY_DOMAIN_VERIFICATION_DETAILS_VERIFICATION_ID = 'verification_id' satisfies keyof DomainVerificationDetails;

export const KEYS_DOMAIN_VERIFICATION_DETAILS = [
  KEY_DOMAIN_VERIFICATION_DETAILS_DETAIL_TYPE,
  KEY_DOMAIN_VERIFICATION_DETAILS_DOMAIN_ID,
  KEY_DOMAIN_VERIFICATION_DETAILS_REGISTRANTS,
  KEY_DOMAIN_VERIFICATION_DETAILS_SOURCE,
  KEY_DOMAIN_VERIFICATION_DETAILS_VERIFICATION_CLAIMS,
  KEY_DOMAIN_VERIFICATION_DETAILS_VERIFICATION_DEADLINES,
  KEY_DOMAIN_VERIFICATION_DETAILS_VERIFICATION_ID,
] as const satisfies (keyof DomainVerificationDetails)[];

export const KEY_DOMAIN_VERIFICATION_CLAIMS = 'claims' satisfies keyof DomainVerification;
export const KEY_DOMAIN_VERIFICATION_CLOSE_REASON = 'close_reason' satisfies keyof DomainVerification;
export const KEY_DOMAIN_VERIFICATION_CLOSED_ON = 'closed_on' satisfies keyof DomainVerification;
export const KEY_DOMAIN_VERIFICATION_CONTACT_ID = 'contact_id' satisfies keyof DomainVerification;
export const KEY_DOMAIN_VERIFICATION_DEADLINES = 'deadlines' satisfies keyof DomainVerification;
export const KEY_DOMAIN_VERIFICATION_LAST_REMINDER_SENT_ON = 'last_reminder_sent_on' satisfies keyof DomainVerification;
export const KEY_DOMAIN_VERIFICATION_OPENED_ON = 'opened_on' satisfies keyof DomainVerification;
export const KEY_DOMAIN_VERIFICATION_REMINDERS_SENT = 'reminders_sent' satisfies keyof DomainVerification;
export const KEY_DOMAIN_VERIFICATION_RESOLUTION = 'resolution' satisfies keyof DomainVerification;
export const KEY_DOMAIN_VERIFICATION_SOURCE = 'source' satisfies keyof DomainVerification;
export const KEY_DOMAIN_VERIFICATION_STATUS = 'status' satisfies keyof DomainVerification;
export const KEY_DOMAIN_VERIFICATION_TRIGGER = 'trigger' satisfies keyof DomainVerification;
export const KEY_DOMAIN_VERIFICATION_VERIFICATION_ID = 'verification_id' satisfies keyof DomainVerification;
export const KEY_DOMAIN_VERIFICATION_VERIFICATION_URL = 'verification_url' satisfies keyof DomainVerification;

export const KEYS_DOMAIN_VERIFICATION = [
  KEY_DOMAIN_VERIFICATION_CLAIMS,
  KEY_DOMAIN_VERIFICATION_CLOSE_REASON,
  KEY_DOMAIN_VERIFICATION_CLOSED_ON,
  KEY_DOMAIN_VERIFICATION_CONTACT_ID,
  KEY_DOMAIN_VERIFICATION_DEADLINES,
  KEY_DOMAIN_VERIFICATION_LAST_REMINDER_SENT_ON,
  KEY_DOMAIN_VERIFICATION_OPENED_ON,
  KEY_DOMAIN_VERIFICATION_REMINDERS_SENT,
  KEY_DOMAIN_VERIFICATION_RESOLUTION,
  KEY_DOMAIN_VERIFICATION_SOURCE,
  KEY_DOMAIN_VERIFICATION_STATUS,
  KEY_DOMAIN_VERIFICATION_TRIGGER,
  KEY_DOMAIN_VERIFICATION_VERIFICATION_ID,
  KEY_DOMAIN_VERIFICATION_VERIFICATION_URL,
] as const satisfies (keyof DomainVerification)[];

export const KEY_DOMAIN_WITHDRAW_REQUEST_ZONE_DELETE = 'zone_delete' satisfies keyof DomainWithdrawRequest;

export const KEYS_DOMAIN_WITHDRAW_REQUEST = [
  KEY_DOMAIN_WITHDRAW_REQUEST_ZONE_DELETE,
] as const satisfies (keyof DomainWithdrawRequest)[];

export const KEY_DOMAIN_WITHDRAW_DETAIL = 'detail' satisfies keyof DomainWithdraw;
export const KEY_DOMAIN_WITHDRAW_NAME = 'name' satisfies keyof DomainWithdraw;
export const KEY_DOMAIN_WITHDRAW_SUCCESS = 'success' satisfies keyof DomainWithdraw;

export const KEYS_DOMAIN_WITHDRAW = [
  KEY_DOMAIN_WITHDRAW_DETAIL,
  KEY_DOMAIN_WITHDRAW_NAME,
  KEY_DOMAIN_WITHDRAW_SUCCESS,
] as const satisfies (keyof DomainWithdraw)[];

export const KEY_DOMAINS_CONTEXT_CONTEXT_ID = 'context_id' satisfies keyof DomainsContext;
export const KEY_DOMAINS_CONTEXT_CONVERSATION_ID = 'conversation_id' satisfies keyof DomainsContext;
export const KEY_DOMAINS_CONTEXT_CREATED_AT = 'created_at' satisfies keyof DomainsContext;
export const KEY_DOMAINS_CONTEXT_KIND = 'kind' satisfies keyof DomainsContext;
export const KEY_DOMAINS_CONTEXT_ORGANIZATION_ID = 'organization_id' satisfies keyof DomainsContext;
export const KEY_DOMAINS_CONTEXT_PAYLOAD = 'payload' satisfies keyof DomainsContext;
export const KEY_DOMAINS_CONTEXT_USER_ID = 'user_id' satisfies keyof DomainsContext;

export const KEYS_DOMAINS_CONTEXT = [
  KEY_DOMAINS_CONTEXT_CONTEXT_ID,
  KEY_DOMAINS_CONTEXT_CONVERSATION_ID,
  KEY_DOMAINS_CONTEXT_CREATED_AT,
  KEY_DOMAINS_CONTEXT_KIND,
  KEY_DOMAINS_CONTEXT_ORGANIZATION_ID,
  KEY_DOMAINS_CONTEXT_PAYLOAD,
  KEY_DOMAINS_CONTEXT_USER_ID,
] as const satisfies (keyof DomainsContext)[];

export const KEY_DOMAINS_CONTEXT_CREATE_KIND = 'kind' satisfies keyof DomainsContextCreate;
export const KEY_DOMAINS_CONTEXT_CREATE_PAYLOAD = 'payload' satisfies keyof DomainsContextCreate;

export const KEYS_DOMAINS_CONTEXT_CREATE = [
  KEY_DOMAINS_CONTEXT_CREATE_KIND,
  KEY_DOMAINS_CONTEXT_CREATE_PAYLOAD,
] as const satisfies (keyof DomainsContextCreate)[];

export const KEY_DOMAINS_EXPIRING_SOON_NEXT_30_DAYS = 'next_30_days' satisfies keyof DomainsExpiringSoon;
export const KEY_DOMAINS_EXPIRING_SOON_NEXT_60_DAYS = 'next_60_days' satisfies keyof DomainsExpiringSoon;
export const KEY_DOMAINS_EXPIRING_SOON_NEXT_90_DAYS = 'next_90_days' satisfies keyof DomainsExpiringSoon;

export const KEYS_DOMAINS_EXPIRING_SOON = [
  KEY_DOMAINS_EXPIRING_SOON_NEXT_30_DAYS,
  KEY_DOMAINS_EXPIRING_SOON_NEXT_60_DAYS,
  KEY_DOMAINS_EXPIRING_SOON_NEXT_90_DAYS,
] as const satisfies (keyof DomainsExpiringSoon)[];

export const KEY_DUPLICATE_COMMAND_EXISTING_BATCH_ID = 'existing_batch_id' satisfies keyof DuplicateCommand;
export const KEY_DUPLICATE_COMMAND_EXISTING_JOB_ID = 'existing_job_id' satisfies keyof DuplicateCommand;
export const KEY_DUPLICATE_COMMAND_INDEX = 'index' satisfies keyof DuplicateCommand;
export const KEY_DUPLICATE_COMMAND_INSTANCE_INDEX = 'instance_index' satisfies keyof DuplicateCommand;
export const KEY_DUPLICATE_COMMAND_RESOURCE_KEY = 'resource_key' satisfies keyof DuplicateCommand;

export const KEYS_DUPLICATE_COMMAND = [
  KEY_DUPLICATE_COMMAND_EXISTING_BATCH_ID,
  KEY_DUPLICATE_COMMAND_EXISTING_JOB_ID,
  KEY_DUPLICATE_COMMAND_INDEX,
  KEY_DUPLICATE_COMMAND_INSTANCE_INDEX,
  KEY_DUPLICATE_COMMAND_RESOURCE_KEY,
] as const satisfies (keyof DuplicateCommand)[];

export const KEY_EMAIL_FORWARD_ALIAS_ALIAS = 'alias' satisfies keyof EmailForwardAlias;
export const KEY_EMAIL_FORWARD_ALIAS_EMAIL_FORWARD_ALIAS_ID = 'email_forward_alias_id' satisfies keyof EmailForwardAlias;
export const KEY_EMAIL_FORWARD_ALIAS_FORWARD_TO = 'forward_to' satisfies keyof EmailForwardAlias;

export const KEYS_EMAIL_FORWARD_ALIAS = [
  KEY_EMAIL_FORWARD_ALIAS_ALIAS,
  KEY_EMAIL_FORWARD_ALIAS_EMAIL_FORWARD_ALIAS_ID,
  KEY_EMAIL_FORWARD_ALIAS_FORWARD_TO,
] as const satisfies (keyof EmailForwardAlias)[];

export const KEY_EMAIL_FORWARD_ALIAS_CREATE_ALIAS = 'alias' satisfies keyof EmailForwardAliasCreate;
export const KEY_EMAIL_FORWARD_ALIAS_CREATE_FORWARD_TO = 'forward_to' satisfies keyof EmailForwardAliasCreate;

export const KEYS_EMAIL_FORWARD_ALIAS_CREATE = [
  KEY_EMAIL_FORWARD_ALIAS_CREATE_ALIAS,
  KEY_EMAIL_FORWARD_ALIAS_CREATE_FORWARD_TO,
] as const satisfies (keyof EmailForwardAliasCreate)[];

export const KEY_EMAIL_FORWARD_ALIAS_METRICS_ALIAS = 'alias' satisfies keyof EmailForwardAliasMetrics;
export const KEY_EMAIL_FORWARD_ALIAS_METRICS_BY_STATUS = 'by_status' satisfies keyof EmailForwardAliasMetrics;
export const KEY_EMAIL_FORWARD_ALIAS_METRICS_TOTAL_LOGS = 'total_logs' satisfies keyof EmailForwardAliasMetrics;

export const KEYS_EMAIL_FORWARD_ALIAS_METRICS = [
  KEY_EMAIL_FORWARD_ALIAS_METRICS_ALIAS,
  KEY_EMAIL_FORWARD_ALIAS_METRICS_BY_STATUS,
  KEY_EMAIL_FORWARD_ALIAS_METRICS_TOTAL_LOGS,
] as const satisfies (keyof EmailForwardAliasMetrics)[];

export const KEY_EMAIL_FORWARD_ALIAS_UPDATE_FORWARD_TO = 'forward_to' satisfies keyof EmailForwardAliasUpdate;

export const KEYS_EMAIL_FORWARD_ALIAS_UPDATE = [
  KEY_EMAIL_FORWARD_ALIAS_UPDATE_FORWARD_TO,
] as const satisfies (keyof EmailForwardAliasUpdate)[];

export const KEY_EMAIL_FORWARD_CREATE_ALIASES = 'aliases' satisfies keyof EmailForwardCreate;
export const KEY_EMAIL_FORWARD_CREATE_ENABLED = 'enabled' satisfies keyof EmailForwardCreate;
export const KEY_EMAIL_FORWARD_CREATE_HOSTNAME = 'hostname' satisfies keyof EmailForwardCreate;

export const KEYS_EMAIL_FORWARD_CREATE = [
  KEY_EMAIL_FORWARD_CREATE_ALIASES,
  KEY_EMAIL_FORWARD_CREATE_ENABLED,
  KEY_EMAIL_FORWARD_CREATE_HOSTNAME,
] as const satisfies (keyof EmailForwardCreate)[];

export const KEY_EMAIL_FORWARD_CREATE_BULK_COMMAND_COMMAND = 'command' satisfies keyof EmailForwardCreateBulkCommand;
export const KEY_EMAIL_FORWARD_CREATE_BULK_COMMAND_IDEMPOTENCY_KEY = 'idempotency_key' satisfies keyof EmailForwardCreateBulkCommand;
export const KEY_EMAIL_FORWARD_CREATE_BULK_COMMAND_PAYLOAD = 'payload' satisfies keyof EmailForwardCreateBulkCommand;
export const KEY_EMAIL_FORWARD_CREATE_BULK_COMMAND_VERSION = 'version' satisfies keyof EmailForwardCreateBulkCommand;

export const KEYS_EMAIL_FORWARD_CREATE_BULK_COMMAND = [
  KEY_EMAIL_FORWARD_CREATE_BULK_COMMAND_COMMAND,
  KEY_EMAIL_FORWARD_CREATE_BULK_COMMAND_IDEMPOTENCY_KEY,
  KEY_EMAIL_FORWARD_CREATE_BULK_COMMAND_PAYLOAD,
  KEY_EMAIL_FORWARD_CREATE_BULK_COMMAND_VERSION,
] as const satisfies (keyof EmailForwardCreateBulkCommand)[];

export const KEY_EMAIL_FORWARD_CREATE_BULK_INSTANCE_ALIASES = 'aliases' satisfies keyof EmailForwardCreateBulkInstance;
export const KEY_EMAIL_FORWARD_CREATE_BULK_INSTANCE_ENABLED = 'enabled' satisfies keyof EmailForwardCreateBulkInstance;
export const KEY_EMAIL_FORWARD_CREATE_BULK_INSTANCE_HOSTNAME = 'hostname' satisfies keyof EmailForwardCreateBulkInstance;

export const KEYS_EMAIL_FORWARD_CREATE_BULK_INSTANCE = [
  KEY_EMAIL_FORWARD_CREATE_BULK_INSTANCE_ALIASES,
  KEY_EMAIL_FORWARD_CREATE_BULK_INSTANCE_ENABLED,
  KEY_EMAIL_FORWARD_CREATE_BULK_INSTANCE_HOSTNAME,
] as const satisfies (keyof EmailForwardCreateBulkInstance)[];

export const KEY_EMAIL_FORWARD_CREATE_BULK_PAYLOAD_INSTANCES = 'instances' satisfies keyof EmailForwardCreateBulkPayload;
export const KEY_EMAIL_FORWARD_CREATE_BULK_PAYLOAD_TEMPLATE = 'template' satisfies keyof EmailForwardCreateBulkPayload;

export const KEYS_EMAIL_FORWARD_CREATE_BULK_PAYLOAD = [
  KEY_EMAIL_FORWARD_CREATE_BULK_PAYLOAD_INSTANCES,
  KEY_EMAIL_FORWARD_CREATE_BULK_PAYLOAD_TEMPLATE,
] as const satisfies (keyof EmailForwardCreateBulkPayload)[];

export const KEY_EMAIL_FORWARD_CREATE_BULK_TEMPLATE_ALIASES = 'aliases' satisfies keyof EmailForwardCreateBulkTemplate;
export const KEY_EMAIL_FORWARD_CREATE_BULK_TEMPLATE_AUTO_CREATE_ZONE = 'auto_create_zone' satisfies keyof EmailForwardCreateBulkTemplate;
export const KEY_EMAIL_FORWARD_CREATE_BULK_TEMPLATE_ENABLED = 'enabled' satisfies keyof EmailForwardCreateBulkTemplate;

export const KEYS_EMAIL_FORWARD_CREATE_BULK_TEMPLATE = [
  KEY_EMAIL_FORWARD_CREATE_BULK_TEMPLATE_ALIASES,
  KEY_EMAIL_FORWARD_CREATE_BULK_TEMPLATE_AUTO_CREATE_ZONE,
  KEY_EMAIL_FORWARD_CREATE_BULK_TEMPLATE_ENABLED,
] as const satisfies (keyof EmailForwardCreateBulkTemplate)[];

export const KEY_EMAIL_FORWARD_DELETE_BULK_COMMAND_COMMAND = 'command' satisfies keyof EmailForwardDeleteBulkCommand;
export const KEY_EMAIL_FORWARD_DELETE_BULK_COMMAND_IDEMPOTENCY_KEY = 'idempotency_key' satisfies keyof EmailForwardDeleteBulkCommand;
export const KEY_EMAIL_FORWARD_DELETE_BULK_COMMAND_PAYLOAD = 'payload' satisfies keyof EmailForwardDeleteBulkCommand;
export const KEY_EMAIL_FORWARD_DELETE_BULK_COMMAND_VERSION = 'version' satisfies keyof EmailForwardDeleteBulkCommand;

export const KEYS_EMAIL_FORWARD_DELETE_BULK_COMMAND = [
  KEY_EMAIL_FORWARD_DELETE_BULK_COMMAND_COMMAND,
  KEY_EMAIL_FORWARD_DELETE_BULK_COMMAND_IDEMPOTENCY_KEY,
  KEY_EMAIL_FORWARD_DELETE_BULK_COMMAND_PAYLOAD,
  KEY_EMAIL_FORWARD_DELETE_BULK_COMMAND_VERSION,
] as const satisfies (keyof EmailForwardDeleteBulkCommand)[];

export const KEY_EMAIL_FORWARD_DELETE_BULK_INSTANCE_EMAIL_FORWARD_ID = 'email_forward_id' satisfies keyof EmailForwardDeleteBulkInstance;
export const KEY_EMAIL_FORWARD_DELETE_BULK_INSTANCE_HOSTNAME = 'hostname' satisfies keyof EmailForwardDeleteBulkInstance;

export const KEYS_EMAIL_FORWARD_DELETE_BULK_INSTANCE = [
  KEY_EMAIL_FORWARD_DELETE_BULK_INSTANCE_EMAIL_FORWARD_ID,
  KEY_EMAIL_FORWARD_DELETE_BULK_INSTANCE_HOSTNAME,
] as const satisfies (keyof EmailForwardDeleteBulkInstance)[];

export const KEY_EMAIL_FORWARD_DELETE_BULK_PAYLOAD_INSTANCES = 'instances' satisfies keyof EmailForwardDeleteBulkPayload;

export const KEYS_EMAIL_FORWARD_DELETE_BULK_PAYLOAD = [
  KEY_EMAIL_FORWARD_DELETE_BULK_PAYLOAD_INSTANCES,
] as const satisfies (keyof EmailForwardDeleteBulkPayload)[];

export const KEY_EMAIL_FORWARD_DISABLE_BULK_COMMAND_COMMAND = 'command' satisfies keyof EmailForwardDisableBulkCommand;
export const KEY_EMAIL_FORWARD_DISABLE_BULK_COMMAND_IDEMPOTENCY_KEY = 'idempotency_key' satisfies keyof EmailForwardDisableBulkCommand;
export const KEY_EMAIL_FORWARD_DISABLE_BULK_COMMAND_PAYLOAD = 'payload' satisfies keyof EmailForwardDisableBulkCommand;
export const KEY_EMAIL_FORWARD_DISABLE_BULK_COMMAND_VERSION = 'version' satisfies keyof EmailForwardDisableBulkCommand;

export const KEYS_EMAIL_FORWARD_DISABLE_BULK_COMMAND = [
  KEY_EMAIL_FORWARD_DISABLE_BULK_COMMAND_COMMAND,
  KEY_EMAIL_FORWARD_DISABLE_BULK_COMMAND_IDEMPOTENCY_KEY,
  KEY_EMAIL_FORWARD_DISABLE_BULK_COMMAND_PAYLOAD,
  KEY_EMAIL_FORWARD_DISABLE_BULK_COMMAND_VERSION,
] as const satisfies (keyof EmailForwardDisableBulkCommand)[];

export const KEY_EMAIL_FORWARD_DISABLE_BULK_INSTANCE_EMAIL_FORWARD_ID = 'email_forward_id' satisfies keyof EmailForwardDisableBulkInstance;
export const KEY_EMAIL_FORWARD_DISABLE_BULK_INSTANCE_HOSTNAME = 'hostname' satisfies keyof EmailForwardDisableBulkInstance;

export const KEYS_EMAIL_FORWARD_DISABLE_BULK_INSTANCE = [
  KEY_EMAIL_FORWARD_DISABLE_BULK_INSTANCE_EMAIL_FORWARD_ID,
  KEY_EMAIL_FORWARD_DISABLE_BULK_INSTANCE_HOSTNAME,
] as const satisfies (keyof EmailForwardDisableBulkInstance)[];

export const KEY_EMAIL_FORWARD_DISABLE_BULK_PAYLOAD_INSTANCES = 'instances' satisfies keyof EmailForwardDisableBulkPayload;

export const KEYS_EMAIL_FORWARD_DISABLE_BULK_PAYLOAD = [
  KEY_EMAIL_FORWARD_DISABLE_BULK_PAYLOAD_INSTANCES,
] as const satisfies (keyof EmailForwardDisableBulkPayload)[];

export const KEY_EMAIL_FORWARD_ENABLE_BULK_COMMAND_COMMAND = 'command' satisfies keyof EmailForwardEnableBulkCommand;
export const KEY_EMAIL_FORWARD_ENABLE_BULK_COMMAND_IDEMPOTENCY_KEY = 'idempotency_key' satisfies keyof EmailForwardEnableBulkCommand;
export const KEY_EMAIL_FORWARD_ENABLE_BULK_COMMAND_PAYLOAD = 'payload' satisfies keyof EmailForwardEnableBulkCommand;
export const KEY_EMAIL_FORWARD_ENABLE_BULK_COMMAND_VERSION = 'version' satisfies keyof EmailForwardEnableBulkCommand;

export const KEYS_EMAIL_FORWARD_ENABLE_BULK_COMMAND = [
  KEY_EMAIL_FORWARD_ENABLE_BULK_COMMAND_COMMAND,
  KEY_EMAIL_FORWARD_ENABLE_BULK_COMMAND_IDEMPOTENCY_KEY,
  KEY_EMAIL_FORWARD_ENABLE_BULK_COMMAND_PAYLOAD,
  KEY_EMAIL_FORWARD_ENABLE_BULK_COMMAND_VERSION,
] as const satisfies (keyof EmailForwardEnableBulkCommand)[];

export const KEY_EMAIL_FORWARD_ENABLE_BULK_INSTANCE_EMAIL_FORWARD_ID = 'email_forward_id' satisfies keyof EmailForwardEnableBulkInstance;
export const KEY_EMAIL_FORWARD_ENABLE_BULK_INSTANCE_HOSTNAME = 'hostname' satisfies keyof EmailForwardEnableBulkInstance;

export const KEYS_EMAIL_FORWARD_ENABLE_BULK_INSTANCE = [
  KEY_EMAIL_FORWARD_ENABLE_BULK_INSTANCE_EMAIL_FORWARD_ID,
  KEY_EMAIL_FORWARD_ENABLE_BULK_INSTANCE_HOSTNAME,
] as const satisfies (keyof EmailForwardEnableBulkInstance)[];

export const KEY_EMAIL_FORWARD_ENABLE_BULK_PAYLOAD_INSTANCES = 'instances' satisfies keyof EmailForwardEnableBulkPayload;

export const KEYS_EMAIL_FORWARD_ENABLE_BULK_PAYLOAD = [
  KEY_EMAIL_FORWARD_ENABLE_BULK_PAYLOAD_INSTANCES,
] as const satisfies (keyof EmailForwardEnableBulkPayload)[];

export const KEY_EMAIL_FORWARD_LOG_CREATED_ON = 'created_on' satisfies keyof EmailForwardLog;
export const KEY_EMAIL_FORWARD_LOG_DOMAIN = 'domain' satisfies keyof EmailForwardLog;
export const KEY_EMAIL_FORWARD_LOG_EVENTS = 'events' satisfies keyof EmailForwardLog;
export const KEY_EMAIL_FORWARD_LOG_FINAL_STATUS = 'final_status' satisfies keyof EmailForwardLog;
export const KEY_EMAIL_FORWARD_LOG_FORWARD_EMAIL = 'forward_email' satisfies keyof EmailForwardLog;
export const KEY_EMAIL_FORWARD_LOG_FORWARD_NAME = 'forward_name' satisfies keyof EmailForwardLog;
export const KEY_EMAIL_FORWARD_LOG_HOSTNAME = 'hostname' satisfies keyof EmailForwardLog;
export const KEY_EMAIL_FORWARD_LOG_LOG_ID = 'log_id' satisfies keyof EmailForwardLog;
export const KEY_EMAIL_FORWARD_LOG_MESSAGE_ID = 'message_id' satisfies keyof EmailForwardLog;
export const KEY_EMAIL_FORWARD_LOG_RECIPIENT_EMAIL = 'recipient_email' satisfies keyof EmailForwardLog;
export const KEY_EMAIL_FORWARD_LOG_RECIPIENT_NAME = 'recipient_name' satisfies keyof EmailForwardLog;
export const KEY_EMAIL_FORWARD_LOG_SENDER_EMAIL = 'sender_email' satisfies keyof EmailForwardLog;
export const KEY_EMAIL_FORWARD_LOG_SENDER_NAME = 'sender_name' satisfies keyof EmailForwardLog;
export const KEY_EMAIL_FORWARD_LOG_SUBJECT = 'subject' satisfies keyof EmailForwardLog;
export const KEY_EMAIL_FORWARD_LOG_SYNCED_ON = 'synced_on' satisfies keyof EmailForwardLog;
export const KEY_EMAIL_FORWARD_LOG_TRANSPORT = 'transport' satisfies keyof EmailForwardLog;

export const KEYS_EMAIL_FORWARD_LOG = [
  KEY_EMAIL_FORWARD_LOG_CREATED_ON,
  KEY_EMAIL_FORWARD_LOG_DOMAIN,
  KEY_EMAIL_FORWARD_LOG_EVENTS,
  KEY_EMAIL_FORWARD_LOG_FINAL_STATUS,
  KEY_EMAIL_FORWARD_LOG_FORWARD_EMAIL,
  KEY_EMAIL_FORWARD_LOG_FORWARD_NAME,
  KEY_EMAIL_FORWARD_LOG_HOSTNAME,
  KEY_EMAIL_FORWARD_LOG_LOG_ID,
  KEY_EMAIL_FORWARD_LOG_MESSAGE_ID,
  KEY_EMAIL_FORWARD_LOG_RECIPIENT_EMAIL,
  KEY_EMAIL_FORWARD_LOG_RECIPIENT_NAME,
  KEY_EMAIL_FORWARD_LOG_SENDER_EMAIL,
  KEY_EMAIL_FORWARD_LOG_SENDER_NAME,
  KEY_EMAIL_FORWARD_LOG_SUBJECT,
  KEY_EMAIL_FORWARD_LOG_SYNCED_ON,
  KEY_EMAIL_FORWARD_LOG_TRANSPORT,
] as const satisfies (keyof EmailForwardLog)[];

export const KEY_EMAIL_FORWARD_LOG_EVENT_CODE = 'code' satisfies keyof EmailForwardLogEvent;
export const KEY_EMAIL_FORWARD_LOG_EVENT_CREATED = 'created' satisfies keyof EmailForwardLogEvent;
export const KEY_EMAIL_FORWARD_LOG_EVENT_ID = 'id' satisfies keyof EmailForwardLogEvent;
export const KEY_EMAIL_FORWARD_LOG_EVENT_LOCAL = 'local' satisfies keyof EmailForwardLogEvent;
export const KEY_EMAIL_FORWARD_LOG_EVENT_MESSAGE = 'message' satisfies keyof EmailForwardLogEvent;
export const KEY_EMAIL_FORWARD_LOG_EVENT_SERVER = 'server' satisfies keyof EmailForwardLogEvent;
export const KEY_EMAIL_FORWARD_LOG_EVENT_STATUS = 'status' satisfies keyof EmailForwardLogEvent;

export const KEYS_EMAIL_FORWARD_LOG_EVENT = [
  KEY_EMAIL_FORWARD_LOG_EVENT_CODE,
  KEY_EMAIL_FORWARD_LOG_EVENT_CREATED,
  KEY_EMAIL_FORWARD_LOG_EVENT_ID,
  KEY_EMAIL_FORWARD_LOG_EVENT_LOCAL,
  KEY_EMAIL_FORWARD_LOG_EVENT_MESSAGE,
  KEY_EMAIL_FORWARD_LOG_EVENT_SERVER,
  KEY_EMAIL_FORWARD_LOG_EVENT_STATUS,
] as const satisfies (keyof EmailForwardLogEvent)[];

export const KEY_EMAIL_FORWARD_METRICS_ALIAS_COUNT = 'alias_count' satisfies keyof EmailForwardMetrics;
export const KEY_EMAIL_FORWARD_METRICS_BY_ALIAS = 'by_alias' satisfies keyof EmailForwardMetrics;
export const KEY_EMAIL_FORWARD_METRICS_BY_STATUS = 'by_status' satisfies keyof EmailForwardMetrics;
export const KEY_EMAIL_FORWARD_METRICS_FILTERS = 'filters' satisfies keyof EmailForwardMetrics;
export const KEY_EMAIL_FORWARD_METRICS_RATES = 'rates' satisfies keyof EmailForwardMetrics;
export const KEY_EMAIL_FORWARD_METRICS_TOTAL_LOGS = 'total_logs' satisfies keyof EmailForwardMetrics;

export const KEYS_EMAIL_FORWARD_METRICS = [
  KEY_EMAIL_FORWARD_METRICS_ALIAS_COUNT,
  KEY_EMAIL_FORWARD_METRICS_BY_ALIAS,
  KEY_EMAIL_FORWARD_METRICS_BY_STATUS,
  KEY_EMAIL_FORWARD_METRICS_FILTERS,
  KEY_EMAIL_FORWARD_METRICS_RATES,
  KEY_EMAIL_FORWARD_METRICS_TOTAL_LOGS,
] as const satisfies (keyof EmailForwardMetrics)[];

export const KEY_EMAIL_FORWARD_METRICS_FILTERS_DOMAIN = 'domain' satisfies keyof EmailForwardMetricsFilters;
export const KEY_EMAIL_FORWARD_METRICS_FILTERS_END_TIME = 'end_time' satisfies keyof EmailForwardMetricsFilters;
export const KEY_EMAIL_FORWARD_METRICS_FILTERS_INCLUDE_ALIASES = 'include_aliases' satisfies keyof EmailForwardMetricsFilters;
export const KEY_EMAIL_FORWARD_METRICS_FILTERS_START_TIME = 'start_time' satisfies keyof EmailForwardMetricsFilters;

export const KEYS_EMAIL_FORWARD_METRICS_FILTERS = [
  KEY_EMAIL_FORWARD_METRICS_FILTERS_DOMAIN,
  KEY_EMAIL_FORWARD_METRICS_FILTERS_END_TIME,
  KEY_EMAIL_FORWARD_METRICS_FILTERS_INCLUDE_ALIASES,
  KEY_EMAIL_FORWARD_METRICS_FILTERS_START_TIME,
] as const satisfies (keyof EmailForwardMetricsFilters)[];

export const KEY_EMAIL_FORWARD_METRICS_RATES_BOUNCE_RATE = 'bounce_rate' satisfies keyof EmailForwardMetricsRates;
export const KEY_EMAIL_FORWARD_METRICS_RATES_DELIVERY_RATE = 'delivery_rate' satisfies keyof EmailForwardMetricsRates;
export const KEY_EMAIL_FORWARD_METRICS_RATES_QUEUED_RATE = 'queued_rate' satisfies keyof EmailForwardMetricsRates;
export const KEY_EMAIL_FORWARD_METRICS_RATES_REFUSED_RATE = 'refused_rate' satisfies keyof EmailForwardMetricsRates;

export const KEYS_EMAIL_FORWARD_METRICS_RATES = [
  KEY_EMAIL_FORWARD_METRICS_RATES_BOUNCE_RATE,
  KEY_EMAIL_FORWARD_METRICS_RATES_DELIVERY_RATE,
  KEY_EMAIL_FORWARD_METRICS_RATES_QUEUED_RATE,
  KEY_EMAIL_FORWARD_METRICS_RATES_REFUSED_RATE,
] as const satisfies (keyof EmailForwardMetricsRates)[];

export const KEY_EMAIL_FORWARD_ALIASES = 'aliases' satisfies keyof EmailForward;
export const KEY_EMAIL_FORWARD_CREATED_ON = 'created_on' satisfies keyof EmailForward;
export const KEY_EMAIL_FORWARD_EMAIL_FORWARD_ID = 'email_forward_id' satisfies keyof EmailForward;
export const KEY_EMAIL_FORWARD_ENABLED = 'enabled' satisfies keyof EmailForward;
export const KEY_EMAIL_FORWARD_HOSTNAME = 'hostname' satisfies keyof EmailForward;
export const KEY_EMAIL_FORWARD_UPDATED_ON = 'updated_on' satisfies keyof EmailForward;

export const KEYS_EMAIL_FORWARD = [
  KEY_EMAIL_FORWARD_ALIASES,
  KEY_EMAIL_FORWARD_CREATED_ON,
  KEY_EMAIL_FORWARD_EMAIL_FORWARD_ID,
  KEY_EMAIL_FORWARD_ENABLED,
  KEY_EMAIL_FORWARD_HOSTNAME,
  KEY_EMAIL_FORWARD_UPDATED_ON,
] as const satisfies (keyof EmailForward)[];

export const KEY_EMAIL_FORWARD_UPDATE_BULK_COMMAND_COMMAND = 'command' satisfies keyof EmailForwardUpdateBulkCommand;
export const KEY_EMAIL_FORWARD_UPDATE_BULK_COMMAND_IDEMPOTENCY_KEY = 'idempotency_key' satisfies keyof EmailForwardUpdateBulkCommand;
export const KEY_EMAIL_FORWARD_UPDATE_BULK_COMMAND_PAYLOAD = 'payload' satisfies keyof EmailForwardUpdateBulkCommand;
export const KEY_EMAIL_FORWARD_UPDATE_BULK_COMMAND_VERSION = 'version' satisfies keyof EmailForwardUpdateBulkCommand;

export const KEYS_EMAIL_FORWARD_UPDATE_BULK_COMMAND = [
  KEY_EMAIL_FORWARD_UPDATE_BULK_COMMAND_COMMAND,
  KEY_EMAIL_FORWARD_UPDATE_BULK_COMMAND_IDEMPOTENCY_KEY,
  KEY_EMAIL_FORWARD_UPDATE_BULK_COMMAND_PAYLOAD,
  KEY_EMAIL_FORWARD_UPDATE_BULK_COMMAND_VERSION,
] as const satisfies (keyof EmailForwardUpdateBulkCommand)[];

export const KEY_EMAIL_FORWARD_UPDATE_BULK_INSTANCE_ALIASES = 'aliases' satisfies keyof EmailForwardUpdateBulkInstance;
export const KEY_EMAIL_FORWARD_UPDATE_BULK_INSTANCE_EMAIL_FORWARD_ID = 'email_forward_id' satisfies keyof EmailForwardUpdateBulkInstance;
export const KEY_EMAIL_FORWARD_UPDATE_BULK_INSTANCE_ENABLED = 'enabled' satisfies keyof EmailForwardUpdateBulkInstance;
export const KEY_EMAIL_FORWARD_UPDATE_BULK_INSTANCE_HOSTNAME = 'hostname' satisfies keyof EmailForwardUpdateBulkInstance;

export const KEYS_EMAIL_FORWARD_UPDATE_BULK_INSTANCE = [
  KEY_EMAIL_FORWARD_UPDATE_BULK_INSTANCE_ALIASES,
  KEY_EMAIL_FORWARD_UPDATE_BULK_INSTANCE_EMAIL_FORWARD_ID,
  KEY_EMAIL_FORWARD_UPDATE_BULK_INSTANCE_ENABLED,
  KEY_EMAIL_FORWARD_UPDATE_BULK_INSTANCE_HOSTNAME,
] as const satisfies (keyof EmailForwardUpdateBulkInstance)[];

export const KEY_EMAIL_FORWARD_UPDATE_BULK_PAYLOAD_INSTANCES = 'instances' satisfies keyof EmailForwardUpdateBulkPayload;
export const KEY_EMAIL_FORWARD_UPDATE_BULK_PAYLOAD_TEMPLATE = 'template' satisfies keyof EmailForwardUpdateBulkPayload;

export const KEYS_EMAIL_FORWARD_UPDATE_BULK_PAYLOAD = [
  KEY_EMAIL_FORWARD_UPDATE_BULK_PAYLOAD_INSTANCES,
  KEY_EMAIL_FORWARD_UPDATE_BULK_PAYLOAD_TEMPLATE,
] as const satisfies (keyof EmailForwardUpdateBulkPayload)[];

export const KEY_EMAIL_FORWARD_UPDATE_BULK_TEMPLATE_ALIASES = 'aliases' satisfies keyof EmailForwardUpdateBulkTemplate;
export const KEY_EMAIL_FORWARD_UPDATE_BULK_TEMPLATE_ENABLED = 'enabled' satisfies keyof EmailForwardUpdateBulkTemplate;

export const KEYS_EMAIL_FORWARD_UPDATE_BULK_TEMPLATE = [
  KEY_EMAIL_FORWARD_UPDATE_BULK_TEMPLATE_ALIASES,
  KEY_EMAIL_FORWARD_UPDATE_BULK_TEMPLATE_ENABLED,
] as const satisfies (keyof EmailForwardUpdateBulkTemplate)[];

export const KEY_EMAIL_FORWARD_ZONE_EMAIL_FORWARDS = 'email_forwards' satisfies keyof EmailForwardZone;
export const KEY_EMAIL_FORWARD_ZONE_ZONE_ID = 'zone_id' satisfies keyof EmailForwardZone;
export const KEY_EMAIL_FORWARD_ZONE_ZONE_NAME = 'zone_name' satisfies keyof EmailForwardZone;

export const KEYS_EMAIL_FORWARD_ZONE = [
  KEY_EMAIL_FORWARD_ZONE_EMAIL_FORWARDS,
  KEY_EMAIL_FORWARD_ZONE_ZONE_ID,
  KEY_EMAIL_FORWARD_ZONE_ZONE_NAME,
] as const satisfies (keyof EmailForwardZone)[];

export const KEY_EMAIL_FORWARDS_CONTEXT_CONTEXT_ID = 'context_id' satisfies keyof EmailForwardsContext;
export const KEY_EMAIL_FORWARDS_CONTEXT_CONVERSATION_ID = 'conversation_id' satisfies keyof EmailForwardsContext;
export const KEY_EMAIL_FORWARDS_CONTEXT_CREATED_AT = 'created_at' satisfies keyof EmailForwardsContext;
export const KEY_EMAIL_FORWARDS_CONTEXT_KIND = 'kind' satisfies keyof EmailForwardsContext;
export const KEY_EMAIL_FORWARDS_CONTEXT_ORGANIZATION_ID = 'organization_id' satisfies keyof EmailForwardsContext;
export const KEY_EMAIL_FORWARDS_CONTEXT_PAYLOAD = 'payload' satisfies keyof EmailForwardsContext;
export const KEY_EMAIL_FORWARDS_CONTEXT_USER_ID = 'user_id' satisfies keyof EmailForwardsContext;

export const KEYS_EMAIL_FORWARDS_CONTEXT = [
  KEY_EMAIL_FORWARDS_CONTEXT_CONTEXT_ID,
  KEY_EMAIL_FORWARDS_CONTEXT_CONVERSATION_ID,
  KEY_EMAIL_FORWARDS_CONTEXT_CREATED_AT,
  KEY_EMAIL_FORWARDS_CONTEXT_KIND,
  KEY_EMAIL_FORWARDS_CONTEXT_ORGANIZATION_ID,
  KEY_EMAIL_FORWARDS_CONTEXT_PAYLOAD,
  KEY_EMAIL_FORWARDS_CONTEXT_USER_ID,
] as const satisfies (keyof EmailForwardsContext)[];

export const KEY_EMAIL_FORWARDS_CONTEXT_CREATE_KIND = 'kind' satisfies keyof EmailForwardsContextCreate;
export const KEY_EMAIL_FORWARDS_CONTEXT_CREATE_PAYLOAD = 'payload' satisfies keyof EmailForwardsContextCreate;

export const KEYS_EMAIL_FORWARDS_CONTEXT_CREATE = [
  KEY_EMAIL_FORWARDS_CONTEXT_CREATE_KIND,
  KEY_EMAIL_FORWARDS_CONTEXT_CREATE_PAYLOAD,
] as const satisfies (keyof EmailForwardsContextCreate)[];

export const KEY_EMAIL_VERIFICATION_POLICY_COMMUNICATION = 'communication' satisfies keyof EmailVerificationPolicy;
export const KEY_EMAIL_VERIFICATION_POLICY_CONTACT_ROLES = 'contact_roles' satisfies keyof EmailVerificationPolicy;
export const KEY_EMAIL_VERIFICATION_POLICY_ENABLED = 'enabled' satisfies keyof EmailVerificationPolicy;
export const KEY_EMAIL_VERIFICATION_POLICY_SUSPENSION_DELAY = 'suspension_delay' satisfies keyof EmailVerificationPolicy;
export const KEY_EMAIL_VERIFICATION_POLICY_SUSPENSION_ON_FAILURE = 'suspension_on_failure' satisfies keyof EmailVerificationPolicy;
export const KEY_EMAIL_VERIFICATION_POLICY_TRIGGER = 'trigger' satisfies keyof EmailVerificationPolicy;
export const KEY_EMAIL_VERIFICATION_POLICY_VALIDITY_PERIOD = 'validity_period' satisfies keyof EmailVerificationPolicy;
export const KEY_EMAIL_VERIFICATION_POLICY_VERIFICATION_METHOD = 'verification_method' satisfies keyof EmailVerificationPolicy;

export const KEYS_EMAIL_VERIFICATION_POLICY = [
  KEY_EMAIL_VERIFICATION_POLICY_COMMUNICATION,
  KEY_EMAIL_VERIFICATION_POLICY_CONTACT_ROLES,
  KEY_EMAIL_VERIFICATION_POLICY_ENABLED,
  KEY_EMAIL_VERIFICATION_POLICY_SUSPENSION_DELAY,
  KEY_EMAIL_VERIFICATION_POLICY_SUSPENSION_ON_FAILURE,
  KEY_EMAIL_VERIFICATION_POLICY_TRIGGER,
  KEY_EMAIL_VERIFICATION_POLICY_VALIDITY_PERIOD,
  KEY_EMAIL_VERIFICATION_POLICY_VERIFICATION_METHOD,
] as const satisfies (keyof EmailVerificationPolicy)[];

export const KEY_ENOM_CREDENTIAL_CREATE_CREDENTIALS = 'credentials' satisfies keyof EnomCredentialCreate;
export const KEY_ENOM_CREDENTIAL_CREATE_NAME = 'name' satisfies keyof EnomCredentialCreate;
export const KEY_ENOM_CREDENTIAL_CREATE_REGISTRAR = 'registrar' satisfies keyof EnomCredentialCreate;

export const KEYS_ENOM_CREDENTIAL_CREATE = [
  KEY_ENOM_CREDENTIAL_CREATE_CREDENTIALS,
  KEY_ENOM_CREDENTIAL_CREATE_NAME,
  KEY_ENOM_CREDENTIAL_CREATE_REGISTRAR,
] as const satisfies (keyof EnomCredentialCreate)[];

export const KEY_ENOM_CREDENTIAL_UPDATE_CREDENTIALS = 'credentials' satisfies keyof EnomCredentialUpdate;
export const KEY_ENOM_CREDENTIAL_UPDATE_REGISTRAR = 'registrar' satisfies keyof EnomCredentialUpdate;

export const KEYS_ENOM_CREDENTIAL_UPDATE = [
  KEY_ENOM_CREDENTIAL_UPDATE_CREDENTIALS,
  KEY_ENOM_CREDENTIAL_UPDATE_REGISTRAR,
] as const satisfies (keyof EnomCredentialUpdate)[];

export const KEY_ENOM_CREDENTIALS_PASSWORD = 'password' satisfies keyof EnomCredentials;
export const KEY_ENOM_CREDENTIALS_USERNAME = 'username' satisfies keyof EnomCredentials;

export const KEYS_ENOM_CREDENTIALS = [
  KEY_ENOM_CREDENTIALS_PASSWORD,
  KEY_ENOM_CREDENTIALS_USERNAME,
] as const satisfies (keyof EnomCredentials)[];

export const KEY_EVENT_DATA_DETAILS = 'details' satisfies keyof EventData;
export const KEY_EVENT_DATA_ERROR = 'error' satisfies keyof EventData;
export const KEY_EVENT_DATA_MESSAGE = 'message' satisfies keyof EventData;
export const KEY_EVENT_DATA_VERSION = 'version' satisfies keyof EventData;

export const KEYS_EVENT_DATA = [
  KEY_EVENT_DATA_DETAILS,
  KEY_EVENT_DATA_ERROR,
  KEY_EVENT_DATA_MESSAGE,
  KEY_EVENT_DATA_VERSION,
] as const satisfies (keyof EventData)[];

export const KEY_EVENT_ERROR_CODE = 'code' satisfies keyof EventError;
export const KEY_EVENT_ERROR_DETAIL = 'detail' satisfies keyof EventError;

export const KEYS_EVENT_ERROR = [
  KEY_EVENT_ERROR_CODE,
  KEY_EVENT_ERROR_DETAIL,
] as const satisfies (keyof EventError)[];

export const KEY_EVENT_RESPONSE_ACKNOWLEDGED_ON = 'acknowledged_on' satisfies keyof EventResponse;
export const KEY_EVENT_RESPONSE_CREATED_ON = 'created_on' satisfies keyof EventResponse;
export const KEY_EVENT_RESPONSE_EVENT_DATA = 'event_data' satisfies keyof EventResponse;
export const KEY_EVENT_RESPONSE_EVENT_ID = 'event_id' satisfies keyof EventResponse;
export const KEY_EVENT_RESPONSE_OBJECT_ID = 'object_id' satisfies keyof EventResponse;
export const KEY_EVENT_RESPONSE_OBJECT_TYPE = 'object_type' satisfies keyof EventResponse;
export const KEY_EVENT_RESPONSE_SUBTYPE = 'subtype' satisfies keyof EventResponse;
export const KEY_EVENT_RESPONSE_TYPE = 'type' satisfies keyof EventResponse;

export const KEYS_EVENT_RESPONSE = [
  KEY_EVENT_RESPONSE_ACKNOWLEDGED_ON,
  KEY_EVENT_RESPONSE_CREATED_ON,
  KEY_EVENT_RESPONSE_EVENT_DATA,
  KEY_EVENT_RESPONSE_EVENT_ID,
  KEY_EVENT_RESPONSE_OBJECT_ID,
  KEY_EVENT_RESPONSE_OBJECT_TYPE,
  KEY_EVENT_RESPONSE_SUBTYPE,
  KEY_EVENT_RESPONSE_TYPE,
] as const satisfies (keyof EventResponse)[];

export const KEY_FOOTER_LEGAL_ENTITY = 'legal_entity' satisfies keyof Footer;
export const KEY_FOOTER_LINES = 'lines' satisfies keyof Footer;
export const KEY_FOOTER_VAT_ID = 'vat_id' satisfies keyof Footer;

export const KEYS_FOOTER = [
  KEY_FOOTER_LEGAL_ENTITY,
  KEY_FOOTER_LINES,
  KEY_FOOTER_VAT_ID,
] as const satisfies (keyof Footer)[];

export const KEY_GENERAL_AVAILABILITY_BASE_START_DATE = 'start_date' satisfies keyof GeneralAvailabilityBase;
export const KEY_GENERAL_AVAILABILITY_BASE_SUPPORTED_ROLES = 'supported_roles' satisfies keyof GeneralAvailabilityBase;

export const KEYS_GENERAL_AVAILABILITY_BASE = [
  KEY_GENERAL_AVAILABILITY_BASE_START_DATE,
  KEY_GENERAL_AVAILABILITY_BASE_SUPPORTED_ROLES,
] as const satisfies (keyof GeneralAvailabilityBase)[];

export const KEY_GET_PRICES_PRICES = 'prices' satisfies keyof GetPrices;

export const KEYS_GET_PRICES = [
  KEY_GET_PRICES_PRICES,
] as const satisfies (keyof GetPrices)[];

export const KEY_HTTP_VALIDATION_ERROR_ERRORS = 'errors' satisfies keyof HTTPValidationError;
export const KEY_HTTP_VALIDATION_ERROR_STATUS = 'status' satisfies keyof HTTPValidationError;
export const KEY_HTTP_VALIDATION_ERROR_TITLE = 'title' satisfies keyof HTTPValidationError;
export const KEY_HTTP_VALIDATION_ERROR_TYPE = 'type' satisfies keyof HTTPValidationError;

export const KEYS_HTTP_VALIDATION_ERROR = [
  KEY_HTTP_VALIDATION_ERROR_ERRORS,
  KEY_HTTP_VALIDATION_ERROR_STATUS,
  KEY_HTTP_VALIDATION_ERROR_TITLE,
  KEY_HTTP_VALIDATION_ERROR_TYPE,
] as const satisfies (keyof HTTPValidationError)[];

export const KEY_HOST_CREATE_HOSTNAME = 'hostname' satisfies keyof HostCreate;
export const KEY_HOST_CREATE_IP_ADDRESSES = 'ip_addresses' satisfies keyof HostCreate;

export const KEYS_HOST_CREATE = [
  KEY_HOST_CREATE_HOSTNAME,
  KEY_HOST_CREATE_IP_ADDRESSES,
] as const satisfies (keyof HostCreate)[];

export const KEY_HOST_IP_SCHEMA_ADDRESS = 'address' satisfies keyof HostIpSchema;
export const KEY_HOST_IP_SCHEMA_CREATED_ON = 'created_on' satisfies keyof HostIpSchema;
export const KEY_HOST_IP_SCHEMA_HOST_ID = 'host_id' satisfies keyof HostIpSchema;
export const KEY_HOST_IP_SCHEMA_HOST_IP_ID = 'host_ip_id' satisfies keyof HostIpSchema;
export const KEY_HOST_IP_SCHEMA_TYPE = 'type' satisfies keyof HostIpSchema;
export const KEY_HOST_IP_SCHEMA_UPDATED_ON = 'updated_on' satisfies keyof HostIpSchema;

export const KEYS_HOST_IP_SCHEMA = [
  KEY_HOST_IP_SCHEMA_ADDRESS,
  KEY_HOST_IP_SCHEMA_CREATED_ON,
  KEY_HOST_IP_SCHEMA_HOST_ID,
  KEY_HOST_IP_SCHEMA_HOST_IP_ID,
  KEY_HOST_IP_SCHEMA_TYPE,
  KEY_HOST_IP_SCHEMA_UPDATED_ON,
] as const satisfies (keyof HostIpSchema)[];

export const KEY_HOST_CREATED_ON = 'created_on' satisfies keyof Host;
export const KEY_HOST_HOST_ID = 'host_id' satisfies keyof Host;
export const KEY_HOST_HOSTNAME = 'hostname' satisfies keyof Host;
export const KEY_HOST_IP_ADDRESSES = 'ip_addresses' satisfies keyof Host;
export const KEY_HOST_UPDATED_ON = 'updated_on' satisfies keyof Host;

export const KEYS_HOST = [
  KEY_HOST_CREATED_ON,
  KEY_HOST_HOST_ID,
  KEY_HOST_HOSTNAME,
  KEY_HOST_IP_ADDRESSES,
  KEY_HOST_UPDATED_ON,
] as const satisfies (keyof Host)[];

export const KEY_HOST_SCHEMA_CREATED_ON = 'created_on' satisfies keyof HostSchema;
export const KEY_HOST_SCHEMA_DOMAIN_ID = 'domain_id' satisfies keyof HostSchema;
export const KEY_HOST_SCHEMA_HOST_ID = 'host_id' satisfies keyof HostSchema;
export const KEY_HOST_SCHEMA_HOSTNAME = 'hostname' satisfies keyof HostSchema;
export const KEY_HOST_SCHEMA_POSITION = 'position' satisfies keyof HostSchema;
export const KEY_HOST_SCHEMA_REGISTRY_ACCOUNT_ID = 'registry_account_id' satisfies keyof HostSchema;
export const KEY_HOST_SCHEMA_STATUS = 'status' satisfies keyof HostSchema;
export const KEY_HOST_SCHEMA_UPDATED_ON = 'updated_on' satisfies keyof HostSchema;

export const KEYS_HOST_SCHEMA = [
  KEY_HOST_SCHEMA_CREATED_ON,
  KEY_HOST_SCHEMA_DOMAIN_ID,
  KEY_HOST_SCHEMA_HOST_ID,
  KEY_HOST_SCHEMA_HOSTNAME,
  KEY_HOST_SCHEMA_POSITION,
  KEY_HOST_SCHEMA_REGISTRY_ACCOUNT_ID,
  KEY_HOST_SCHEMA_STATUS,
  KEY_HOST_SCHEMA_UPDATED_ON,
] as const satisfies (keyof HostSchema)[];

export const KEY_HOST_UPDATE_IP_ADDRESSES = 'ip_addresses' satisfies keyof HostUpdate;

export const KEYS_HOST_UPDATE = [
  KEY_HOST_UPDATE_IP_ADDRESSES,
] as const satisfies (keyof HostUpdate)[];

export const KEY_HTTP_REDIRECT_LIST_PROTECTED = 'protected' satisfies keyof HttpRedirectList;
export const KEY_HTTP_REDIRECT_LIST_REDIRECT_CODE = 'redirect_code' satisfies keyof HttpRedirectList;
export const KEY_HTTP_REDIRECT_LIST_REQUEST_HOSTNAME = 'request_hostname' satisfies keyof HttpRedirectList;
export const KEY_HTTP_REDIRECT_LIST_REQUEST_PATH = 'request_path' satisfies keyof HttpRedirectList;
export const KEY_HTTP_REDIRECT_LIST_REQUEST_PROTOCOL = 'request_protocol' satisfies keyof HttpRedirectList;
export const KEY_HTTP_REDIRECT_LIST_REQUEST_SUBDOMAIN = 'request_subdomain' satisfies keyof HttpRedirectList;
export const KEY_HTTP_REDIRECT_LIST_TARGET_HOSTNAME = 'target_hostname' satisfies keyof HttpRedirectList;
export const KEY_HTTP_REDIRECT_LIST_TARGET_PATH = 'target_path' satisfies keyof HttpRedirectList;
export const KEY_HTTP_REDIRECT_LIST_TARGET_PROTOCOL = 'target_protocol' satisfies keyof HttpRedirectList;

export const KEYS_HTTP_REDIRECT_LIST = [
  KEY_HTTP_REDIRECT_LIST_PROTECTED,
  KEY_HTTP_REDIRECT_LIST_REDIRECT_CODE,
  KEY_HTTP_REDIRECT_LIST_REQUEST_HOSTNAME,
  KEY_HTTP_REDIRECT_LIST_REQUEST_PATH,
  KEY_HTTP_REDIRECT_LIST_REQUEST_PROTOCOL,
  KEY_HTTP_REDIRECT_LIST_REQUEST_SUBDOMAIN,
  KEY_HTTP_REDIRECT_LIST_TARGET_HOSTNAME,
  KEY_HTTP_REDIRECT_LIST_TARGET_PATH,
  KEY_HTTP_REDIRECT_LIST_TARGET_PROTOCOL,
] as const satisfies (keyof HttpRedirectList)[];

export const KEY_HTTP_REDIRECT_REMOVE_REQUEST_HOSTNAME = 'request_hostname' satisfies keyof HttpRedirectRemove;
export const KEY_HTTP_REDIRECT_REMOVE_REQUEST_PATH = 'request_path' satisfies keyof HttpRedirectRemove;
export const KEY_HTTP_REDIRECT_REMOVE_REQUEST_PROTOCOL = 'request_protocol' satisfies keyof HttpRedirectRemove;
export const KEY_HTTP_REDIRECT_REMOVE_REQUEST_SUBDOMAIN = 'request_subdomain' satisfies keyof HttpRedirectRemove;

export const KEYS_HTTP_REDIRECT_REMOVE = [
  KEY_HTTP_REDIRECT_REMOVE_REQUEST_HOSTNAME,
  KEY_HTTP_REDIRECT_REMOVE_REQUEST_PATH,
  KEY_HTTP_REDIRECT_REMOVE_REQUEST_PROTOCOL,
  KEY_HTTP_REDIRECT_REMOVE_REQUEST_SUBDOMAIN,
] as const satisfies (keyof HttpRedirectRemove)[];

export const KEY_HTTP_REDIRECT_REQUEST_REDIRECT_CODE = 'redirect_code' satisfies keyof HttpRedirectRequest;
export const KEY_HTTP_REDIRECT_REQUEST_REQUEST_PATH = 'request_path' satisfies keyof HttpRedirectRequest;
export const KEY_HTTP_REDIRECT_REQUEST_TARGET_HOSTNAME = 'target_hostname' satisfies keyof HttpRedirectRequest;
export const KEY_HTTP_REDIRECT_REQUEST_TARGET_PATH = 'target_path' satisfies keyof HttpRedirectRequest;
export const KEY_HTTP_REDIRECT_REQUEST_TARGET_PROTOCOL = 'target_protocol' satisfies keyof HttpRedirectRequest;

export const KEYS_HTTP_REDIRECT_REQUEST = [
  KEY_HTTP_REDIRECT_REQUEST_REDIRECT_CODE,
  KEY_HTTP_REDIRECT_REQUEST_REQUEST_PATH,
  KEY_HTTP_REDIRECT_REQUEST_TARGET_HOSTNAME,
  KEY_HTTP_REDIRECT_REQUEST_TARGET_PATH,
  KEY_HTTP_REDIRECT_REQUEST_TARGET_PROTOCOL,
] as const satisfies (keyof HttpRedirectRequest)[];

export const KEY_HTTP_REDIRECT_UPSERT_REDIRECT_CODE = 'redirect_code' satisfies keyof HttpRedirectUpsert;
export const KEY_HTTP_REDIRECT_UPSERT_REQUEST_HOSTNAME = 'request_hostname' satisfies keyof HttpRedirectUpsert;
export const KEY_HTTP_REDIRECT_UPSERT_REQUEST_PATH = 'request_path' satisfies keyof HttpRedirectUpsert;
export const KEY_HTTP_REDIRECT_UPSERT_REQUEST_PROTOCOL = 'request_protocol' satisfies keyof HttpRedirectUpsert;
export const KEY_HTTP_REDIRECT_UPSERT_REQUEST_SUBDOMAIN = 'request_subdomain' satisfies keyof HttpRedirectUpsert;
export const KEY_HTTP_REDIRECT_UPSERT_TARGET_HOSTNAME = 'target_hostname' satisfies keyof HttpRedirectUpsert;
export const KEY_HTTP_REDIRECT_UPSERT_TARGET_PATH = 'target_path' satisfies keyof HttpRedirectUpsert;
export const KEY_HTTP_REDIRECT_UPSERT_TARGET_PROTOCOL = 'target_protocol' satisfies keyof HttpRedirectUpsert;

export const KEYS_HTTP_REDIRECT_UPSERT = [
  KEY_HTTP_REDIRECT_UPSERT_REDIRECT_CODE,
  KEY_HTTP_REDIRECT_UPSERT_REQUEST_HOSTNAME,
  KEY_HTTP_REDIRECT_UPSERT_REQUEST_PATH,
  KEY_HTTP_REDIRECT_UPSERT_REQUEST_PROTOCOL,
  KEY_HTTP_REDIRECT_UPSERT_REQUEST_SUBDOMAIN,
  KEY_HTTP_REDIRECT_UPSERT_TARGET_HOSTNAME,
  KEY_HTTP_REDIRECT_UPSERT_TARGET_PATH,
  KEY_HTTP_REDIRECT_UPSERT_TARGET_PROTOCOL,
] as const satisfies (keyof HttpRedirectUpsert)[];

export const KEY_IDENTITY_VERIFICATION_POLICY_CONTACT_ROLES = 'contact_roles' satisfies keyof IdentityVerificationPolicy;
export const KEY_IDENTITY_VERIFICATION_POLICY_ENABLED = 'enabled' satisfies keyof IdentityVerificationPolicy;
export const KEY_IDENTITY_VERIFICATION_POLICY_REQUIRED_CLAIMS = 'required_claims' satisfies keyof IdentityVerificationPolicy;
export const KEY_IDENTITY_VERIFICATION_POLICY_SUSPENSION_DELAY = 'suspension_delay' satisfies keyof IdentityVerificationPolicy;
export const KEY_IDENTITY_VERIFICATION_POLICY_SUSPENSION_ON_FAILURE = 'suspension_on_failure' satisfies keyof IdentityVerificationPolicy;
export const KEY_IDENTITY_VERIFICATION_POLICY_TRIGGER = 'trigger' satisfies keyof IdentityVerificationPolicy;
export const KEY_IDENTITY_VERIFICATION_POLICY_VALIDITY_PERIOD = 'validity_period' satisfies keyof IdentityVerificationPolicy;

export const KEYS_IDENTITY_VERIFICATION_POLICY = [
  KEY_IDENTITY_VERIFICATION_POLICY_CONTACT_ROLES,
  KEY_IDENTITY_VERIFICATION_POLICY_ENABLED,
  KEY_IDENTITY_VERIFICATION_POLICY_REQUIRED_CLAIMS,
  KEY_IDENTITY_VERIFICATION_POLICY_SUSPENSION_DELAY,
  KEY_IDENTITY_VERIFICATION_POLICY_SUSPENSION_ON_FAILURE,
  KEY_IDENTITY_VERIFICATION_POLICY_TRIGGER,
  KEY_IDENTITY_VERIFICATION_POLICY_VALIDITY_PERIOD,
] as const satisfies (keyof IdentityVerificationPolicy)[];

export const KEY_IDN_BASE_IDN_CAPABLE = 'idn_capable' satisfies keyof IdnBase;
export const KEY_IDN_BASE_IDN_TABLES = 'idn_tables' satisfies keyof IdnBase;

export const KEYS_IDN_BASE = [
  KEY_IDN_BASE_IDN_CAPABLE,
  KEY_IDN_BASE_IDN_TABLES,
] as const satisfies (keyof IdnBase)[];

export const KEY_INTERNET_X_CREDENTIAL_CREATE_CREDENTIALS = 'credentials' satisfies keyof InternetXCredentialCreate;
export const KEY_INTERNET_X_CREDENTIAL_CREATE_NAME = 'name' satisfies keyof InternetXCredentialCreate;
export const KEY_INTERNET_X_CREDENTIAL_CREATE_REGISTRAR = 'registrar' satisfies keyof InternetXCredentialCreate;

export const KEYS_INTERNET_X_CREDENTIAL_CREATE = [
  KEY_INTERNET_X_CREDENTIAL_CREATE_CREDENTIALS,
  KEY_INTERNET_X_CREDENTIAL_CREATE_NAME,
  KEY_INTERNET_X_CREDENTIAL_CREATE_REGISTRAR,
] as const satisfies (keyof InternetXCredentialCreate)[];

export const KEY_INTERNET_X_CREDENTIAL_UPDATE_CREDENTIALS = 'credentials' satisfies keyof InternetXCredentialUpdate;
export const KEY_INTERNET_X_CREDENTIAL_UPDATE_REGISTRAR = 'registrar' satisfies keyof InternetXCredentialUpdate;

export const KEYS_INTERNET_X_CREDENTIAL_UPDATE = [
  KEY_INTERNET_X_CREDENTIAL_UPDATE_CREDENTIALS,
  KEY_INTERNET_X_CREDENTIAL_UPDATE_REGISTRAR,
] as const satisfies (keyof InternetXCredentialUpdate)[];

export const KEY_INTERNET_X_CREDENTIALS_ALLOW_WHOIS_PRIVACY_OFF = 'allow_whois_privacy_off' satisfies keyof InternetXCredentials;
export const KEY_INTERNET_X_CREDENTIALS_CONTEXT = 'context' satisfies keyof InternetXCredentials;
export const KEY_INTERNET_X_CREDENTIALS_INCLUDE_SUB_ACCOUNTS = 'include_sub_accounts' satisfies keyof InternetXCredentials;
export const KEY_INTERNET_X_CREDENTIALS_PASSWORD = 'password' satisfies keyof InternetXCredentials;
export const KEY_INTERNET_X_CREDENTIALS_USERNAME = 'username' satisfies keyof InternetXCredentials;

export const KEYS_INTERNET_X_CREDENTIALS = [
  KEY_INTERNET_X_CREDENTIALS_ALLOW_WHOIS_PRIVACY_OFF,
  KEY_INTERNET_X_CREDENTIALS_CONTEXT,
  KEY_INTERNET_X_CREDENTIALS_INCLUDE_SUB_ACCOUNTS,
  KEY_INTERNET_X_CREDENTIALS_PASSWORD,
  KEY_INTERNET_X_CREDENTIALS_USERNAME,
] as const satisfies (keyof InternetXCredentials)[];

export const KEY_INVOICE_AMOUNT = 'amount' satisfies keyof Invoice;
export const KEY_INVOICE_CURRENCY = 'currency' satisfies keyof Invoice;
export const KEY_INVOICE_DOCUMENT_TYPE = 'document_type' satisfies keyof Invoice;
export const KEY_INVOICE_EXTERNAL_ID = 'external_id' satisfies keyof Invoice;
export const KEY_INVOICE_FEES_AMOUNT = 'fees_amount' satisfies keyof Invoice;
export const KEY_INVOICE_FILE_URL = 'file_url' satisfies keyof Invoice;
export const KEY_INVOICE_INVOICE_TYPE = 'invoice_type' satisfies keyof Invoice;
export const KEY_INVOICE_ISSUING_DATE = 'issuing_date' satisfies keyof Invoice;
export const KEY_INVOICE_NUMBER = 'number' satisfies keyof Invoice;
export const KEY_INVOICE_PAYMENT_DUE_DATE = 'payment_due_date' satisfies keyof Invoice;
export const KEY_INVOICE_PAYMENT_OVERDUE = 'payment_overdue' satisfies keyof Invoice;
export const KEY_INVOICE_PAYMENT_STATUS = 'payment_status' satisfies keyof Invoice;
export const KEY_INVOICE_STATUS = 'status' satisfies keyof Invoice;
export const KEY_INVOICE_TAXES_AMOUNT = 'taxes_amount' satisfies keyof Invoice;

export const KEYS_INVOICE = [
  KEY_INVOICE_AMOUNT,
  KEY_INVOICE_CURRENCY,
  KEY_INVOICE_DOCUMENT_TYPE,
  KEY_INVOICE_EXTERNAL_ID,
  KEY_INVOICE_FEES_AMOUNT,
  KEY_INVOICE_FILE_URL,
  KEY_INVOICE_INVOICE_TYPE,
  KEY_INVOICE_ISSUING_DATE,
  KEY_INVOICE_NUMBER,
  KEY_INVOICE_PAYMENT_DUE_DATE,
  KEY_INVOICE_PAYMENT_OVERDUE,
  KEY_INVOICE_PAYMENT_STATUS,
  KEY_INVOICE_STATUS,
  KEY_INVOICE_TAXES_AMOUNT,
] as const satisfies (keyof Invoice)[];

export const KEY_IP_RESTRICTION_CREATE_IP_NETWORK = 'ip_network' satisfies keyof IpRestrictionCreate;
export const KEY_IP_RESTRICTION_CREATE_ORGANIZATION_ID = 'organization_id' satisfies keyof IpRestrictionCreate;

export const KEYS_IP_RESTRICTION_CREATE = [
  KEY_IP_RESTRICTION_CREATE_IP_NETWORK,
  KEY_IP_RESTRICTION_CREATE_ORGANIZATION_ID,
] as const satisfies (keyof IpRestrictionCreate)[];

export const KEY_IP_RESTRICTION_CREATED_ON = 'created_on' satisfies keyof IpRestriction;
export const KEY_IP_RESTRICTION_IP_NETWORK = 'ip_network' satisfies keyof IpRestriction;
export const KEY_IP_RESTRICTION_IP_RESTRICTION_ID = 'ip_restriction_id' satisfies keyof IpRestriction;
export const KEY_IP_RESTRICTION_LAST_USED_ON = 'last_used_on' satisfies keyof IpRestriction;
export const KEY_IP_RESTRICTION_ORGANIZATION_ID = 'organization_id' satisfies keyof IpRestriction;

export const KEYS_IP_RESTRICTION = [
  KEY_IP_RESTRICTION_CREATED_ON,
  KEY_IP_RESTRICTION_IP_NETWORK,
  KEY_IP_RESTRICTION_IP_RESTRICTION_ID,
  KEY_IP_RESTRICTION_LAST_USED_ON,
  KEY_IP_RESTRICTION_ORGANIZATION_ID,
] as const satisfies (keyof IpRestriction)[];

export const KEY_IP_RESTRICTION_UPDATE_IP_NETWORK = 'ip_network' satisfies keyof IpRestrictionUpdate;
export const KEY_IP_RESTRICTION_UPDATE_LAST_USED_ON = 'last_used_on' satisfies keyof IpRestrictionUpdate;

export const KEYS_IP_RESTRICTION_UPDATE = [
  KEY_IP_RESTRICTION_UPDATE_IP_NETWORK,
  KEY_IP_RESTRICTION_UPDATE_LAST_USED_ON,
] as const satisfies (keyof IpRestrictionUpdate)[];

export const KEY_JOB_BATCH_METADATA_BATCH_ID = 'batch_id' satisfies keyof JobBatchMetadata;
export const KEY_JOB_BATCH_METADATA_CREATED_ON = 'created_on' satisfies keyof JobBatchMetadata;
export const KEY_JOB_BATCH_METADATA_FINISHED_AT = 'finished_at' satisfies keyof JobBatchMetadata;
export const KEY_JOB_BATCH_METADATA_JOB_COUNTS = 'job_counts' satisfies keyof JobBatchMetadata;
export const KEY_JOB_BATCH_METADATA_LABEL = 'label' satisfies keyof JobBatchMetadata;
export const KEY_JOB_BATCH_METADATA_STARTED_AT = 'started_at' satisfies keyof JobBatchMetadata;
export const KEY_JOB_BATCH_METADATA_STATUS = 'status' satisfies keyof JobBatchMetadata;
export const KEY_JOB_BATCH_METADATA_TOTAL_JOBS = 'total_jobs' satisfies keyof JobBatchMetadata;

export const KEYS_JOB_BATCH_METADATA = [
  KEY_JOB_BATCH_METADATA_BATCH_ID,
  KEY_JOB_BATCH_METADATA_CREATED_ON,
  KEY_JOB_BATCH_METADATA_FINISHED_AT,
  KEY_JOB_BATCH_METADATA_JOB_COUNTS,
  KEY_JOB_BATCH_METADATA_LABEL,
  KEY_JOB_BATCH_METADATA_STARTED_AT,
  KEY_JOB_BATCH_METADATA_STATUS,
  KEY_JOB_BATCH_METADATA_TOTAL_JOBS,
] as const satisfies (keyof JobBatchMetadata)[];

export const KEY_JOB_BATCH_REQUEST_COMMANDS = 'commands' satisfies keyof JobBatchRequest;
export const KEY_JOB_BATCH_REQUEST_LABEL = 'label' satisfies keyof JobBatchRequest;
export const KEY_JOB_BATCH_REQUEST_NOT_BEFORE = 'not_before' satisfies keyof JobBatchRequest;
export const KEY_JOB_BATCH_REQUEST_PAUSED = 'paused' satisfies keyof JobBatchRequest;

export const KEYS_JOB_BATCH_REQUEST = [
  KEY_JOB_BATCH_REQUEST_COMMANDS,
  KEY_JOB_BATCH_REQUEST_LABEL,
  KEY_JOB_BATCH_REQUEST_NOT_BEFORE,
  KEY_JOB_BATCH_REQUEST_PAUSED,
] as const satisfies (keyof JobBatchRequest)[];

export const KEY_JOB_BATCH_RETRY_BATCH_ID = 'batch_id' satisfies keyof JobBatchRetry;
export const KEY_JOB_BATCH_RETRY_BLOCKED_COUNT = 'blocked_count' satisfies keyof JobBatchRetry;
export const KEY_JOB_BATCH_RETRY_QUEUED_COUNT = 'queued_count' satisfies keyof JobBatchRetry;
export const KEY_JOB_BATCH_RETRY_RETRIED_COUNT = 'retried_count' satisfies keyof JobBatchRetry;

export const KEYS_JOB_BATCH_RETRY = [
  KEY_JOB_BATCH_RETRY_BATCH_ID,
  KEY_JOB_BATCH_RETRY_BLOCKED_COUNT,
  KEY_JOB_BATCH_RETRY_QUEUED_COUNT,
  KEY_JOB_BATCH_RETRY_RETRIED_COUNT,
] as const satisfies (keyof JobBatchRetry)[];

export const KEY_JOB_BATCH_STATUS_BATCH_ID = 'batch_id' satisfies keyof JobBatchStatus;
export const KEY_JOB_BATCH_STATUS_BLOCKED = 'blocked' satisfies keyof JobBatchStatus;
export const KEY_JOB_BATCH_STATUS_CANCELED = 'canceled' satisfies keyof JobBatchStatus;
export const KEY_JOB_BATCH_STATUS_DEAD_LETTER = 'dead_letter' satisfies keyof JobBatchStatus;
export const KEY_JOB_BATCH_STATUS_FAILED = 'failed' satisfies keyof JobBatchStatus;
export const KEY_JOB_BATCH_STATUS_LABEL = 'label' satisfies keyof JobBatchStatus;
export const KEY_JOB_BATCH_STATUS_PAUSED = 'paused' satisfies keyof JobBatchStatus;
export const KEY_JOB_BATCH_STATUS_PROGRESS_PERCENTAGE = 'progress_percentage' satisfies keyof JobBatchStatus;
export const KEY_JOB_BATCH_STATUS_QUEUED = 'queued' satisfies keyof JobBatchStatus;
export const KEY_JOB_BATCH_STATUS_RUNNING = 'running' satisfies keyof JobBatchStatus;
export const KEY_JOB_BATCH_STATUS_SUCCEEDED = 'succeeded' satisfies keyof JobBatchStatus;
export const KEY_JOB_BATCH_STATUS_TOTAL = 'total' satisfies keyof JobBatchStatus;

export const KEYS_JOB_BATCH_STATUS = [
  KEY_JOB_BATCH_STATUS_BATCH_ID,
  KEY_JOB_BATCH_STATUS_BLOCKED,
  KEY_JOB_BATCH_STATUS_CANCELED,
  KEY_JOB_BATCH_STATUS_DEAD_LETTER,
  KEY_JOB_BATCH_STATUS_FAILED,
  KEY_JOB_BATCH_STATUS_LABEL,
  KEY_JOB_BATCH_STATUS_PAUSED,
  KEY_JOB_BATCH_STATUS_PROGRESS_PERCENTAGE,
  KEY_JOB_BATCH_STATUS_QUEUED,
  KEY_JOB_BATCH_STATUS_RUNNING,
  KEY_JOB_BATCH_STATUS_SUCCEEDED,
  KEY_JOB_BATCH_STATUS_TOTAL,
] as const satisfies (keyof JobBatchStatus)[];

export const KEY_JOB_COUNTS_BY_STATUS_BLOCKED = 'blocked' satisfies keyof JobCountsByStatus;
export const KEY_JOB_COUNTS_BY_STATUS_CANCELED = 'canceled' satisfies keyof JobCountsByStatus;
export const KEY_JOB_COUNTS_BY_STATUS_DEAD_LETTER = 'dead_letter' satisfies keyof JobCountsByStatus;
export const KEY_JOB_COUNTS_BY_STATUS_FAILED = 'failed' satisfies keyof JobCountsByStatus;
export const KEY_JOB_COUNTS_BY_STATUS_PAUSED = 'paused' satisfies keyof JobCountsByStatus;
export const KEY_JOB_COUNTS_BY_STATUS_QUEUED = 'queued' satisfies keyof JobCountsByStatus;
export const KEY_JOB_COUNTS_BY_STATUS_RUNNING = 'running' satisfies keyof JobCountsByStatus;
export const KEY_JOB_COUNTS_BY_STATUS_SUCCEEDED = 'succeeded' satisfies keyof JobCountsByStatus;

export const KEYS_JOB_COUNTS_BY_STATUS = [
  KEY_JOB_COUNTS_BY_STATUS_BLOCKED,
  KEY_JOB_COUNTS_BY_STATUS_CANCELED,
  KEY_JOB_COUNTS_BY_STATUS_DEAD_LETTER,
  KEY_JOB_COUNTS_BY_STATUS_FAILED,
  KEY_JOB_COUNTS_BY_STATUS_PAUSED,
  KEY_JOB_COUNTS_BY_STATUS_QUEUED,
  KEY_JOB_COUNTS_BY_STATUS_RUNNING,
  KEY_JOB_COUNTS_BY_STATUS_SUCCEEDED,
] as const satisfies (keyof JobCountsByStatus)[];

export const KEY_JOB_ATTEMPTS = 'attempts' satisfies keyof Job;
export const KEY_JOB_COMMAND = 'command' satisfies keyof Job;
export const KEY_JOB_CREATED_ON = 'created_on' satisfies keyof Job;
export const KEY_JOB_DISPLAY = 'display' satisfies keyof Job;
export const KEY_JOB_DOMAIN_NAME = 'domain_name' satisfies keyof Job;
export const KEY_JOB_ERROR_CLASS = 'error_class' satisfies keyof Job;
export const KEY_JOB_ERROR_CODE = 'error_code' satisfies keyof Job;
export const KEY_JOB_ERROR_DETAILS = 'error_details' satisfies keyof Job;
export const KEY_JOB_ERROR_MESSAGE = 'error_message' satisfies keyof Job;
export const KEY_JOB_FINISHED_AT = 'finished_at' satisfies keyof Job;
export const KEY_JOB_JOB_ID = 'job_id' satisfies keyof Job;
export const KEY_JOB_OPERATION = 'operation' satisfies keyof Job;
export const KEY_JOB_PAUSED_AT = 'paused_at' satisfies keyof Job;
export const KEY_JOB_PAYLOAD = 'payload' satisfies keyof Job;
export const KEY_JOB_RESOURCE_KEY = 'resource_key' satisfies keyof Job;
export const KEY_JOB_RESULT = 'result' satisfies keyof Job;
export const KEY_JOB_STARTED_AT = 'started_at' satisfies keyof Job;
export const KEY_JOB_STATUS = 'status' satisfies keyof Job;

export const KEYS_JOB = [
  KEY_JOB_ATTEMPTS,
  KEY_JOB_COMMAND,
  KEY_JOB_CREATED_ON,
  KEY_JOB_DISPLAY,
  KEY_JOB_DOMAIN_NAME,
  KEY_JOB_ERROR_CLASS,
  KEY_JOB_ERROR_CODE,
  KEY_JOB_ERROR_DETAILS,
  KEY_JOB_ERROR_MESSAGE,
  KEY_JOB_FINISHED_AT,
  KEY_JOB_JOB_ID,
  KEY_JOB_OPERATION,
  KEY_JOB_PAUSED_AT,
  KEY_JOB_PAYLOAD,
  KEY_JOB_RESOURCE_KEY,
  KEY_JOB_RESULT,
  KEY_JOB_STARTED_AT,
  KEY_JOB_STATUS,
] as const satisfies (keyof Job)[];

export const KEY_LAUNCH_PHASE_BASE_ALLOCATION = 'allocation' satisfies keyof LaunchPhaseBase;
export const KEY_LAUNCH_PHASE_BASE_END_DATE = 'end_date' satisfies keyof LaunchPhaseBase;
export const KEY_LAUNCH_PHASE_BASE_SMD_REQUIRED = 'smd_required' satisfies keyof LaunchPhaseBase;
export const KEY_LAUNCH_PHASE_BASE_START_DATE = 'start_date' satisfies keyof LaunchPhaseBase;
export const KEY_LAUNCH_PHASE_BASE_SUBMIT_MODE = 'submit_mode' satisfies keyof LaunchPhaseBase;
export const KEY_LAUNCH_PHASE_BASE_SUPPORTED = 'supported' satisfies keyof LaunchPhaseBase;
export const KEY_LAUNCH_PHASE_BASE_SUPPORTED_ROLES = 'supported_roles' satisfies keyof LaunchPhaseBase;
export const KEY_LAUNCH_PHASE_BASE_TYPE = 'type' satisfies keyof LaunchPhaseBase;

export const KEYS_LAUNCH_PHASE_BASE = [
  KEY_LAUNCH_PHASE_BASE_ALLOCATION,
  KEY_LAUNCH_PHASE_BASE_END_DATE,
  KEY_LAUNCH_PHASE_BASE_SMD_REQUIRED,
  KEY_LAUNCH_PHASE_BASE_START_DATE,
  KEY_LAUNCH_PHASE_BASE_SUBMIT_MODE,
  KEY_LAUNCH_PHASE_BASE_SUPPORTED,
  KEY_LAUNCH_PHASE_BASE_SUPPORTED_ROLES,
  KEY_LAUNCH_PHASE_BASE_TYPE,
] as const satisfies (keyof LaunchPhaseBase)[];

export const KEY_LAUNCH_PHASES_BASE_GENERAL_AVAILABILITY = 'general_availability' satisfies keyof LaunchPhasesBase;
export const KEY_LAUNCH_PHASES_BASE_PHASES = 'phases' satisfies keyof LaunchPhasesBase;
export const KEY_LAUNCH_PHASES_BASE_TRADEMARK_CLAIMS = 'trademark_claims' satisfies keyof LaunchPhasesBase;

export const KEYS_LAUNCH_PHASES_BASE = [
  KEY_LAUNCH_PHASES_BASE_GENERAL_AVAILABILITY,
  KEY_LAUNCH_PHASES_BASE_PHASES,
  KEY_LAUNCH_PHASES_BASE_TRADEMARK_CLAIMS,
] as const satisfies (keyof LaunchPhasesBase)[];

export const KEY_LEGAL_PRIVACY_URL = 'privacy_url' satisfies keyof Legal;
export const KEY_LEGAL_TERMS_URL = 'terms_url' satisfies keyof Legal;

export const KEYS_LEGAL = [
  KEY_LEGAL_PRIVACY_URL,
  KEY_LEGAL_TERMS_URL,
] as const satisfies (keyof Legal)[];

export const KEY_LEGAL_REQUIREMENT_BASE_KEY = 'key' satisfies keyof LegalRequirementBase;
export const KEY_LEGAL_REQUIREMENT_BASE_OPERATIONS = 'operations' satisfies keyof LegalRequirementBase;
export const KEY_LEGAL_REQUIREMENT_BASE_TYPE = 'type' satisfies keyof LegalRequirementBase;
export const KEY_LEGAL_REQUIREMENT_BASE_URL = 'url' satisfies keyof LegalRequirementBase;

export const KEYS_LEGAL_REQUIREMENT_BASE = [
  KEY_LEGAL_REQUIREMENT_BASE_KEY,
  KEY_LEGAL_REQUIREMENT_BASE_OPERATIONS,
  KEY_LEGAL_REQUIREMENT_BASE_TYPE,
  KEY_LEGAL_REQUIREMENT_BASE_URL,
] as const satisfies (keyof LegalRequirementBase)[];

export const KEY_LIST_BRANDING_ASSETS_ASSETS = 'assets' satisfies keyof ListBrandingAssets;

export const KEYS_LIST_BRANDING_ASSETS = [
  KEY_LIST_BRANDING_ASSETS_ASSETS,
] as const satisfies (keyof ListBrandingAssets)[];

export const KEY_LIST_VANITY_NAMESERVER_SETS_RES_PAGINATION = 'pagination' satisfies keyof ListVanityNameserverSetsRes;
export const KEY_LIST_VANITY_NAMESERVER_SETS_RES_RESULTS = 'results' satisfies keyof ListVanityNameserverSetsRes;

export const KEYS_LIST_VANITY_NAMESERVER_SETS_RES = [
  KEY_LIST_VANITY_NAMESERVER_SETS_RES_PAGINATION,
  KEY_LIST_VANITY_NAMESERVER_SETS_RES_RESULTS,
] as const satisfies (keyof ListVanityNameserverSetsRes)[];

export const KEY_LIST_ZONES_REFERENCING_SET_RES_PAGINATION = 'pagination' satisfies keyof ListZonesReferencingSetRes;
export const KEY_LIST_ZONES_REFERENCING_SET_RES_RESULTS = 'results' satisfies keyof ListZonesReferencingSetRes;

export const KEYS_LIST_ZONES_REFERENCING_SET_RES = [
  KEY_LIST_ZONES_REFERENCING_SET_RES_PAGINATION,
  KEY_LIST_ZONES_REFERENCING_SET_RES_RESULTS,
] as const satisfies (keyof ListZonesReferencingSetRes)[];

export const KEY_LOCAL_PRESENCE_BASE_ELIGIBLE_COUNTRIES = 'eligible_countries' satisfies keyof LocalPresenceBase;
export const KEY_LOCAL_PRESENCE_BASE_EXEMPTIONS = 'exemptions' satisfies keyof LocalPresenceBase;
export const KEY_LOCAL_PRESENCE_BASE_REQUIRED = 'required' satisfies keyof LocalPresenceBase;
export const KEY_LOCAL_PRESENCE_BASE_REQUIREMENT = 'requirement' satisfies keyof LocalPresenceBase;
export const KEY_LOCAL_PRESENCE_BASE_TYPE = 'type' satisfies keyof LocalPresenceBase;

export const KEYS_LOCAL_PRESENCE_BASE = [
  KEY_LOCAL_PRESENCE_BASE_ELIGIBLE_COUNTRIES,
  KEY_LOCAL_PRESENCE_BASE_EXEMPTIONS,
  KEY_LOCAL_PRESENCE_BASE_REQUIRED,
  KEY_LOCAL_PRESENCE_BASE_REQUIREMENT,
  KEY_LOCAL_PRESENCE_BASE_TYPE,
] as const satisfies (keyof LocalPresenceBase)[];

export const KEY_LOGO_DARK = 'dark' satisfies keyof Logo;
export const KEY_LOGO_FAVICON = 'favicon' satisfies keyof Logo;
export const KEY_LOGO_ICON = 'icon' satisfies keyof Logo;
export const KEY_LOGO_LIGHT = 'light' satisfies keyof Logo;

export const KEYS_LOGO = [
  KEY_LOGO_DARK,
  KEY_LOGO_FAVICON,
  KEY_LOGO_ICON,
  KEY_LOGO_LIGHT,
] as const satisfies (keyof Logo)[];

export const KEY_MAIL_TEMPLATE_BLOCKS = 'blocks' satisfies keyof MailTemplate;
export const KEY_MAIL_TEMPLATE_CATEGORY = 'category' satisfies keyof MailTemplate;
export const KEY_MAIL_TEMPLATE_LABEL = 'label' satisfies keyof MailTemplate;
export const KEY_MAIL_TEMPLATE_LOCALES = 'locales' satisfies keyof MailTemplate;
export const KEY_MAIL_TEMPLATE_SUBJECT = 'subject' satisfies keyof MailTemplate;
export const KEY_MAIL_TEMPLATE_VARIABLES = 'variables' satisfies keyof MailTemplate;
export const KEY_MAIL_TEMPLATE_VERSION = 'version' satisfies keyof MailTemplate;

export const KEYS_MAIL_TEMPLATE = [
  KEY_MAIL_TEMPLATE_BLOCKS,
  KEY_MAIL_TEMPLATE_CATEGORY,
  KEY_MAIL_TEMPLATE_LABEL,
  KEY_MAIL_TEMPLATE_LOCALES,
  KEY_MAIL_TEMPLATE_SUBJECT,
  KEY_MAIL_TEMPLATE_VARIABLES,
  KEY_MAIL_TEMPLATE_VERSION,
] as const satisfies (keyof MailTemplate)[];

export const KEY_MAIL_TEMPLATE_BLOCK_DEFAULT = 'default' satisfies keyof MailTemplateBlock;
export const KEY_MAIL_TEMPLATE_BLOCK_LABEL = 'label' satisfies keyof MailTemplateBlock;
export const KEY_MAIL_TEMPLATE_BLOCK_MAX_LEN = 'max_len' satisfies keyof MailTemplateBlock;
export const KEY_MAIL_TEMPLATE_BLOCK_MULTILINE = 'multiline' satisfies keyof MailTemplateBlock;

export const KEYS_MAIL_TEMPLATE_BLOCK = [
  KEY_MAIL_TEMPLATE_BLOCK_DEFAULT,
  KEY_MAIL_TEMPLATE_BLOCK_LABEL,
  KEY_MAIL_TEMPLATE_BLOCK_MAX_LEN,
  KEY_MAIL_TEMPLATE_BLOCK_MULTILINE,
] as const satisfies (keyof MailTemplateBlock)[];

export const KEY_MAIL_TEMPLATE_VARIABLE_REQUIRED = 'required' satisfies keyof MailTemplateVariable;
export const KEY_MAIL_TEMPLATE_VARIABLE_SAMPLE = 'sample' satisfies keyof MailTemplateVariable;
export const KEY_MAIL_TEMPLATE_VARIABLE_TYPE = 'type' satisfies keyof MailTemplateVariable;

export const KEYS_MAIL_TEMPLATE_VARIABLE = [
  KEY_MAIL_TEMPLATE_VARIABLE_REQUIRED,
  KEY_MAIL_TEMPLATE_VARIABLE_SAMPLE,
  KEY_MAIL_TEMPLATE_VARIABLE_TYPE,
] as const satisfies (keyof MailTemplateVariable)[];

export const KEY_MARKETPLACE_NAME = 'name' satisfies keyof Marketplace;

export const KEYS_MARKETPLACE = [
  KEY_MARKETPLACE_NAME,
] as const satisfies (keyof Marketplace)[];

export const KEY_MARKETPLACE_DOMAIN_PURCHASE_DELIVERY_AUTH_CODE = 'auth_code' satisfies keyof MarketplaceDomainPurchaseDelivery;
export const KEY_MARKETPLACE_DOMAIN_PURCHASE_DELIVERY_AUTH_CODE_EXPIRES_ON = 'auth_code_expires_on' satisfies keyof MarketplaceDomainPurchaseDelivery;

export const KEYS_MARKETPLACE_DOMAIN_PURCHASE_DELIVERY = [
  KEY_MARKETPLACE_DOMAIN_PURCHASE_DELIVERY_AUTH_CODE,
  KEY_MARKETPLACE_DOMAIN_PURCHASE_DELIVERY_AUTH_CODE_EXPIRES_ON,
] as const satisfies (keyof MarketplaceDomainPurchaseDelivery)[];

export const KEY_MARKETPLACE_DOMAIN_PURCHASE_DETAIL_DOMAIN = 'domain' satisfies keyof MarketplaceDomainPurchaseDetail;
export const KEY_MARKETPLACE_DOMAIN_PURCHASE_DETAIL_MARKETPLACE = 'marketplace' satisfies keyof MarketplaceDomainPurchaseDetail;
export const KEY_MARKETPLACE_DOMAIN_PURCHASE_DETAIL_STAGE = 'stage' satisfies keyof MarketplaceDomainPurchaseDetail;

export const KEYS_MARKETPLACE_DOMAIN_PURCHASE_DETAIL = [
  KEY_MARKETPLACE_DOMAIN_PURCHASE_DETAIL_DOMAIN,
  KEY_MARKETPLACE_DOMAIN_PURCHASE_DETAIL_MARKETPLACE,
  KEY_MARKETPLACE_DOMAIN_PURCHASE_DETAIL_STAGE,
] as const satisfies (keyof MarketplaceDomainPurchaseDetail)[];

export const KEY_MARKETPLACE_DOMAIN_PURCHASE_ITEM_CREATE_DOMAIN = 'domain' satisfies keyof MarketplaceDomainPurchaseItemCreate;
export const KEY_MARKETPLACE_DOMAIN_PURCHASE_ITEM_CREATE_EXPECTED_PRICE = 'expected_price' satisfies keyof MarketplaceDomainPurchaseItemCreate;
export const KEY_MARKETPLACE_DOMAIN_PURCHASE_ITEM_CREATE_MARKETPLACE = 'marketplace' satisfies keyof MarketplaceDomainPurchaseItemCreate;
export const KEY_MARKETPLACE_DOMAIN_PURCHASE_ITEM_CREATE_TYPE = 'type' satisfies keyof MarketplaceDomainPurchaseItemCreate;

export const KEYS_MARKETPLACE_DOMAIN_PURCHASE_ITEM_CREATE = [
  KEY_MARKETPLACE_DOMAIN_PURCHASE_ITEM_CREATE_DOMAIN,
  KEY_MARKETPLACE_DOMAIN_PURCHASE_ITEM_CREATE_EXPECTED_PRICE,
  KEY_MARKETPLACE_DOMAIN_PURCHASE_ITEM_CREATE_MARKETPLACE,
  KEY_MARKETPLACE_DOMAIN_PURCHASE_ITEM_CREATE_TYPE,
] as const satisfies (keyof MarketplaceDomainPurchaseItemCreate)[];

export const KEY_MEMORY_FACT_CREATED_AT = 'created_at' satisfies keyof MemoryFact;
export const KEY_MEMORY_FACT_EXPIRES_AT = 'expires_at' satisfies keyof MemoryFact;
export const KEY_MEMORY_FACT_FACT_ID = 'fact_id' satisfies keyof MemoryFact;
export const KEY_MEMORY_FACT_KEY = 'key' satisfies keyof MemoryFact;
export const KEY_MEMORY_FACT_KIND = 'kind' satisfies keyof MemoryFact;
export const KEY_MEMORY_FACT_ORGANIZATION_ID = 'organization_id' satisfies keyof MemoryFact;
export const KEY_MEMORY_FACT_UPDATED_AT = 'updated_at' satisfies keyof MemoryFact;
export const KEY_MEMORY_FACT_VALUE = 'value' satisfies keyof MemoryFact;

export const KEYS_MEMORY_FACT = [
  KEY_MEMORY_FACT_CREATED_AT,
  KEY_MEMORY_FACT_EXPIRES_AT,
  KEY_MEMORY_FACT_FACT_ID,
  KEY_MEMORY_FACT_KEY,
  KEY_MEMORY_FACT_KIND,
  KEY_MEMORY_FACT_ORGANIZATION_ID,
  KEY_MEMORY_FACT_UPDATED_AT,
  KEY_MEMORY_FACT_VALUE,
] as const satisfies (keyof MemoryFact)[];

export const KEY_MEMORY_FACT_CREATE_REQUEST_KEY = 'key' satisfies keyof MemoryFactCreateRequest;
export const KEY_MEMORY_FACT_CREATE_REQUEST_KIND = 'kind' satisfies keyof MemoryFactCreateRequest;
export const KEY_MEMORY_FACT_CREATE_REQUEST_TTL_SECONDS = 'ttl_seconds' satisfies keyof MemoryFactCreateRequest;
export const KEY_MEMORY_FACT_CREATE_REQUEST_VALUE = 'value' satisfies keyof MemoryFactCreateRequest;

export const KEYS_MEMORY_FACT_CREATE_REQUEST = [
  KEY_MEMORY_FACT_CREATE_REQUEST_KEY,
  KEY_MEMORY_FACT_CREATE_REQUEST_KIND,
  KEY_MEMORY_FACT_CREATE_REQUEST_TTL_SECONDS,
  KEY_MEMORY_FACT_CREATE_REQUEST_VALUE,
] as const satisfies (keyof MemoryFactCreateRequest)[];

export const KEY_MEMORY_FACT_LIST_NEXT_CURSOR = 'next_cursor' satisfies keyof MemoryFactList;
export const KEY_MEMORY_FACT_LIST_RESULTS = 'results' satisfies keyof MemoryFactList;

export const KEYS_MEMORY_FACT_LIST = [
  KEY_MEMORY_FACT_LIST_NEXT_CURSOR,
  KEY_MEMORY_FACT_LIST_RESULTS,
] as const satisfies (keyof MemoryFactList)[];

export const KEY_MEMORY_FACT_PATCH_REQUEST_TTL_SECONDS = 'ttl_seconds' satisfies keyof MemoryFactPatchRequest;
export const KEY_MEMORY_FACT_PATCH_REQUEST_VALUE = 'value' satisfies keyof MemoryFactPatchRequest;

export const KEYS_MEMORY_FACT_PATCH_REQUEST = [
  KEY_MEMORY_FACT_PATCH_REQUEST_TTL_SECONDS,
  KEY_MEMORY_FACT_PATCH_REQUEST_VALUE,
] as const satisfies (keyof MemoryFactPatchRequest)[];

export const KEY_MESSAGE_CONTENT = 'content' satisfies keyof Message;
export const KEY_MESSAGE_CONVERSATION_ID = 'conversation_id' satisfies keyof Message;
export const KEY_MESSAGE_CREATED_AT = 'created_at' satisfies keyof Message;
export const KEY_MESSAGE_MESSAGE_ID = 'message_id' satisfies keyof Message;
export const KEY_MESSAGE_METADATA = 'metadata' satisfies keyof Message;
export const KEY_MESSAGE_ROLE = 'role' satisfies keyof Message;

export const KEYS_MESSAGE = [
  KEY_MESSAGE_CONTENT,
  KEY_MESSAGE_CONVERSATION_ID,
  KEY_MESSAGE_CREATED_AT,
  KEY_MESSAGE_MESSAGE_ID,
  KEY_MESSAGE_METADATA,
  KEY_MESSAGE_ROLE,
] as const satisfies (keyof Message)[];

export const KEY_MESSAGE_CREATE_REQUEST_CONTENT = 'content' satisfies keyof MessageCreateRequest;
export const KEY_MESSAGE_CREATE_REQUEST_METADATA = 'metadata' satisfies keyof MessageCreateRequest;
export const KEY_MESSAGE_CREATE_REQUEST_N8N_HISTORY_ID = 'n8n_history_id' satisfies keyof MessageCreateRequest;
export const KEY_MESSAGE_CREATE_REQUEST_ROLE = 'role' satisfies keyof MessageCreateRequest;

export const KEYS_MESSAGE_CREATE_REQUEST = [
  KEY_MESSAGE_CREATE_REQUEST_CONTENT,
  KEY_MESSAGE_CREATE_REQUEST_METADATA,
  KEY_MESSAGE_CREATE_REQUEST_N8N_HISTORY_ID,
  KEY_MESSAGE_CREATE_REQUEST_ROLE,
] as const satisfies (keyof MessageCreateRequest)[];

export const KEY_MESSAGE_LIST_PAGINATION = 'pagination' satisfies keyof MessageList;
export const KEY_MESSAGE_LIST_RESULTS = 'results' satisfies keyof MessageList;

export const KEYS_MESSAGE_LIST = [
  KEY_MESSAGE_LIST_PAGINATION,
  KEY_MESSAGE_LIST_RESULTS,
] as const satisfies (keyof MessageList)[];

export const KEY_MONIKER_CREDENTIAL_CREATE_CREDENTIALS = 'credentials' satisfies keyof MonikerCredentialCreate;
export const KEY_MONIKER_CREDENTIAL_CREATE_NAME = 'name' satisfies keyof MonikerCredentialCreate;
export const KEY_MONIKER_CREDENTIAL_CREATE_REGISTRAR = 'registrar' satisfies keyof MonikerCredentialCreate;

export const KEYS_MONIKER_CREDENTIAL_CREATE = [
  KEY_MONIKER_CREDENTIAL_CREATE_CREDENTIALS,
  KEY_MONIKER_CREDENTIAL_CREATE_NAME,
  KEY_MONIKER_CREDENTIAL_CREATE_REGISTRAR,
] as const satisfies (keyof MonikerCredentialCreate)[];

export const KEY_MONIKER_CREDENTIAL_UPDATE_CREDENTIALS = 'credentials' satisfies keyof MonikerCredentialUpdate;
export const KEY_MONIKER_CREDENTIAL_UPDATE_REGISTRAR = 'registrar' satisfies keyof MonikerCredentialUpdate;

export const KEYS_MONIKER_CREDENTIAL_UPDATE = [
  KEY_MONIKER_CREDENTIAL_UPDATE_CREDENTIALS,
  KEY_MONIKER_CREDENTIAL_UPDATE_REGISTRAR,
] as const satisfies (keyof MonikerCredentialUpdate)[];

export const KEY_MONIKER_CREDENTIALS_API_KEY = 'api_key' satisfies keyof MonikerCredentials;
export const KEY_MONIKER_CREDENTIALS_PASSWORD = 'password' satisfies keyof MonikerCredentials;

export const KEYS_MONIKER_CREDENTIALS = [
  KEY_MONIKER_CREDENTIALS_API_KEY,
  KEY_MONIKER_CREDENTIALS_PASSWORD,
] as const satisfies (keyof MonikerCredentials)[];

export const KEY_NAMESERVER_HOSTNAME = 'hostname' satisfies keyof Nameserver;
export const KEY_NAMESERVER_IP_ADDRESSES = 'ip_addresses' satisfies keyof Nameserver;

export const KEYS_NAMESERVER = [
  KEY_NAMESERVER_HOSTNAME,
  KEY_NAMESERVER_IP_ADDRESSES,
] as const satisfies (keyof Nameserver)[];

export const KEY_NIC_DIRECT_CREDENTIAL_CREATE_CREDENTIALS = 'credentials' satisfies keyof NicDirectCredentialCreate;
export const KEY_NIC_DIRECT_CREDENTIAL_CREATE_NAME = 'name' satisfies keyof NicDirectCredentialCreate;
export const KEY_NIC_DIRECT_CREDENTIAL_CREATE_REGISTRAR = 'registrar' satisfies keyof NicDirectCredentialCreate;

export const KEYS_NIC_DIRECT_CREDENTIAL_CREATE = [
  KEY_NIC_DIRECT_CREDENTIAL_CREATE_CREDENTIALS,
  KEY_NIC_DIRECT_CREDENTIAL_CREATE_NAME,
  KEY_NIC_DIRECT_CREDENTIAL_CREATE_REGISTRAR,
] as const satisfies (keyof NicDirectCredentialCreate)[];

export const KEY_NIC_DIRECT_CREDENTIAL_UPDATE_CREDENTIALS = 'credentials' satisfies keyof NicDirectCredentialUpdate;
export const KEY_NIC_DIRECT_CREDENTIAL_UPDATE_REGISTRAR = 'registrar' satisfies keyof NicDirectCredentialUpdate;

export const KEYS_NIC_DIRECT_CREDENTIAL_UPDATE = [
  KEY_NIC_DIRECT_CREDENTIAL_UPDATE_CREDENTIALS,
  KEY_NIC_DIRECT_CREDENTIAL_UPDATE_REGISTRAR,
] as const satisfies (keyof NicDirectCredentialUpdate)[];

export const KEY_NIC_DIRECT_CREDENTIALS_USER_ID = 'user_id' satisfies keyof NicDirectCredentials;

export const KEYS_NIC_DIRECT_CREDENTIALS = [
  KEY_NIC_DIRECT_CREDENTIALS_USER_ID,
] as const satisfies (keyof NicDirectCredentials)[];

export const KEY_NIC_MANAGER_CREDENTIAL_CREATE_CREDENTIALS = 'credentials' satisfies keyof NicManagerCredentialCreate;
export const KEY_NIC_MANAGER_CREDENTIAL_CREATE_NAME = 'name' satisfies keyof NicManagerCredentialCreate;
export const KEY_NIC_MANAGER_CREDENTIAL_CREATE_REGISTRAR = 'registrar' satisfies keyof NicManagerCredentialCreate;

export const KEYS_NIC_MANAGER_CREDENTIAL_CREATE = [
  KEY_NIC_MANAGER_CREDENTIAL_CREATE_CREDENTIALS,
  KEY_NIC_MANAGER_CREDENTIAL_CREATE_NAME,
  KEY_NIC_MANAGER_CREDENTIAL_CREATE_REGISTRAR,
] as const satisfies (keyof NicManagerCredentialCreate)[];

export const KEY_NIC_MANAGER_CREDENTIAL_UPDATE_CREDENTIALS = 'credentials' satisfies keyof NicManagerCredentialUpdate;
export const KEY_NIC_MANAGER_CREDENTIAL_UPDATE_REGISTRAR = 'registrar' satisfies keyof NicManagerCredentialUpdate;

export const KEYS_NIC_MANAGER_CREDENTIAL_UPDATE = [
  KEY_NIC_MANAGER_CREDENTIAL_UPDATE_CREDENTIALS,
  KEY_NIC_MANAGER_CREDENTIAL_UPDATE_REGISTRAR,
] as const satisfies (keyof NicManagerCredentialUpdate)[];

export const KEY_NIC_MANAGER_CREDENTIALS_OTP = 'otp' satisfies keyof NicManagerCredentials;
export const KEY_NIC_MANAGER_CREDENTIALS_PASSWORD = 'password' satisfies keyof NicManagerCredentials;
export const KEY_NIC_MANAGER_CREDENTIALS_USERNAME = 'username' satisfies keyof NicManagerCredentials;

export const KEYS_NIC_MANAGER_CREDENTIALS = [
  KEY_NIC_MANAGER_CREDENTIALS_OTP,
  KEY_NIC_MANAGER_CREDENTIALS_PASSWORD,
  KEY_NIC_MANAGER_CREDENTIALS_USERNAME,
] as const satisfies (keyof NicManagerCredentials)[];

export const KEY_NOR_ID_DECLARATION_CONFIRM_REQUEST_ACCEPT_NAME = 'accept_name' satisfies keyof NorIdDeclarationConfirmRequest;

export const KEYS_NOR_ID_DECLARATION_CONFIRM_REQUEST = [
  KEY_NOR_ID_DECLARATION_CONFIRM_REQUEST_ACCEPT_NAME,
] as const satisfies (keyof NorIdDeclarationConfirmRequest)[];

export const KEY_NOR_ID_DECLARATION_DECLARATION_CONTRACT_TEXT = 'declaration_contract_text' satisfies keyof NorIdDeclaration;
export const KEY_NOR_ID_DECLARATION_DECLARATION_HEADER = 'declaration_header' satisfies keyof NorIdDeclaration;
export const KEY_NOR_ID_DECLARATION_DECLARATION_INTRODUCTION = 'declaration_introduction' satisfies keyof NorIdDeclaration;
export const KEY_NOR_ID_DECLARATION_DECLARATION_VERSION = 'declaration_version' satisfies keyof NorIdDeclaration;
export const KEY_NOR_ID_DECLARATION_DOMAIN_NAME = 'domain_name' satisfies keyof NorIdDeclaration;
export const KEY_NOR_ID_DECLARATION_EXPIRES_ON = 'expires_on' satisfies keyof NorIdDeclaration;
export const KEY_NOR_ID_DECLARATION_IDENTITY_TYPE = 'identity_type' satisfies keyof NorIdDeclaration;
export const KEY_NOR_ID_DECLARATION_IDENTITY_VALUE = 'identity_value' satisfies keyof NorIdDeclaration;
export const KEY_NOR_ID_DECLARATION_ORGANIZATION_ID = 'organization_id' satisfies keyof NorIdDeclaration;
export const KEY_NOR_ID_DECLARATION_PURPOSE = 'purpose' satisfies keyof NorIdDeclaration;
export const KEY_NOR_ID_DECLARATION_STATUS = 'status' satisfies keyof NorIdDeclaration;
export const KEY_NOR_ID_DECLARATION_SUBSCRIBER_NAME = 'subscriber_name' satisfies keyof NorIdDeclaration;

export const KEYS_NOR_ID_DECLARATION = [
  KEY_NOR_ID_DECLARATION_DECLARATION_CONTRACT_TEXT,
  KEY_NOR_ID_DECLARATION_DECLARATION_HEADER,
  KEY_NOR_ID_DECLARATION_DECLARATION_INTRODUCTION,
  KEY_NOR_ID_DECLARATION_DECLARATION_VERSION,
  KEY_NOR_ID_DECLARATION_DOMAIN_NAME,
  KEY_NOR_ID_DECLARATION_EXPIRES_ON,
  KEY_NOR_ID_DECLARATION_IDENTITY_TYPE,
  KEY_NOR_ID_DECLARATION_IDENTITY_VALUE,
  KEY_NOR_ID_DECLARATION_ORGANIZATION_ID,
  KEY_NOR_ID_DECLARATION_PURPOSE,
  KEY_NOR_ID_DECLARATION_STATUS,
  KEY_NOR_ID_DECLARATION_SUBSCRIBER_NAME,
] as const satisfies (keyof NorIdDeclaration)[];

export const KEY_NOR_ID_RESELLER_DECLARATION_REQUEST_ACCEPT_DATE = 'accept_date' satisfies keyof NorIdResellerDeclarationRequest;
export const KEY_NOR_ID_RESELLER_DECLARATION_REQUEST_ACCEPT_NAME = 'accept_name' satisfies keyof NorIdResellerDeclarationRequest;

export const KEYS_NOR_ID_RESELLER_DECLARATION_REQUEST = [
  KEY_NOR_ID_RESELLER_DECLARATION_REQUEST_ACCEPT_DATE,
  KEY_NOR_ID_RESELLER_DECLARATION_REQUEST_ACCEPT_NAME,
] as const satisfies (keyof NorIdResellerDeclarationRequest)[];

export const KEY_OBJECT_CUSTOM_FIELD_CHANGE_RESULT_CHANGED = 'changed' satisfies keyof ObjectCustomFieldChangeResult;
export const KEY_OBJECT_CUSTOM_FIELD_CHANGE_RESULT_NAME = 'name' satisfies keyof ObjectCustomFieldChangeResult;
export const KEY_OBJECT_CUSTOM_FIELD_CHANGE_RESULT_OBJECT_ID = 'object_id' satisfies keyof ObjectCustomFieldChangeResult;

export const KEYS_OBJECT_CUSTOM_FIELD_CHANGE_RESULT = [
  KEY_OBJECT_CUSTOM_FIELD_CHANGE_RESULT_CHANGED,
  KEY_OBJECT_CUSTOM_FIELD_CHANGE_RESULT_NAME,
  KEY_OBJECT_CUSTOM_FIELD_CHANGE_RESULT_OBJECT_ID,
] as const satisfies (keyof ObjectCustomFieldChangeResult)[];

export const KEY_OBJECT_CUSTOM_FIELD_CONFIG = 'config' satisfies keyof ObjectCustomField;
export const KEY_OBJECT_CUSTOM_FIELD_CUSTOM_FIELD_ID = 'custom_field_id' satisfies keyof ObjectCustomField;
export const KEY_OBJECT_CUSTOM_FIELD_INHERITED = 'inherited' satisfies keyof ObjectCustomField;
export const KEY_OBJECT_CUSTOM_FIELD_KEY = 'key' satisfies keyof ObjectCustomField;
export const KEY_OBJECT_CUSTOM_FIELD_LABEL = 'label' satisfies keyof ObjectCustomField;
export const KEY_OBJECT_CUSTOM_FIELD_PRIORITY = 'priority' satisfies keyof ObjectCustomField;
export const KEY_OBJECT_CUSTOM_FIELD_REQUIRED = 'required' satisfies keyof ObjectCustomField;
export const KEY_OBJECT_CUSTOM_FIELD_TYPE = 'type' satisfies keyof ObjectCustomField;
export const KEY_OBJECT_CUSTOM_FIELD_VALUE = 'value' satisfies keyof ObjectCustomField;
export const KEY_OBJECT_CUSTOM_FIELD_VISIBLE = 'visible' satisfies keyof ObjectCustomField;

export const KEYS_OBJECT_CUSTOM_FIELD = [
  KEY_OBJECT_CUSTOM_FIELD_CONFIG,
  KEY_OBJECT_CUSTOM_FIELD_CUSTOM_FIELD_ID,
  KEY_OBJECT_CUSTOM_FIELD_INHERITED,
  KEY_OBJECT_CUSTOM_FIELD_KEY,
  KEY_OBJECT_CUSTOM_FIELD_LABEL,
  KEY_OBJECT_CUSTOM_FIELD_PRIORITY,
  KEY_OBJECT_CUSTOM_FIELD_REQUIRED,
  KEY_OBJECT_CUSTOM_FIELD_TYPE,
  KEY_OBJECT_CUSTOM_FIELD_VALUE,
  KEY_OBJECT_CUSTOM_FIELD_VISIBLE,
] as const satisfies (keyof ObjectCustomField)[];

export const KEY_OBJECT_LOG_ACTION = 'action' satisfies keyof ObjectLog;
export const KEY_OBJECT_LOG_CHANGES = 'changes' satisfies keyof ObjectLog;
export const KEY_OBJECT_LOG_CREATED_ON = 'created_on' satisfies keyof ObjectLog;
export const KEY_OBJECT_LOG_DETAILS = 'details' satisfies keyof ObjectLog;
export const KEY_OBJECT_LOG_OBJECT_ID = 'object_id' satisfies keyof ObjectLog;
export const KEY_OBJECT_LOG_OBJECT_LOG_ID = 'object_log_id' satisfies keyof ObjectLog;
export const KEY_OBJECT_LOG_OBJECT_TYPE = 'object_type' satisfies keyof ObjectLog;
export const KEY_OBJECT_LOG_PERFORMED_BY_ID = 'performed_by_id' satisfies keyof ObjectLog;
export const KEY_OBJECT_LOG_PERFORMED_BY_TYPE = 'performed_by_type' satisfies keyof ObjectLog;
export const KEY_OBJECT_LOG_SERVER_REQUEST_ID = 'server_request_id' satisfies keyof ObjectLog;

export const KEYS_OBJECT_LOG = [
  KEY_OBJECT_LOG_ACTION,
  KEY_OBJECT_LOG_CHANGES,
  KEY_OBJECT_LOG_CREATED_ON,
  KEY_OBJECT_LOG_DETAILS,
  KEY_OBJECT_LOG_OBJECT_ID,
  KEY_OBJECT_LOG_OBJECT_LOG_ID,
  KEY_OBJECT_LOG_OBJECT_TYPE,
  KEY_OBJECT_LOG_PERFORMED_BY_ID,
  KEY_OBJECT_LOG_PERFORMED_BY_TYPE,
  KEY_OBJECT_LOG_SERVER_REQUEST_ID,
] as const satisfies (keyof ObjectLog)[];

export const KEY_OBJECT_LOG_CHANGE_FIELD = 'field' satisfies keyof ObjectLogChange;
export const KEY_OBJECT_LOG_CHANGE_NEW_VALUE = 'new_value' satisfies keyof ObjectLogChange;
export const KEY_OBJECT_LOG_CHANGE_OLD_VALUE = 'old_value' satisfies keyof ObjectLogChange;

export const KEYS_OBJECT_LOG_CHANGE = [
  KEY_OBJECT_LOG_CHANGE_FIELD,
  KEY_OBJECT_LOG_CHANGE_NEW_VALUE,
  KEY_OBJECT_LOG_CHANGE_OLD_VALUE,
] as const satisfies (keyof ObjectLogChange)[];

export const KEY_OBJECT_TAG_CHANGES_ADD = 'add' satisfies keyof ObjectTagChanges;
export const KEY_OBJECT_TAG_CHANGES_REMOVE = 'remove' satisfies keyof ObjectTagChanges;

export const KEYS_OBJECT_TAG_CHANGES = [
  KEY_OBJECT_TAG_CHANGES_ADD,
  KEY_OBJECT_TAG_CHANGES_REMOVE,
] as const satisfies (keyof ObjectTagChanges)[];

export const KEY_OBJECT_TAG_CHANGES_RESPONSE_ADDED = 'added' satisfies keyof ObjectTagChangesResponse;
export const KEY_OBJECT_TAG_CHANGES_RESPONSE_REMOVED = 'removed' satisfies keyof ObjectTagChangesResponse;
export const KEY_OBJECT_TAG_CHANGES_RESPONSE_UNRESOLVED = 'unresolved' satisfies keyof ObjectTagChangesResponse;

export const KEYS_OBJECT_TAG_CHANGES_RESPONSE = [
  KEY_OBJECT_TAG_CHANGES_RESPONSE_ADDED,
  KEY_OBJECT_TAG_CHANGES_RESPONSE_REMOVED,
  KEY_OBJECT_TAG_CHANGES_RESPONSE_UNRESOLVED,
] as const satisfies (keyof ObjectTagChangesResponse)[];

export const KEY_OPEN_SRS_CREDENTIAL_CREATE_CREDENTIALS = 'credentials' satisfies keyof OpenSrsCredentialCreate;
export const KEY_OPEN_SRS_CREDENTIAL_CREATE_NAME = 'name' satisfies keyof OpenSrsCredentialCreate;
export const KEY_OPEN_SRS_CREDENTIAL_CREATE_REGISTRAR = 'registrar' satisfies keyof OpenSrsCredentialCreate;

export const KEYS_OPEN_SRS_CREDENTIAL_CREATE = [
  KEY_OPEN_SRS_CREDENTIAL_CREATE_CREDENTIALS,
  KEY_OPEN_SRS_CREDENTIAL_CREATE_NAME,
  KEY_OPEN_SRS_CREDENTIAL_CREATE_REGISTRAR,
] as const satisfies (keyof OpenSrsCredentialCreate)[];

export const KEY_OPEN_SRS_CREDENTIAL_UPDATE_CREDENTIALS = 'credentials' satisfies keyof OpenSrsCredentialUpdate;
export const KEY_OPEN_SRS_CREDENTIAL_UPDATE_REGISTRAR = 'registrar' satisfies keyof OpenSrsCredentialUpdate;

export const KEYS_OPEN_SRS_CREDENTIAL_UPDATE = [
  KEY_OPEN_SRS_CREDENTIAL_UPDATE_CREDENTIALS,
  KEY_OPEN_SRS_CREDENTIAL_UPDATE_REGISTRAR,
] as const satisfies (keyof OpenSrsCredentialUpdate)[];

export const KEY_OPEN_SRS_CREDENTIALS_API_KEY = 'api_key' satisfies keyof OpenSrsCredentials;
export const KEY_OPEN_SRS_CREDENTIALS_API_URL = 'api_url' satisfies keyof OpenSrsCredentials;
export const KEY_OPEN_SRS_CREDENTIALS_USERNAME = 'username' satisfies keyof OpenSrsCredentials;

export const KEYS_OPEN_SRS_CREDENTIALS = [
  KEY_OPEN_SRS_CREDENTIALS_API_KEY,
  KEY_OPEN_SRS_CREDENTIALS_API_URL,
  KEY_OPEN_SRS_CREDENTIALS_USERNAME,
] as const satisfies (keyof OpenSrsCredentials)[];

export const KEY_OPENPROVIDER_CREDENTIAL_CREATE_CREDENTIALS = 'credentials' satisfies keyof OpenproviderCredentialCreate;
export const KEY_OPENPROVIDER_CREDENTIAL_CREATE_NAME = 'name' satisfies keyof OpenproviderCredentialCreate;
export const KEY_OPENPROVIDER_CREDENTIAL_CREATE_REGISTRAR = 'registrar' satisfies keyof OpenproviderCredentialCreate;

export const KEYS_OPENPROVIDER_CREDENTIAL_CREATE = [
  KEY_OPENPROVIDER_CREDENTIAL_CREATE_CREDENTIALS,
  KEY_OPENPROVIDER_CREDENTIAL_CREATE_NAME,
  KEY_OPENPROVIDER_CREDENTIAL_CREATE_REGISTRAR,
] as const satisfies (keyof OpenproviderCredentialCreate)[];

export const KEY_OPENPROVIDER_CREDENTIAL_UPDATE_CREDENTIALS = 'credentials' satisfies keyof OpenproviderCredentialUpdate;
export const KEY_OPENPROVIDER_CREDENTIAL_UPDATE_REGISTRAR = 'registrar' satisfies keyof OpenproviderCredentialUpdate;

export const KEYS_OPENPROVIDER_CREDENTIAL_UPDATE = [
  KEY_OPENPROVIDER_CREDENTIAL_UPDATE_CREDENTIALS,
  KEY_OPENPROVIDER_CREDENTIAL_UPDATE_REGISTRAR,
] as const satisfies (keyof OpenproviderCredentialUpdate)[];

export const KEY_OPENPROVIDER_CREDENTIALS_PASSWORD = 'password' satisfies keyof OpenproviderCredentials;
export const KEY_OPENPROVIDER_CREDENTIALS_USERNAME = 'username' satisfies keyof OpenproviderCredentials;

export const KEYS_OPENPROVIDER_CREDENTIALS = [
  KEY_OPENPROVIDER_CREDENTIALS_PASSWORD,
  KEY_OPENPROVIDER_CREDENTIALS_USERNAME,
] as const satisfies (keyof OpenproviderCredentials)[];

export const KEY_OPUS_DNS_CREDENTIAL_CREATE_CREDENTIALS = 'credentials' satisfies keyof OpusDnsCredentialCreate;
export const KEY_OPUS_DNS_CREDENTIAL_CREATE_NAME = 'name' satisfies keyof OpusDnsCredentialCreate;
export const KEY_OPUS_DNS_CREDENTIAL_CREATE_REGISTRAR = 'registrar' satisfies keyof OpusDnsCredentialCreate;

export const KEYS_OPUS_DNS_CREDENTIAL_CREATE = [
  KEY_OPUS_DNS_CREDENTIAL_CREATE_CREDENTIALS,
  KEY_OPUS_DNS_CREDENTIAL_CREATE_NAME,
  KEY_OPUS_DNS_CREDENTIAL_CREATE_REGISTRAR,
] as const satisfies (keyof OpusDnsCredentialCreate)[];

export const KEY_OPUS_DNS_CREDENTIAL_UPDATE_CREDENTIALS = 'credentials' satisfies keyof OpusDnsCredentialUpdate;
export const KEY_OPUS_DNS_CREDENTIAL_UPDATE_REGISTRAR = 'registrar' satisfies keyof OpusDnsCredentialUpdate;

export const KEYS_OPUS_DNS_CREDENTIAL_UPDATE = [
  KEY_OPUS_DNS_CREDENTIAL_UPDATE_CREDENTIALS,
  KEY_OPUS_DNS_CREDENTIAL_UPDATE_REGISTRAR,
] as const satisfies (keyof OpusDnsCredentialUpdate)[];

export const KEY_OPUS_DNS_CREDENTIALS_API_KEY = 'api_key' satisfies keyof OpusDnsCredentials;

export const KEYS_OPUS_DNS_CREDENTIALS = [
  KEY_OPUS_DNS_CREDENTIALS_API_KEY,
] as const satisfies (keyof OpusDnsCredentials)[];

export const KEY_ORDER_CREATE_IDEMPOTENCY_KEY = 'idempotency_key' satisfies keyof OrderCreate;
export const KEY_ORDER_CREATE_ITEMS = 'items' satisfies keyof OrderCreate;

export const KEYS_ORDER_CREATE = [
  KEY_ORDER_CREATE_IDEMPOTENCY_KEY,
  KEY_ORDER_CREATE_ITEMS,
] as const satisfies (keyof OrderCreate)[];

export const KEY_ORDER_ITEM_DELIVERY_MARKETPLACE_DOMAIN_PURCHASE = 'marketplace_domain_purchase' satisfies keyof OrderItemDelivery;
export const KEY_ORDER_ITEM_DELIVERY_TYPE = 'type' satisfies keyof OrderItemDelivery;

export const KEYS_ORDER_ITEM_DELIVERY = [
  KEY_ORDER_ITEM_DELIVERY_MARKETPLACE_DOMAIN_PURCHASE,
  KEY_ORDER_ITEM_DELIVERY_TYPE,
] as const satisfies (keyof OrderItemDelivery)[];

export const KEY_ORDER_ITEM_REFUSAL_DOMAIN = 'domain' satisfies keyof OrderItemRefusal;
export const KEY_ORDER_ITEM_REFUSAL_ERROR = 'error' satisfies keyof OrderItemRefusal;
export const KEY_ORDER_ITEM_REFUSAL_INDEX = 'index' satisfies keyof OrderItemRefusal;
export const KEY_ORDER_ITEM_REFUSAL_TYPE = 'type' satisfies keyof OrderItemRefusal;

export const KEYS_ORDER_ITEM_REFUSAL = [
  KEY_ORDER_ITEM_REFUSAL_DOMAIN,
  KEY_ORDER_ITEM_REFUSAL_ERROR,
  KEY_ORDER_ITEM_REFUSAL_INDEX,
  KEY_ORDER_ITEM_REFUSAL_TYPE,
] as const satisfies (keyof OrderItemRefusal)[];

export const KEY_ORDER_ITEM_CURRENCY = 'currency' satisfies keyof OrderItem;
export const KEY_ORDER_ITEM_DELIVERY_AVAILABLE = 'delivery_available' satisfies keyof OrderItem;
export const KEY_ORDER_ITEM_DOMAIN_PRE_REGISTRATION = 'domain_pre_registration' satisfies keyof OrderItem;
export const KEY_ORDER_ITEM_ITEM_ID = 'item_id' satisfies keyof OrderItem;
export const KEY_ORDER_ITEM_MARKETPLACE_DOMAIN_PURCHASE = 'marketplace_domain_purchase' satisfies keyof OrderItem;
export const KEY_ORDER_ITEM_PRICE = 'price' satisfies keyof OrderItem;
export const KEY_ORDER_ITEM_REASON = 'reason' satisfies keyof OrderItem;
export const KEY_ORDER_ITEM_STATUS = 'status' satisfies keyof OrderItem;
export const KEY_ORDER_ITEM_TYPE = 'type' satisfies keyof OrderItem;

export const KEYS_ORDER_ITEM = [
  KEY_ORDER_ITEM_CURRENCY,
  KEY_ORDER_ITEM_DELIVERY_AVAILABLE,
  KEY_ORDER_ITEM_DOMAIN_PRE_REGISTRATION,
  KEY_ORDER_ITEM_ITEM_ID,
  KEY_ORDER_ITEM_MARKETPLACE_DOMAIN_PURCHASE,
  KEY_ORDER_ITEM_PRICE,
  KEY_ORDER_ITEM_REASON,
  KEY_ORDER_ITEM_STATUS,
  KEY_ORDER_ITEM_TYPE,
] as const satisfies (keyof OrderItem)[];

export const KEY_ORDER_PROBLEM_CODE = 'code' satisfies keyof OrderProblem;
export const KEY_ORDER_PROBLEM_DETAIL = 'detail' satisfies keyof OrderProblem;
export const KEY_ORDER_PROBLEM_STATUS = 'status' satisfies keyof OrderProblem;
export const KEY_ORDER_PROBLEM_TITLE = 'title' satisfies keyof OrderProblem;

export const KEYS_ORDER_PROBLEM = [
  KEY_ORDER_PROBLEM_CODE,
  KEY_ORDER_PROBLEM_DETAIL,
  KEY_ORDER_PROBLEM_STATUS,
  KEY_ORDER_PROBLEM_TITLE,
] as const satisfies (keyof OrderProblem)[];

export const KEY_ORDER_CREATED_ON = 'created_on' satisfies keyof Order;
export const KEY_ORDER_CURRENCY = 'currency' satisfies keyof Order;
export const KEY_ORDER_ITEMS = 'items' satisfies keyof Order;
export const KEY_ORDER_ORDER_ID = 'order_id' satisfies keyof Order;
export const KEY_ORDER_REFUSED = 'refused' satisfies keyof Order;
export const KEY_ORDER_STATUS = 'status' satisfies keyof Order;
export const KEY_ORDER_TOTAL_PRICE = 'total_price' satisfies keyof Order;
export const KEY_ORDER_UPDATED_ON = 'updated_on' satisfies keyof Order;

export const KEYS_ORDER = [
  KEY_ORDER_CREATED_ON,
  KEY_ORDER_CURRENCY,
  KEY_ORDER_ITEMS,
  KEY_ORDER_ORDER_ID,
  KEY_ORDER_REFUSED,
  KEY_ORDER_STATUS,
  KEY_ORDER_TOTAL_PRICE,
  KEY_ORDER_UPDATED_ON,
] as const satisfies (keyof Order)[];

export const KEY_ORGANIZATION_ADDRESS_1 = 'address_1' satisfies keyof Organization;
export const KEY_ORGANIZATION_ADDRESS_2 = 'address_2' satisfies keyof Organization;
export const KEY_ORGANIZATION_ATTRIBUTES = 'attributes' satisfies keyof Organization;
export const KEY_ORGANIZATION_BILLING_MODE = 'billing_mode' satisfies keyof Organization;
export const KEY_ORGANIZATION_BUSINESS_NUMBER = 'business_number' satisfies keyof Organization;
export const KEY_ORGANIZATION_CITY = 'city' satisfies keyof Organization;
export const KEY_ORGANIZATION_COUNTRY_CODE = 'country_code' satisfies keyof Organization;
export const KEY_ORGANIZATION_CREATED_ON = 'created_on' satisfies keyof Organization;
export const KEY_ORGANIZATION_CURRENCY = 'currency' satisfies keyof Organization;
export const KEY_ORGANIZATION_DEFAULT_LOCALE = 'default_locale' satisfies keyof Organization;
export const KEY_ORGANIZATION_DELETED_ON = 'deleted_on' satisfies keyof Organization;
export const KEY_ORGANIZATION_KEYCLOAK_ORGANIZATION_ID = 'keycloak_organization_id' satisfies keyof Organization;
export const KEY_ORGANIZATION_NAME = 'name' satisfies keyof Organization;
export const KEY_ORGANIZATION_ORGANIZATION_ID = 'organization_id' satisfies keyof Organization;
export const KEY_ORGANIZATION_PARENT_ORGANIZATION_ID = 'parent_organization_id' satisfies keyof Organization;
export const KEY_ORGANIZATION_POSTAL_CODE = 'postal_code' satisfies keyof Organization;
export const KEY_ORGANIZATION_STATE = 'state' satisfies keyof Organization;
export const KEY_ORGANIZATION_STATUS = 'status' satisfies keyof Organization;
export const KEY_ORGANIZATION_TAX_ID = 'tax_id' satisfies keyof Organization;
export const KEY_ORGANIZATION_TAX_ID_TYPE = 'tax_id_type' satisfies keyof Organization;
export const KEY_ORGANIZATION_USERS = 'users' satisfies keyof Organization;

export const KEYS_ORGANIZATION = [
  KEY_ORGANIZATION_ADDRESS_1,
  KEY_ORGANIZATION_ADDRESS_2,
  KEY_ORGANIZATION_ATTRIBUTES,
  KEY_ORGANIZATION_BILLING_MODE,
  KEY_ORGANIZATION_BUSINESS_NUMBER,
  KEY_ORGANIZATION_CITY,
  KEY_ORGANIZATION_COUNTRY_CODE,
  KEY_ORGANIZATION_CREATED_ON,
  KEY_ORGANIZATION_CURRENCY,
  KEY_ORGANIZATION_DEFAULT_LOCALE,
  KEY_ORGANIZATION_DELETED_ON,
  KEY_ORGANIZATION_KEYCLOAK_ORGANIZATION_ID,
  KEY_ORGANIZATION_NAME,
  KEY_ORGANIZATION_ORGANIZATION_ID,
  KEY_ORGANIZATION_PARENT_ORGANIZATION_ID,
  KEY_ORGANIZATION_POSTAL_CODE,
  KEY_ORGANIZATION_STATE,
  KEY_ORGANIZATION_STATUS,
  KEY_ORGANIZATION_TAX_ID,
  KEY_ORGANIZATION_TAX_ID_TYPE,
  KEY_ORGANIZATION_USERS,
] as const satisfies (keyof Organization)[];

export const KEY_ORGANIZATION_ACCESS_OWN_ORGANIZATION = 'own_organization' satisfies keyof OrganizationAccess;
export const KEY_ORGANIZATION_ACCESS_SUB_ORGANIZATIONS = 'sub_organizations' satisfies keyof OrganizationAccess;

export const KEYS_ORGANIZATION_ACCESS = [
  KEY_ORGANIZATION_ACCESS_OWN_ORGANIZATION,
  KEY_ORGANIZATION_ACCESS_SUB_ORGANIZATIONS,
] as const satisfies (keyof OrganizationAccess)[];

export const KEY_ORGANIZATION_ATTRIBUTE_CREATED_ON = 'created_on' satisfies keyof OrganizationAttribute;
export const KEY_ORGANIZATION_ATTRIBUTE_KEY = 'key' satisfies keyof OrganizationAttribute;
export const KEY_ORGANIZATION_ATTRIBUTE_ORGANIZATION_ATTRIBUTE_ID = 'organization_attribute_id' satisfies keyof OrganizationAttribute;
export const KEY_ORGANIZATION_ATTRIBUTE_PRIVATE = 'private' satisfies keyof OrganizationAttribute;
export const KEY_ORGANIZATION_ATTRIBUTE_PROTECTED = 'protected' satisfies keyof OrganizationAttribute;
export const KEY_ORGANIZATION_ATTRIBUTE_UPDATED_ON = 'updated_on' satisfies keyof OrganizationAttribute;
export const KEY_ORGANIZATION_ATTRIBUTE_VALUE = 'value' satisfies keyof OrganizationAttribute;

export const KEYS_ORGANIZATION_ATTRIBUTE = [
  KEY_ORGANIZATION_ATTRIBUTE_CREATED_ON,
  KEY_ORGANIZATION_ATTRIBUTE_KEY,
  KEY_ORGANIZATION_ATTRIBUTE_ORGANIZATION_ATTRIBUTE_ID,
  KEY_ORGANIZATION_ATTRIBUTE_PRIVATE,
  KEY_ORGANIZATION_ATTRIBUTE_PROTECTED,
  KEY_ORGANIZATION_ATTRIBUTE_UPDATED_ON,
  KEY_ORGANIZATION_ATTRIBUTE_VALUE,
] as const satisfies (keyof OrganizationAttribute)[];

export const KEY_ORGANIZATION_ATTRIBUTE_CREATE_KEY = 'key' satisfies keyof OrganizationAttributeCreate;
export const KEY_ORGANIZATION_ATTRIBUTE_CREATE_PRIVATE = 'private' satisfies keyof OrganizationAttributeCreate;
export const KEY_ORGANIZATION_ATTRIBUTE_CREATE_PROTECTED = 'protected' satisfies keyof OrganizationAttributeCreate;
export const KEY_ORGANIZATION_ATTRIBUTE_CREATE_VALUE = 'value' satisfies keyof OrganizationAttributeCreate;

export const KEYS_ORGANIZATION_ATTRIBUTE_CREATE = [
  KEY_ORGANIZATION_ATTRIBUTE_CREATE_KEY,
  KEY_ORGANIZATION_ATTRIBUTE_CREATE_PRIVATE,
  KEY_ORGANIZATION_ATTRIBUTE_CREATE_PROTECTED,
  KEY_ORGANIZATION_ATTRIBUTE_CREATE_VALUE,
] as const satisfies (keyof OrganizationAttributeCreate)[];

export const KEY_ORGANIZATION_ATTRIBUTE_RESPONSE_CREATED_ON = 'created_on' satisfies keyof OrganizationAttributeResponse;
export const KEY_ORGANIZATION_ATTRIBUTE_RESPONSE_KEY = 'key' satisfies keyof OrganizationAttributeResponse;
export const KEY_ORGANIZATION_ATTRIBUTE_RESPONSE_ORGANIZATION_ATTRIBUTE_ID = 'organization_attribute_id' satisfies keyof OrganizationAttributeResponse;
export const KEY_ORGANIZATION_ATTRIBUTE_RESPONSE_PROTECTED = 'protected' satisfies keyof OrganizationAttributeResponse;
export const KEY_ORGANIZATION_ATTRIBUTE_RESPONSE_UPDATED_ON = 'updated_on' satisfies keyof OrganizationAttributeResponse;
export const KEY_ORGANIZATION_ATTRIBUTE_RESPONSE_VALUE = 'value' satisfies keyof OrganizationAttributeResponse;

export const KEYS_ORGANIZATION_ATTRIBUTE_RESPONSE = [
  KEY_ORGANIZATION_ATTRIBUTE_RESPONSE_CREATED_ON,
  KEY_ORGANIZATION_ATTRIBUTE_RESPONSE_KEY,
  KEY_ORGANIZATION_ATTRIBUTE_RESPONSE_ORGANIZATION_ATTRIBUTE_ID,
  KEY_ORGANIZATION_ATTRIBUTE_RESPONSE_PROTECTED,
  KEY_ORGANIZATION_ATTRIBUTE_RESPONSE_UPDATED_ON,
  KEY_ORGANIZATION_ATTRIBUTE_RESPONSE_VALUE,
] as const satisfies (keyof OrganizationAttributeResponse)[];

export const KEY_ORGANIZATION_ATTRIBUTE_UPDATE_KEY = 'key' satisfies keyof OrganizationAttributeUpdate;
export const KEY_ORGANIZATION_ATTRIBUTE_UPDATE_PRIVATE = 'private' satisfies keyof OrganizationAttributeUpdate;
export const KEY_ORGANIZATION_ATTRIBUTE_UPDATE_PROTECTED = 'protected' satisfies keyof OrganizationAttributeUpdate;
export const KEY_ORGANIZATION_ATTRIBUTE_UPDATE_VALUE = 'value' satisfies keyof OrganizationAttributeUpdate;

export const KEYS_ORGANIZATION_ATTRIBUTE_UPDATE = [
  KEY_ORGANIZATION_ATTRIBUTE_UPDATE_KEY,
  KEY_ORGANIZATION_ATTRIBUTE_UPDATE_PRIVATE,
  KEY_ORGANIZATION_ATTRIBUTE_UPDATE_PROTECTED,
  KEY_ORGANIZATION_ATTRIBUTE_UPDATE_VALUE,
] as const satisfies (keyof OrganizationAttributeUpdate)[];

export const KEY_ORGANIZATION_CREATE_ADDRESS_1 = 'address_1' satisfies keyof OrganizationCreate;
export const KEY_ORGANIZATION_CREATE_ADDRESS_2 = 'address_2' satisfies keyof OrganizationCreate;
export const KEY_ORGANIZATION_CREATE_ATTRIBUTES = 'attributes' satisfies keyof OrganizationCreate;
export const KEY_ORGANIZATION_CREATE_BILLING_MODE = 'billing_mode' satisfies keyof OrganizationCreate;
export const KEY_ORGANIZATION_CREATE_BUSINESS_NUMBER = 'business_number' satisfies keyof OrganizationCreate;
export const KEY_ORGANIZATION_CREATE_CITY = 'city' satisfies keyof OrganizationCreate;
export const KEY_ORGANIZATION_CREATE_COUNTRY_CODE = 'country_code' satisfies keyof OrganizationCreate;
export const KEY_ORGANIZATION_CREATE_CURRENCY = 'currency' satisfies keyof OrganizationCreate;
export const KEY_ORGANIZATION_CREATE_DEFAULT_LOCALE = 'default_locale' satisfies keyof OrganizationCreate;
export const KEY_ORGANIZATION_CREATE_NAME = 'name' satisfies keyof OrganizationCreate;
export const KEY_ORGANIZATION_CREATE_PARENT_ORGANIZATION_ID = 'parent_organization_id' satisfies keyof OrganizationCreate;
export const KEY_ORGANIZATION_CREATE_POSTAL_CODE = 'postal_code' satisfies keyof OrganizationCreate;
export const KEY_ORGANIZATION_CREATE_STATE = 'state' satisfies keyof OrganizationCreate;
export const KEY_ORGANIZATION_CREATE_TAX_ID = 'tax_id' satisfies keyof OrganizationCreate;
export const KEY_ORGANIZATION_CREATE_TAX_ID_TYPE = 'tax_id_type' satisfies keyof OrganizationCreate;
export const KEY_ORGANIZATION_CREATE_USERS = 'users' satisfies keyof OrganizationCreate;

export const KEYS_ORGANIZATION_CREATE = [
  KEY_ORGANIZATION_CREATE_ADDRESS_1,
  KEY_ORGANIZATION_CREATE_ADDRESS_2,
  KEY_ORGANIZATION_CREATE_ATTRIBUTES,
  KEY_ORGANIZATION_CREATE_BILLING_MODE,
  KEY_ORGANIZATION_CREATE_BUSINESS_NUMBER,
  KEY_ORGANIZATION_CREATE_CITY,
  KEY_ORGANIZATION_CREATE_COUNTRY_CODE,
  KEY_ORGANIZATION_CREATE_CURRENCY,
  KEY_ORGANIZATION_CREATE_DEFAULT_LOCALE,
  KEY_ORGANIZATION_CREATE_NAME,
  KEY_ORGANIZATION_CREATE_PARENT_ORGANIZATION_ID,
  KEY_ORGANIZATION_CREATE_POSTAL_CODE,
  KEY_ORGANIZATION_CREATE_STATE,
  KEY_ORGANIZATION_CREATE_TAX_ID,
  KEY_ORGANIZATION_CREATE_TAX_ID_TYPE,
  KEY_ORGANIZATION_CREATE_USERS,
] as const satisfies (keyof OrganizationCreate)[];

export const KEY_ORGANIZATION_CREDENTIAL_API_KEY_DESCRIPTION = 'api_key_description' satisfies keyof OrganizationCredential;
export const KEY_ORGANIZATION_CREDENTIAL_API_KEY_ID = 'api_key_id' satisfies keyof OrganizationCredential;
export const KEY_ORGANIZATION_CREDENTIAL_API_KEY_NAME = 'api_key_name' satisfies keyof OrganizationCredential;
export const KEY_ORGANIZATION_CREDENTIAL_CREATED_ON = 'created_on' satisfies keyof OrganizationCredential;
export const KEY_ORGANIZATION_CREDENTIAL_DELETED_ON = 'deleted_on' satisfies keyof OrganizationCredential;
export const KEY_ORGANIZATION_CREDENTIAL_EXPIRES_AT = 'expires_at' satisfies keyof OrganizationCredential;
export const KEY_ORGANIZATION_CREDENTIAL_LAST_USED_ON = 'last_used_on' satisfies keyof OrganizationCredential;
export const KEY_ORGANIZATION_CREDENTIAL_ORGANIZATION_ID = 'organization_id' satisfies keyof OrganizationCredential;
export const KEY_ORGANIZATION_CREDENTIAL_ROLE = 'role' satisfies keyof OrganizationCredential;
export const KEY_ORGANIZATION_CREDENTIAL_STATUS = 'status' satisfies keyof OrganizationCredential;

export const KEYS_ORGANIZATION_CREDENTIAL = [
  KEY_ORGANIZATION_CREDENTIAL_API_KEY_DESCRIPTION,
  KEY_ORGANIZATION_CREDENTIAL_API_KEY_ID,
  KEY_ORGANIZATION_CREDENTIAL_API_KEY_NAME,
  KEY_ORGANIZATION_CREDENTIAL_CREATED_ON,
  KEY_ORGANIZATION_CREDENTIAL_DELETED_ON,
  KEY_ORGANIZATION_CREDENTIAL_EXPIRES_AT,
  KEY_ORGANIZATION_CREDENTIAL_LAST_USED_ON,
  KEY_ORGANIZATION_CREDENTIAL_ORGANIZATION_ID,
  KEY_ORGANIZATION_CREDENTIAL_ROLE,
  KEY_ORGANIZATION_CREDENTIAL_STATUS,
] as const satisfies (keyof OrganizationCredential)[];

export const KEY_ORGANIZATION_TOKEN_ACCESS_TOKEN = 'access_token' satisfies keyof OrganizationToken;
export const KEY_ORGANIZATION_TOKEN_EXPIRES_IN = 'expires_in' satisfies keyof OrganizationToken;
export const KEY_ORGANIZATION_TOKEN_TOKEN_TYPE = 'token_type' satisfies keyof OrganizationToken;

export const KEYS_ORGANIZATION_TOKEN = [
  KEY_ORGANIZATION_TOKEN_ACCESS_TOKEN,
  KEY_ORGANIZATION_TOKEN_EXPIRES_IN,
  KEY_ORGANIZATION_TOKEN_TOKEN_TYPE,
] as const satisfies (keyof OrganizationToken)[];

export const KEY_ORGANIZATION_UPDATE_ADDRESS_1 = 'address_1' satisfies keyof OrganizationUpdate;
export const KEY_ORGANIZATION_UPDATE_ADDRESS_2 = 'address_2' satisfies keyof OrganizationUpdate;
export const KEY_ORGANIZATION_UPDATE_BUSINESS_NUMBER = 'business_number' satisfies keyof OrganizationUpdate;
export const KEY_ORGANIZATION_UPDATE_CITY = 'city' satisfies keyof OrganizationUpdate;
export const KEY_ORGANIZATION_UPDATE_COUNTRY_CODE = 'country_code' satisfies keyof OrganizationUpdate;
export const KEY_ORGANIZATION_UPDATE_DEFAULT_LOCALE = 'default_locale' satisfies keyof OrganizationUpdate;
export const KEY_ORGANIZATION_UPDATE_NAME = 'name' satisfies keyof OrganizationUpdate;
export const KEY_ORGANIZATION_UPDATE_POSTAL_CODE = 'postal_code' satisfies keyof OrganizationUpdate;
export const KEY_ORGANIZATION_UPDATE_STATE = 'state' satisfies keyof OrganizationUpdate;
export const KEY_ORGANIZATION_UPDATE_TAX_ID = 'tax_id' satisfies keyof OrganizationUpdate;
export const KEY_ORGANIZATION_UPDATE_TAX_ID_TYPE = 'tax_id_type' satisfies keyof OrganizationUpdate;

export const KEYS_ORGANIZATION_UPDATE = [
  KEY_ORGANIZATION_UPDATE_ADDRESS_1,
  KEY_ORGANIZATION_UPDATE_ADDRESS_2,
  KEY_ORGANIZATION_UPDATE_BUSINESS_NUMBER,
  KEY_ORGANIZATION_UPDATE_CITY,
  KEY_ORGANIZATION_UPDATE_COUNTRY_CODE,
  KEY_ORGANIZATION_UPDATE_DEFAULT_LOCALE,
  KEY_ORGANIZATION_UPDATE_NAME,
  KEY_ORGANIZATION_UPDATE_POSTAL_CODE,
  KEY_ORGANIZATION_UPDATE_STATE,
  KEY_ORGANIZATION_UPDATE_TAX_ID,
  KEY_ORGANIZATION_UPDATE_TAX_ID_TYPE,
] as const satisfies (keyof OrganizationUpdate)[];

export const KEY_ORGANIZATION_WITH_BILLING_DATA_ACCOUNT_BALANCE = 'account_balance' satisfies keyof OrganizationWithBillingData;
export const KEY_ORGANIZATION_WITH_BILLING_DATA_ADDRESS_1 = 'address_1' satisfies keyof OrganizationWithBillingData;
export const KEY_ORGANIZATION_WITH_BILLING_DATA_ADDRESS_2 = 'address_2' satisfies keyof OrganizationWithBillingData;
export const KEY_ORGANIZATION_WITH_BILLING_DATA_ATTRIBUTES = 'attributes' satisfies keyof OrganizationWithBillingData;
export const KEY_ORGANIZATION_WITH_BILLING_DATA_BILLING_METADATA = 'billing_metadata' satisfies keyof OrganizationWithBillingData;
export const KEY_ORGANIZATION_WITH_BILLING_DATA_BILLING_MODE = 'billing_mode' satisfies keyof OrganizationWithBillingData;
export const KEY_ORGANIZATION_WITH_BILLING_DATA_BUSINESS_NUMBER = 'business_number' satisfies keyof OrganizationWithBillingData;
export const KEY_ORGANIZATION_WITH_BILLING_DATA_CITY = 'city' satisfies keyof OrganizationWithBillingData;
export const KEY_ORGANIZATION_WITH_BILLING_DATA_COUNTRY_CODE = 'country_code' satisfies keyof OrganizationWithBillingData;
export const KEY_ORGANIZATION_WITH_BILLING_DATA_CREATED_ON = 'created_on' satisfies keyof OrganizationWithBillingData;
export const KEY_ORGANIZATION_WITH_BILLING_DATA_CURRENCY = 'currency' satisfies keyof OrganizationWithBillingData;
export const KEY_ORGANIZATION_WITH_BILLING_DATA_CUSTOM_FIELDS = 'custom_fields' satisfies keyof OrganizationWithBillingData;
export const KEY_ORGANIZATION_WITH_BILLING_DATA_DEFAULT_LOCALE = 'default_locale' satisfies keyof OrganizationWithBillingData;
export const KEY_ORGANIZATION_WITH_BILLING_DATA_DELETED_ON = 'deleted_on' satisfies keyof OrganizationWithBillingData;
export const KEY_ORGANIZATION_WITH_BILLING_DATA_KEYCLOAK_ORGANIZATION_ID = 'keycloak_organization_id' satisfies keyof OrganizationWithBillingData;
export const KEY_ORGANIZATION_WITH_BILLING_DATA_NAME = 'name' satisfies keyof OrganizationWithBillingData;
export const KEY_ORGANIZATION_WITH_BILLING_DATA_ORGANIZATION_ID = 'organization_id' satisfies keyof OrganizationWithBillingData;
export const KEY_ORGANIZATION_WITH_BILLING_DATA_PARENT_ORGANIZATION_ID = 'parent_organization_id' satisfies keyof OrganizationWithBillingData;
export const KEY_ORGANIZATION_WITH_BILLING_DATA_POSTAL_CODE = 'postal_code' satisfies keyof OrganizationWithBillingData;
export const KEY_ORGANIZATION_WITH_BILLING_DATA_STATE = 'state' satisfies keyof OrganizationWithBillingData;
export const KEY_ORGANIZATION_WITH_BILLING_DATA_STATUS = 'status' satisfies keyof OrganizationWithBillingData;
export const KEY_ORGANIZATION_WITH_BILLING_DATA_TAX_ID = 'tax_id' satisfies keyof OrganizationWithBillingData;
export const KEY_ORGANIZATION_WITH_BILLING_DATA_TAX_ID_TYPE = 'tax_id_type' satisfies keyof OrganizationWithBillingData;
export const KEY_ORGANIZATION_WITH_BILLING_DATA_USERS = 'users' satisfies keyof OrganizationWithBillingData;

export const KEYS_ORGANIZATION_WITH_BILLING_DATA = [
  KEY_ORGANIZATION_WITH_BILLING_DATA_ACCOUNT_BALANCE,
  KEY_ORGANIZATION_WITH_BILLING_DATA_ADDRESS_1,
  KEY_ORGANIZATION_WITH_BILLING_DATA_ADDRESS_2,
  KEY_ORGANIZATION_WITH_BILLING_DATA_ATTRIBUTES,
  KEY_ORGANIZATION_WITH_BILLING_DATA_BILLING_METADATA,
  KEY_ORGANIZATION_WITH_BILLING_DATA_BILLING_MODE,
  KEY_ORGANIZATION_WITH_BILLING_DATA_BUSINESS_NUMBER,
  KEY_ORGANIZATION_WITH_BILLING_DATA_CITY,
  KEY_ORGANIZATION_WITH_BILLING_DATA_COUNTRY_CODE,
  KEY_ORGANIZATION_WITH_BILLING_DATA_CREATED_ON,
  KEY_ORGANIZATION_WITH_BILLING_DATA_CURRENCY,
  KEY_ORGANIZATION_WITH_BILLING_DATA_CUSTOM_FIELDS,
  KEY_ORGANIZATION_WITH_BILLING_DATA_DEFAULT_LOCALE,
  KEY_ORGANIZATION_WITH_BILLING_DATA_DELETED_ON,
  KEY_ORGANIZATION_WITH_BILLING_DATA_KEYCLOAK_ORGANIZATION_ID,
  KEY_ORGANIZATION_WITH_BILLING_DATA_NAME,
  KEY_ORGANIZATION_WITH_BILLING_DATA_ORGANIZATION_ID,
  KEY_ORGANIZATION_WITH_BILLING_DATA_PARENT_ORGANIZATION_ID,
  KEY_ORGANIZATION_WITH_BILLING_DATA_POSTAL_CODE,
  KEY_ORGANIZATION_WITH_BILLING_DATA_STATE,
  KEY_ORGANIZATION_WITH_BILLING_DATA_STATUS,
  KEY_ORGANIZATION_WITH_BILLING_DATA_TAX_ID,
  KEY_ORGANIZATION_WITH_BILLING_DATA_TAX_ID_TYPE,
  KEY_ORGANIZATION_WITH_BILLING_DATA_USERS,
] as const satisfies (keyof OrganizationWithBillingData)[];

export const KEY_OUTBOUND_TRANSFER_REQUEST_ACTION = 'action' satisfies keyof OutboundTransferRequest;

export const KEYS_OUTBOUND_TRANSFER_REQUEST = [
  KEY_OUTBOUND_TRANSFER_REQUEST_ACTION,
] as const satisfies (keyof OutboundTransferRequest)[];

export const KEY_OUTBOUND_TRANSFER_ACTION = 'action' satisfies keyof OutboundTransfer;
export const KEY_OUTBOUND_TRANSFER_DOMAIN_ID = 'domain_id' satisfies keyof OutboundTransfer;
export const KEY_OUTBOUND_TRANSFER_DOMAIN_NAME = 'domain_name' satisfies keyof OutboundTransfer;

export const KEYS_OUTBOUND_TRANSFER = [
  KEY_OUTBOUND_TRANSFER_ACTION,
  KEY_OUTBOUND_TRANSFER_DOMAIN_ID,
  KEY_OUTBOUND_TRANSFER_DOMAIN_NAME,
] as const satisfies (keyof OutboundTransfer)[];

export const KEY_OWNERSHIP_TRANSFER_REQUEST_TO_USER_ID = 'to_user_id' satisfies keyof OwnershipTransferRequest;

export const KEYS_OWNERSHIP_TRANSFER_REQUEST = [
  KEY_OWNERSHIP_TRANSFER_REQUEST_TO_USER_ID,
] as const satisfies (keyof OwnershipTransferRequest)[];

export const KEY_PAGINATION_METADATA_CURRENT_PAGE = 'current_page' satisfies keyof PaginationMetadata;
export const KEY_PAGINATION_METADATA_HAS_NEXT_PAGE = 'has_next_page' satisfies keyof PaginationMetadata;
export const KEY_PAGINATION_METADATA_HAS_PREVIOUS_PAGE = 'has_previous_page' satisfies keyof PaginationMetadata;
export const KEY_PAGINATION_METADATA_PAGE_SIZE = 'page_size' satisfies keyof PaginationMetadata;
export const KEY_PAGINATION_METADATA_TOTAL_ITEMS = 'total_items' satisfies keyof PaginationMetadata;
export const KEY_PAGINATION_METADATA_TOTAL_PAGES = 'total_pages' satisfies keyof PaginationMetadata;

export const KEYS_PAGINATION_METADATA = [
  KEY_PAGINATION_METADATA_CURRENT_PAGE,
  KEY_PAGINATION_METADATA_HAS_NEXT_PAGE,
  KEY_PAGINATION_METADATA_HAS_PREVIOUS_PAGE,
  KEY_PAGINATION_METADATA_PAGE_SIZE,
  KEY_PAGINATION_METADATA_TOTAL_ITEMS,
  KEY_PAGINATION_METADATA_TOTAL_PAGES,
] as const satisfies (keyof PaginationMetadata)[];

export const KEY_PAGINATION_METADATA_DTO_CURRENT_PAGE = 'current_page' satisfies keyof PaginationMetadataDTO;
export const KEY_PAGINATION_METADATA_DTO_HAS_NEXT_PAGE = 'has_next_page' satisfies keyof PaginationMetadataDTO;
export const KEY_PAGINATION_METADATA_DTO_HAS_PREVIOUS_PAGE = 'has_previous_page' satisfies keyof PaginationMetadataDTO;
export const KEY_PAGINATION_METADATA_DTO_PAGE_SIZE = 'page_size' satisfies keyof PaginationMetadataDTO;
export const KEY_PAGINATION_METADATA_DTO_TOTAL_ITEMS = 'total_items' satisfies keyof PaginationMetadataDTO;
export const KEY_PAGINATION_METADATA_DTO_TOTAL_PAGES = 'total_pages' satisfies keyof PaginationMetadataDTO;

export const KEYS_PAGINATION_METADATA_DTO = [
  KEY_PAGINATION_METADATA_DTO_CURRENT_PAGE,
  KEY_PAGINATION_METADATA_DTO_HAS_NEXT_PAGE,
  KEY_PAGINATION_METADATA_DTO_HAS_PREVIOUS_PAGE,
  KEY_PAGINATION_METADATA_DTO_PAGE_SIZE,
  KEY_PAGINATION_METADATA_DTO_TOTAL_ITEMS,
  KEY_PAGINATION_METADATA_DTO_TOTAL_PAGES,
] as const satisfies (keyof PaginationMetadataDTO)[];

export const KEY_PALETTE_ACCENT = 'accent' satisfies keyof Palette;
export const KEY_PALETTE_ACCENT_FOREGROUND = 'accent_foreground' satisfies keyof Palette;
export const KEY_PALETTE_BACKGROUND = 'background' satisfies keyof Palette;
export const KEY_PALETTE_BODY = 'body' satisfies keyof Palette;
export const KEY_PALETTE_BODY_FOREGROUND = 'body_foreground' satisfies keyof Palette;
export const KEY_PALETTE_BORDER = 'border' satisfies keyof Palette;
export const KEY_PALETTE_CARD = 'card' satisfies keyof Palette;
export const KEY_PALETTE_CARD_FOREGROUND = 'card_foreground' satisfies keyof Palette;
export const KEY_PALETTE_CHART_COLORS = 'chart_colors' satisfies keyof Palette;
export const KEY_PALETTE_DANGER = 'danger' satisfies keyof Palette;
export const KEY_PALETTE_FOREGROUND = 'foreground' satisfies keyof Palette;
export const KEY_PALETTE_INFO = 'info' satisfies keyof Palette;
export const KEY_PALETTE_INPUT = 'input' satisfies keyof Palette;
export const KEY_PALETTE_LINK = 'link' satisfies keyof Palette;
export const KEY_PALETTE_MUTED = 'muted' satisfies keyof Palette;
export const KEY_PALETTE_MUTED_FOREGROUND = 'muted_foreground' satisfies keyof Palette;
export const KEY_PALETTE_PRIMARY = 'primary' satisfies keyof Palette;
export const KEY_PALETTE_PRIMARY_FOREGROUND = 'primary_foreground' satisfies keyof Palette;
export const KEY_PALETTE_SECONDARY = 'secondary' satisfies keyof Palette;
export const KEY_PALETTE_SECONDARY_FOREGROUND = 'secondary_foreground' satisfies keyof Palette;
export const KEY_PALETTE_SIDEBAR = 'sidebar' satisfies keyof Palette;
export const KEY_PALETTE_SIDEBAR_ACCENT = 'sidebar_accent' satisfies keyof Palette;
export const KEY_PALETTE_SIDEBAR_ACCENT_FOREGROUND = 'sidebar_accent_foreground' satisfies keyof Palette;
export const KEY_PALETTE_SIDEBAR_BORDER = 'sidebar_border' satisfies keyof Palette;
export const KEY_PALETTE_SIDEBAR_FOREGROUND = 'sidebar_foreground' satisfies keyof Palette;
export const KEY_PALETTE_SUCCESS = 'success' satisfies keyof Palette;
export const KEY_PALETTE_TABLE = 'table' satisfies keyof Palette;
export const KEY_PALETTE_TABLE_HEADER = 'table_header' satisfies keyof Palette;
export const KEY_PALETTE_TABLE_ROW = 'table_row' satisfies keyof Palette;
export const KEY_PALETTE_TABLE_ROW_INTERACTIVE = 'table_row_interactive' satisfies keyof Palette;
export const KEY_PALETTE_TAG_COLORS = 'tag_colors' satisfies keyof Palette;
export const KEY_PALETTE_WARNING = 'warning' satisfies keyof Palette;

export const KEYS_PALETTE = [
  KEY_PALETTE_ACCENT,
  KEY_PALETTE_ACCENT_FOREGROUND,
  KEY_PALETTE_BACKGROUND,
  KEY_PALETTE_BODY,
  KEY_PALETTE_BODY_FOREGROUND,
  KEY_PALETTE_BORDER,
  KEY_PALETTE_CARD,
  KEY_PALETTE_CARD_FOREGROUND,
  KEY_PALETTE_CHART_COLORS,
  KEY_PALETTE_DANGER,
  KEY_PALETTE_FOREGROUND,
  KEY_PALETTE_INFO,
  KEY_PALETTE_INPUT,
  KEY_PALETTE_LINK,
  KEY_PALETTE_MUTED,
  KEY_PALETTE_MUTED_FOREGROUND,
  KEY_PALETTE_PRIMARY,
  KEY_PALETTE_PRIMARY_FOREGROUND,
  KEY_PALETTE_SECONDARY,
  KEY_PALETTE_SECONDARY_FOREGROUND,
  KEY_PALETTE_SIDEBAR,
  KEY_PALETTE_SIDEBAR_ACCENT,
  KEY_PALETTE_SIDEBAR_ACCENT_FOREGROUND,
  KEY_PALETTE_SIDEBAR_BORDER,
  KEY_PALETTE_SIDEBAR_FOREGROUND,
  KEY_PALETTE_SUCCESS,
  KEY_PALETTE_TABLE,
  KEY_PALETTE_TABLE_HEADER,
  KEY_PALETTE_TABLE_ROW,
  KEY_PALETTE_TABLE_ROW_INTERACTIVE,
  KEY_PALETTE_TAG_COLORS,
  KEY_PALETTE_WARNING,
] as const satisfies (keyof Palette)[];

export const KEY_PARKING_ACTION_PAYLOAD_DATA_PARKING_REFERENCE = 'parking_reference' satisfies keyof ParkingActionPayloadData;

export const KEYS_PARKING_ACTION_PAYLOAD_DATA = [
  KEY_PARKING_ACTION_PAYLOAD_DATA_PARKING_REFERENCE,
] as const satisfies (keyof ParkingActionPayloadData)[];

export const KEY_PARKING_AGREEMENT_ACCEPTANCE_ACCEPTED = 'accepted' satisfies keyof ParkingAgreementAcceptance;
export const KEY_PARKING_AGREEMENT_ACCEPTANCE_URL = 'url' satisfies keyof ParkingAgreementAcceptance;
export const KEY_PARKING_AGREEMENT_ACCEPTANCE_VERSION = 'version' satisfies keyof ParkingAgreementAcceptance;

export const KEYS_PARKING_AGREEMENT_ACCEPTANCE = [
  KEY_PARKING_AGREEMENT_ACCEPTANCE_ACCEPTED,
  KEY_PARKING_AGREEMENT_ACCEPTANCE_URL,
  KEY_PARKING_AGREEMENT_ACCEPTANCE_VERSION,
] as const satisfies (keyof ParkingAgreementAcceptance)[];

export const KEY_PARKING_CREATE_BULK_COMMAND_COMMAND = 'command' satisfies keyof ParkingCreateBulkCommand;
export const KEY_PARKING_CREATE_BULK_COMMAND_IDEMPOTENCY_KEY = 'idempotency_key' satisfies keyof ParkingCreateBulkCommand;
export const KEY_PARKING_CREATE_BULK_COMMAND_PAYLOAD = 'payload' satisfies keyof ParkingCreateBulkCommand;
export const KEY_PARKING_CREATE_BULK_COMMAND_VERSION = 'version' satisfies keyof ParkingCreateBulkCommand;

export const KEYS_PARKING_CREATE_BULK_COMMAND = [
  KEY_PARKING_CREATE_BULK_COMMAND_COMMAND,
  KEY_PARKING_CREATE_BULK_COMMAND_IDEMPOTENCY_KEY,
  KEY_PARKING_CREATE_BULK_COMMAND_PAYLOAD,
  KEY_PARKING_CREATE_BULK_COMMAND_VERSION,
] as const satisfies (keyof ParkingCreateBulkCommand)[];

export const KEY_PARKING_CREATE_BULK_INSTANCE_DOMAIN = 'domain' satisfies keyof ParkingCreateBulkInstance;
export const KEY_PARKING_CREATE_BULK_INSTANCE_ENABLED = 'enabled' satisfies keyof ParkingCreateBulkInstance;

export const KEYS_PARKING_CREATE_BULK_INSTANCE = [
  KEY_PARKING_CREATE_BULK_INSTANCE_DOMAIN,
  KEY_PARKING_CREATE_BULK_INSTANCE_ENABLED,
] as const satisfies (keyof ParkingCreateBulkInstance)[];

export const KEY_PARKING_CREATE_BULK_PAYLOAD_INSTANCES = 'instances' satisfies keyof ParkingCreateBulkPayload;
export const KEY_PARKING_CREATE_BULK_PAYLOAD_TEMPLATE = 'template' satisfies keyof ParkingCreateBulkPayload;

export const KEYS_PARKING_CREATE_BULK_PAYLOAD = [
  KEY_PARKING_CREATE_BULK_PAYLOAD_INSTANCES,
  KEY_PARKING_CREATE_BULK_PAYLOAD_TEMPLATE,
] as const satisfies (keyof ParkingCreateBulkPayload)[];

export const KEY_PARKING_CREATE_BULK_TEMPLATE_ENABLED = 'enabled' satisfies keyof ParkingCreateBulkTemplate;

export const KEYS_PARKING_CREATE_BULK_TEMPLATE = [
  KEY_PARKING_CREATE_BULK_TEMPLATE_ENABLED,
] as const satisfies (keyof ParkingCreateBulkTemplate)[];

export const KEY_PARKING_CREATE_PAYLOAD_DATA_DOMAIN = 'domain' satisfies keyof ParkingCreatePayloadData;
export const KEY_PARKING_CREATE_PAYLOAD_DATA_ENABLED = 'enabled' satisfies keyof ParkingCreatePayloadData;

export const KEYS_PARKING_CREATE_PAYLOAD_DATA = [
  KEY_PARKING_CREATE_PAYLOAD_DATA_DOMAIN,
  KEY_PARKING_CREATE_PAYLOAD_DATA_ENABLED,
] as const satisfies (keyof ParkingCreatePayloadData)[];

export const KEY_PARKING_CREATE_WORKER_PAYLOAD_OPERATION = 'operation' satisfies keyof ParkingCreateWorkerPayload;
export const KEY_PARKING_CREATE_WORKER_PAYLOAD_PARKING = 'parking' satisfies keyof ParkingCreateWorkerPayload;
export const KEY_PARKING_CREATE_WORKER_PAYLOAD_TYPE = 'type' satisfies keyof ParkingCreateWorkerPayload;

export const KEYS_PARKING_CREATE_WORKER_PAYLOAD = [
  KEY_PARKING_CREATE_WORKER_PAYLOAD_OPERATION,
  KEY_PARKING_CREATE_WORKER_PAYLOAD_PARKING,
  KEY_PARKING_CREATE_WORKER_PAYLOAD_TYPE,
] as const satisfies (keyof ParkingCreateWorkerPayload)[];

export const KEY_PARKING_DELETE_BULK_COMMAND_COMMAND = 'command' satisfies keyof ParkingDeleteBulkCommand;
export const KEY_PARKING_DELETE_BULK_COMMAND_IDEMPOTENCY_KEY = 'idempotency_key' satisfies keyof ParkingDeleteBulkCommand;
export const KEY_PARKING_DELETE_BULK_COMMAND_PAYLOAD = 'payload' satisfies keyof ParkingDeleteBulkCommand;
export const KEY_PARKING_DELETE_BULK_COMMAND_VERSION = 'version' satisfies keyof ParkingDeleteBulkCommand;

export const KEYS_PARKING_DELETE_BULK_COMMAND = [
  KEY_PARKING_DELETE_BULK_COMMAND_COMMAND,
  KEY_PARKING_DELETE_BULK_COMMAND_IDEMPOTENCY_KEY,
  KEY_PARKING_DELETE_BULK_COMMAND_PAYLOAD,
  KEY_PARKING_DELETE_BULK_COMMAND_VERSION,
] as const satisfies (keyof ParkingDeleteBulkCommand)[];

export const KEY_PARKING_DELETE_BULK_INSTANCE_PARKING_REFERENCE = 'parking_reference' satisfies keyof ParkingDeleteBulkInstance;

export const KEYS_PARKING_DELETE_BULK_INSTANCE = [
  KEY_PARKING_DELETE_BULK_INSTANCE_PARKING_REFERENCE,
] as const satisfies (keyof ParkingDeleteBulkInstance)[];

export const KEY_PARKING_DELETE_BULK_PAYLOAD_INSTANCES = 'instances' satisfies keyof ParkingDeleteBulkPayload;

export const KEYS_PARKING_DELETE_BULK_PAYLOAD = [
  KEY_PARKING_DELETE_BULK_PAYLOAD_INSTANCES,
] as const satisfies (keyof ParkingDeleteBulkPayload)[];

export const KEY_PARKING_DELETE_WORKER_PAYLOAD_OPERATION = 'operation' satisfies keyof ParkingDeleteWorkerPayload;
export const KEY_PARKING_DELETE_WORKER_PAYLOAD_PARKING = 'parking' satisfies keyof ParkingDeleteWorkerPayload;
export const KEY_PARKING_DELETE_WORKER_PAYLOAD_TYPE = 'type' satisfies keyof ParkingDeleteWorkerPayload;

export const KEYS_PARKING_DELETE_WORKER_PAYLOAD = [
  KEY_PARKING_DELETE_WORKER_PAYLOAD_OPERATION,
  KEY_PARKING_DELETE_WORKER_PAYLOAD_PARKING,
  KEY_PARKING_DELETE_WORKER_PAYLOAD_TYPE,
] as const satisfies (keyof ParkingDeleteWorkerPayload)[];

export const KEY_PARKING_DISABLE_BULK_COMMAND_COMMAND = 'command' satisfies keyof ParkingDisableBulkCommand;
export const KEY_PARKING_DISABLE_BULK_COMMAND_IDEMPOTENCY_KEY = 'idempotency_key' satisfies keyof ParkingDisableBulkCommand;
export const KEY_PARKING_DISABLE_BULK_COMMAND_PAYLOAD = 'payload' satisfies keyof ParkingDisableBulkCommand;
export const KEY_PARKING_DISABLE_BULK_COMMAND_VERSION = 'version' satisfies keyof ParkingDisableBulkCommand;

export const KEYS_PARKING_DISABLE_BULK_COMMAND = [
  KEY_PARKING_DISABLE_BULK_COMMAND_COMMAND,
  KEY_PARKING_DISABLE_BULK_COMMAND_IDEMPOTENCY_KEY,
  KEY_PARKING_DISABLE_BULK_COMMAND_PAYLOAD,
  KEY_PARKING_DISABLE_BULK_COMMAND_VERSION,
] as const satisfies (keyof ParkingDisableBulkCommand)[];

export const KEY_PARKING_DISABLE_BULK_INSTANCE_PARKING_REFERENCE = 'parking_reference' satisfies keyof ParkingDisableBulkInstance;

export const KEYS_PARKING_DISABLE_BULK_INSTANCE = [
  KEY_PARKING_DISABLE_BULK_INSTANCE_PARKING_REFERENCE,
] as const satisfies (keyof ParkingDisableBulkInstance)[];

export const KEY_PARKING_DISABLE_BULK_PAYLOAD_INSTANCES = 'instances' satisfies keyof ParkingDisableBulkPayload;

export const KEYS_PARKING_DISABLE_BULK_PAYLOAD = [
  KEY_PARKING_DISABLE_BULK_PAYLOAD_INSTANCES,
] as const satisfies (keyof ParkingDisableBulkPayload)[];

export const KEY_PARKING_DISABLE_WORKER_PAYLOAD_OPERATION = 'operation' satisfies keyof ParkingDisableWorkerPayload;
export const KEY_PARKING_DISABLE_WORKER_PAYLOAD_PARKING = 'parking' satisfies keyof ParkingDisableWorkerPayload;
export const KEY_PARKING_DISABLE_WORKER_PAYLOAD_TYPE = 'type' satisfies keyof ParkingDisableWorkerPayload;

export const KEYS_PARKING_DISABLE_WORKER_PAYLOAD = [
  KEY_PARKING_DISABLE_WORKER_PAYLOAD_OPERATION,
  KEY_PARKING_DISABLE_WORKER_PAYLOAD_PARKING,
  KEY_PARKING_DISABLE_WORKER_PAYLOAD_TYPE,
] as const satisfies (keyof ParkingDisableWorkerPayload)[];

export const KEY_PARKING_ENABLE_BULK_COMMAND_COMMAND = 'command' satisfies keyof ParkingEnableBulkCommand;
export const KEY_PARKING_ENABLE_BULK_COMMAND_IDEMPOTENCY_KEY = 'idempotency_key' satisfies keyof ParkingEnableBulkCommand;
export const KEY_PARKING_ENABLE_BULK_COMMAND_PAYLOAD = 'payload' satisfies keyof ParkingEnableBulkCommand;
export const KEY_PARKING_ENABLE_BULK_COMMAND_VERSION = 'version' satisfies keyof ParkingEnableBulkCommand;

export const KEYS_PARKING_ENABLE_BULK_COMMAND = [
  KEY_PARKING_ENABLE_BULK_COMMAND_COMMAND,
  KEY_PARKING_ENABLE_BULK_COMMAND_IDEMPOTENCY_KEY,
  KEY_PARKING_ENABLE_BULK_COMMAND_PAYLOAD,
  KEY_PARKING_ENABLE_BULK_COMMAND_VERSION,
] as const satisfies (keyof ParkingEnableBulkCommand)[];

export const KEY_PARKING_ENABLE_BULK_INSTANCE_PARKING_REFERENCE = 'parking_reference' satisfies keyof ParkingEnableBulkInstance;

export const KEYS_PARKING_ENABLE_BULK_INSTANCE = [
  KEY_PARKING_ENABLE_BULK_INSTANCE_PARKING_REFERENCE,
] as const satisfies (keyof ParkingEnableBulkInstance)[];

export const KEY_PARKING_ENABLE_BULK_PAYLOAD_INSTANCES = 'instances' satisfies keyof ParkingEnableBulkPayload;

export const KEYS_PARKING_ENABLE_BULK_PAYLOAD = [
  KEY_PARKING_ENABLE_BULK_PAYLOAD_INSTANCES,
] as const satisfies (keyof ParkingEnableBulkPayload)[];

export const KEY_PARKING_ENABLE_WORKER_PAYLOAD_OPERATION = 'operation' satisfies keyof ParkingEnableWorkerPayload;
export const KEY_PARKING_ENABLE_WORKER_PAYLOAD_PARKING = 'parking' satisfies keyof ParkingEnableWorkerPayload;
export const KEY_PARKING_ENABLE_WORKER_PAYLOAD_TYPE = 'type' satisfies keyof ParkingEnableWorkerPayload;

export const KEYS_PARKING_ENABLE_WORKER_PAYLOAD = [
  KEY_PARKING_ENABLE_WORKER_PAYLOAD_OPERATION,
  KEY_PARKING_ENABLE_WORKER_PAYLOAD_PARKING,
  KEY_PARKING_ENABLE_WORKER_PAYLOAD_TYPE,
] as const satisfies (keyof ParkingEnableWorkerPayload)[];

export const KEY_PARKING_METRICS_METRICS = 'metrics' satisfies keyof ParkingMetrics;
export const KEY_PARKING_METRICS_RENEWAL_COST = 'renewal_cost' satisfies keyof ParkingMetrics;
export const KEY_PARKING_METRICS_RENEWAL_COST_CURRENCY = 'renewal_cost_currency' satisfies keyof ParkingMetrics;
export const KEY_PARKING_METRICS_REVENUE_PROGRESS = 'revenue_progress' satisfies keyof ParkingMetrics;

export const KEYS_PARKING_METRICS = [
  KEY_PARKING_METRICS_METRICS,
  KEY_PARKING_METRICS_RENEWAL_COST,
  KEY_PARKING_METRICS_RENEWAL_COST_CURRENCY,
  KEY_PARKING_METRICS_REVENUE_PROGRESS,
] as const satisfies (keyof ParkingMetrics)[];

export const KEY_PARKING_COMPLIANCE_STATUS = 'compliance_status' satisfies keyof Parking;
export const KEY_PARKING_CONTENT_LANGUAGE = 'content_language' satisfies keyof Parking;
export const KEY_PARKING_CONTENT_URL = 'content_url' satisfies keyof Parking;
export const KEY_PARKING_CREATED_ON = 'created_on' satisfies keyof Parking;
export const KEY_PARKING_DOMAIN = 'domain' satisfies keyof Parking;
export const KEY_PARKING_ENABLED = 'enabled' satisfies keyof Parking;
export const KEY_PARKING_NOTE = 'note' satisfies keyof Parking;
export const KEY_PARKING_PARKING_ID = 'parking_id' satisfies keyof Parking;
export const KEY_PARKING_UPDATED_ON = 'updated_on' satisfies keyof Parking;

export const KEYS_PARKING = [
  KEY_PARKING_COMPLIANCE_STATUS,
  KEY_PARKING_CONTENT_LANGUAGE,
  KEY_PARKING_CONTENT_URL,
  KEY_PARKING_CREATED_ON,
  KEY_PARKING_DOMAIN,
  KEY_PARKING_ENABLED,
  KEY_PARKING_NOTE,
  KEY_PARKING_PARKING_ID,
  KEY_PARKING_UPDATED_ON,
] as const satisfies (keyof Parking)[];

export const KEY_PARKING_SIGNUP_REQUEST_AGREEMENT = 'agreement' satisfies keyof ParkingSignupRequest;

export const KEYS_PARKING_SIGNUP_REQUEST = [
  KEY_PARKING_SIGNUP_REQUEST_AGREEMENT,
] as const satisfies (keyof ParkingSignupRequest)[];

export const KEY_PARKING_SIGNUP_AGREEMENT_STORED = 'agreement_stored' satisfies keyof ParkingSignup;
export const KEY_PARKING_SIGNUP_SUCCESS = 'success' satisfies keyof ParkingSignup;

export const KEYS_PARKING_SIGNUP = [
  KEY_PARKING_SIGNUP_AGREEMENT_STORED,
  KEY_PARKING_SIGNUP_SUCCESS,
] as const satisfies (keyof ParkingSignup)[];

export const KEY_PARKING_SIGNUP_STATUS_ACCEPTED_AT = 'accepted_at' satisfies keyof ParkingSignupStatus;
export const KEY_PARKING_SIGNUP_STATUS_AGREEMENT_VERSION = 'agreement_version' satisfies keyof ParkingSignupStatus;
export const KEY_PARKING_SIGNUP_STATUS_HAS_ACCEPTED_AGREEMENT = 'has_accepted_agreement' satisfies keyof ParkingSignupStatus;

export const KEYS_PARKING_SIGNUP_STATUS = [
  KEY_PARKING_SIGNUP_STATUS_ACCEPTED_AT,
  KEY_PARKING_SIGNUP_STATUS_AGREEMENT_VERSION,
  KEY_PARKING_SIGNUP_STATUS_HAS_ACCEPTED_AGREEMENT,
] as const satisfies (keyof ParkingSignupStatus)[];

export const KEY_PARKING_STATISTICS_CONVERSIONS = 'conversions' satisfies keyof ParkingStatistics;
export const KEY_PARKING_STATISTICS_REVENUE = 'revenue' satisfies keyof ParkingStatistics;
export const KEY_PARKING_STATISTICS_REVENUE_CURRENCY = 'revenue_currency' satisfies keyof ParkingStatistics;
export const KEY_PARKING_STATISTICS_RPC = 'rpc' satisfies keyof ParkingStatistics;
export const KEY_PARKING_STATISTICS_RPM = 'rpm' satisfies keyof ParkingStatistics;
export const KEY_PARKING_STATISTICS_VIEWS = 'views' satisfies keyof ParkingStatistics;

export const KEYS_PARKING_STATISTICS = [
  KEY_PARKING_STATISTICS_CONVERSIONS,
  KEY_PARKING_STATISTICS_REVENUE,
  KEY_PARKING_STATISTICS_REVENUE_CURRENCY,
  KEY_PARKING_STATISTICS_RPC,
  KEY_PARKING_STATISTICS_RPM,
  KEY_PARKING_STATISTICS_VIEWS,
] as const satisfies (keyof ParkingStatistics)[];

export const KEY_PARKING_TOTAL_METRICS_TOTAL_COUNT = 'total_count' satisfies keyof ParkingTotalMetrics;
export const KEY_PARKING_TOTAL_METRICS_TOTAL_METRICS = 'total_metrics' satisfies keyof ParkingTotalMetrics;

export const KEYS_PARKING_TOTAL_METRICS = [
  KEY_PARKING_TOTAL_METRICS_TOTAL_COUNT,
  KEY_PARKING_TOTAL_METRICS_TOTAL_METRICS,
] as const satisfies (keyof ParkingTotalMetrics)[];

export const KEY_PERIOD_UNIT = 'unit' satisfies keyof Period;
export const KEY_PERIOD_VALUE = 'value' satisfies keyof Period;

export const KEYS_PERIOD = [
  KEY_PERIOD_UNIT,
  KEY_PERIOD_VALUE,
] as const satisfies (keyof Period)[];

export const KEY_PREMIUM_DOMAINS_BASE_AFFECTS = 'affects' satisfies keyof PremiumDomainsBase;
export const KEY_PREMIUM_DOMAINS_BASE_SOURCE = 'source' satisfies keyof PremiumDomainsBase;
export const KEY_PREMIUM_DOMAINS_BASE_SUPPORTED = 'supported' satisfies keyof PremiumDomainsBase;

export const KEYS_PREMIUM_DOMAINS_BASE = [
  KEY_PREMIUM_DOMAINS_BASE_AFFECTS,
  KEY_PREMIUM_DOMAINS_BASE_SOURCE,
  KEY_PREMIUM_DOMAINS_BASE_SUPPORTED,
] as const satisfies (keyof PremiumDomainsBase)[];

export const KEY_PREMIUM_PRICE_ENTRY_RES_ACTION = 'action' satisfies keyof PremiumPriceEntryRes;
export const KEY_PREMIUM_PRICE_ENTRY_RES_CURRENCY = 'currency' satisfies keyof PremiumPriceEntryRes;
export const KEY_PREMIUM_PRICE_ENTRY_RES_PRICE = 'price' satisfies keyof PremiumPriceEntryRes;
export const KEY_PREMIUM_PRICE_ENTRY_RES_QUOTE_CURRENCY = 'quote_currency' satisfies keyof PremiumPriceEntryRes;
export const KEY_PREMIUM_PRICE_ENTRY_RES_QUOTE_PRICE = 'quote_price' satisfies keyof PremiumPriceEntryRes;
export const KEY_PREMIUM_PRICE_ENTRY_RES_REGISTRY_FEE = 'registry_fee' satisfies keyof PremiumPriceEntryRes;
export const KEY_PREMIUM_PRICE_ENTRY_RES_REGISTRY_FEE_CURRENCY = 'registry_fee_currency' satisfies keyof PremiumPriceEntryRes;

export const KEYS_PREMIUM_PRICE_ENTRY_RES = [
  KEY_PREMIUM_PRICE_ENTRY_RES_ACTION,
  KEY_PREMIUM_PRICE_ENTRY_RES_CURRENCY,
  KEY_PREMIUM_PRICE_ENTRY_RES_PRICE,
  KEY_PREMIUM_PRICE_ENTRY_RES_QUOTE_CURRENCY,
  KEY_PREMIUM_PRICE_ENTRY_RES_QUOTE_PRICE,
  KEY_PREMIUM_PRICE_ENTRY_RES_REGISTRY_FEE,
  KEY_PREMIUM_PRICE_ENTRY_RES_REGISTRY_FEE_CURRENCY,
] as const satisfies (keyof PremiumPriceEntryRes)[];

export const KEY_PREMIUM_PRICING_ACTION_ACTION = 'action' satisfies keyof PremiumPricingAction;
export const KEY_PREMIUM_PRICING_ACTION_CURRENCY = 'currency' satisfies keyof PremiumPricingAction;
export const KEY_PREMIUM_PRICING_ACTION_PRICE = 'price' satisfies keyof PremiumPricingAction;

export const KEYS_PREMIUM_PRICING_ACTION = [
  KEY_PREMIUM_PRICING_ACTION_ACTION,
  KEY_PREMIUM_PRICING_ACTION_CURRENCY,
  KEY_PREMIUM_PRICING_ACTION_PRICE,
] as const satisfies (keyof PremiumPricingAction)[];

export const KEY_PREMIUM_PRICING_RES_PRICES = 'prices' satisfies keyof PremiumPricingRes;

export const KEYS_PREMIUM_PRICING_RES = [
  KEY_PREMIUM_PRICING_RES_PRICES,
] as const satisfies (keyof PremiumPricingRes)[];

export const KEY_PREMIUM_PRICING_PRICES = 'prices' satisfies keyof PremiumPricing;

export const KEYS_PREMIUM_PRICING = [
  KEY_PREMIUM_PRICING_PRICES,
] as const satisfies (keyof PremiumPricing)[];

export const KEY_PREVIEW_MAIL_REQ_BRANDING_DOCUMENT = 'branding_document' satisfies keyof PreviewMailReq;
export const KEY_PREVIEW_MAIL_REQ_LANGUAGE_CODE = 'language_code' satisfies keyof PreviewMailReq;
export const KEY_PREVIEW_MAIL_REQ_TEMPLATE_NAME = 'template_name' satisfies keyof PreviewMailReq;

export const KEYS_PREVIEW_MAIL_REQ = [
  KEY_PREVIEW_MAIL_REQ_BRANDING_DOCUMENT,
  KEY_PREVIEW_MAIL_REQ_LANGUAGE_CODE,
  KEY_PREVIEW_MAIL_REQ_TEMPLATE_NAME,
] as const satisfies (keyof PreviewMailReq)[];

export const KEY_PREVIEW_MAIL_RES_HTML = 'html' satisfies keyof PreviewMailRes;
export const KEY_PREVIEW_MAIL_RES_SUBJECT = 'subject' satisfies keyof PreviewMailRes;
export const KEY_PREVIEW_MAIL_RES_TEXT = 'text' satisfies keyof PreviewMailRes;

export const KEYS_PREVIEW_MAIL_RES = [
  KEY_PREVIEW_MAIL_RES_HTML,
  KEY_PREVIEW_MAIL_RES_SUBJECT,
  KEY_PREVIEW_MAIL_RES_TEXT,
] as const satisfies (keyof PreviewMailRes)[];

export const KEY_PRICE_INFO_CURRENCY = 'currency' satisfies keyof PriceInfo;
export const KEY_PRICE_INFO_PERIOD = 'period' satisfies keyof PriceInfo;
export const KEY_PRICE_INFO_PRICE = 'price' satisfies keyof PriceInfo;
export const KEY_PRICE_INFO_PRODUCT_ACTION = 'product_action' satisfies keyof PriceInfo;
export const KEY_PRICE_INFO_PRODUCT_CLASS = 'product_class' satisfies keyof PriceInfo;
export const KEY_PRICE_INFO_PRODUCT_TYPE = 'product_type' satisfies keyof PriceInfo;

export const KEYS_PRICE_INFO = [
  KEY_PRICE_INFO_CURRENCY,
  KEY_PRICE_INFO_PERIOD,
  KEY_PRICE_INFO_PRICE,
  KEY_PRICE_INFO_PRODUCT_ACTION,
  KEY_PRICE_INFO_PRODUCT_CLASS,
  KEY_PRICE_INFO_PRODUCT_TYPE,
] as const satisfies (keyof PriceInfo)[];

export const KEY_PRICING_PERIOD_UNIT = 'unit' satisfies keyof PricingPeriod;
export const KEY_PRICING_PERIOD_VALUE = 'value' satisfies keyof PricingPeriod;

export const KEYS_PRICING_PERIOD = [
  KEY_PRICING_PERIOD_UNIT,
  KEY_PRICING_PERIOD_VALUE,
] as const satisfies (keyof PricingPeriod)[];

export const KEY_PRIORITY_ACCESS_DOMAIN_DOMAIN = 'domain' satisfies keyof PriorityAccessDomain;
export const KEY_PRIORITY_ACCESS_DOMAIN_ELIGIBLE = 'eligible' satisfies keyof PriorityAccessDomain;
export const KEY_PRIORITY_ACCESS_DOMAIN_ELIGIBLE_FROM = 'eligible_from' satisfies keyof PriorityAccessDomain;
export const KEY_PRIORITY_ACCESS_DOMAIN_MATCHING_DOMAIN = 'matching_domain' satisfies keyof PriorityAccessDomain;
export const KEY_PRIORITY_ACCESS_DOMAIN_MATCHING_DOMAIN_ID = 'matching_domain_id' satisfies keyof PriorityAccessDomain;
export const KEY_PRIORITY_ACCESS_DOMAIN_PRE_REGISTRATION_ORDER_ID = 'pre_registration_order_id' satisfies keyof PriorityAccessDomain;
export const KEY_PRIORITY_ACCESS_DOMAIN_REASON = 'reason' satisfies keyof PriorityAccessDomain;

export const KEYS_PRIORITY_ACCESS_DOMAIN = [
  KEY_PRIORITY_ACCESS_DOMAIN_DOMAIN,
  KEY_PRIORITY_ACCESS_DOMAIN_ELIGIBLE,
  KEY_PRIORITY_ACCESS_DOMAIN_ELIGIBLE_FROM,
  KEY_PRIORITY_ACCESS_DOMAIN_MATCHING_DOMAIN,
  KEY_PRIORITY_ACCESS_DOMAIN_MATCHING_DOMAIN_ID,
  KEY_PRIORITY_ACCESS_DOMAIN_PRE_REGISTRATION_ORDER_ID,
  KEY_PRIORITY_ACCESS_DOMAIN_REASON,
] as const satisfies (keyof PriorityAccessDomain)[];

export const KEY_PROBLEM_CODE = 'code' satisfies keyof Problem;
export const KEY_PROBLEM_DETAIL = 'detail' satisfies keyof Problem;
export const KEY_PROBLEM_STATUS = 'status' satisfies keyof Problem;
export const KEY_PROBLEM_TITLE = 'title' satisfies keyof Problem;
export const KEY_PROBLEM_TYPE = 'type' satisfies keyof Problem;

export const KEYS_PROBLEM = [
  KEY_PROBLEM_CODE,
  KEY_PROBLEM_DETAIL,
  KEY_PROBLEM_STATUS,
  KEY_PROBLEM_TITLE,
  KEY_PROBLEM_TYPE,
] as const satisfies (keyof Problem)[];

export const KEY_PRODUCT_CREATE_RES_PRODUCT_NAME = 'product_name' satisfies keyof ProductCreateRes;
export const KEY_PRODUCT_CREATE_RES_SUBSCRIBABLE_ID = 'subscribable_id' satisfies keyof ProductCreateRes;
export const KEY_PRODUCT_CREATE_RES_SUBSCRIPTION_ID = 'subscription_id' satisfies keyof ProductCreateRes;

export const KEYS_PRODUCT_CREATE_RES = [
  KEY_PRODUCT_CREATE_RES_PRODUCT_NAME,
  KEY_PRODUCT_CREATE_RES_SUBSCRIBABLE_ID,
  KEY_PRODUCT_CREATE_RES_SUBSCRIPTION_ID,
] as const satisfies (keyof ProductCreateRes)[];

export const KEY_PUBLIC_AUTH_REQUEST_FORM_CLIENT_ID = 'client_id' satisfies keyof PublicAuthRequestForm;
export const KEY_PUBLIC_AUTH_REQUEST_FORM_CLIENT_SECRET = 'client_secret' satisfies keyof PublicAuthRequestForm;
export const KEY_PUBLIC_AUTH_REQUEST_FORM_GRANT_TYPE = 'grant_type' satisfies keyof PublicAuthRequestForm;

export const KEYS_PUBLIC_AUTH_REQUEST_FORM = [
  KEY_PUBLIC_AUTH_REQUEST_FORM_CLIENT_ID,
  KEY_PUBLIC_AUTH_REQUEST_FORM_CLIENT_SECRET,
  KEY_PUBLIC_AUTH_REQUEST_FORM_GRANT_TYPE,
] as const satisfies (keyof PublicAuthRequestForm)[];

export const KEY_PUBLIC_PERMISSION_SET_PERMISSIONS = 'permissions' satisfies keyof PublicPermissionSet;

export const KEYS_PUBLIC_PERMISSION_SET = [
  KEY_PUBLIC_PERMISSION_SET_PERMISSIONS,
] as const satisfies (keyof PublicPermissionSet)[];

export const KEY_PUBLIC_REPORT_LIST_RES_PAGINATION = 'pagination' satisfies keyof PublicReportListRes;
export const KEY_PUBLIC_REPORT_LIST_RES_RESULTS = 'results' satisfies keyof PublicReportListRes;

export const KEYS_PUBLIC_REPORT_LIST_RES = [
  KEY_PUBLIC_REPORT_LIST_RES_PAGINATION,
  KEY_PUBLIC_REPORT_LIST_RES_RESULTS,
] as const satisfies (keyof PublicReportListRes)[];

export const KEY_PUBLIC_REPORT_RES_CREATED_ON = 'created_on' satisfies keyof PublicReportRes;
export const KEY_PUBLIC_REPORT_RES_FILE_SIZE_BYTES = 'file_size_bytes' satisfies keyof PublicReportRes;
export const KEY_PUBLIC_REPORT_RES_GENERATED_ON = 'generated_on' satisfies keyof PublicReportRes;
export const KEY_PUBLIC_REPORT_RES_ORGANIZATION_ID = 'organization_id' satisfies keyof PublicReportRes;
export const KEY_PUBLIC_REPORT_RES_RECORD_COUNT = 'record_count' satisfies keyof PublicReportRes;
export const KEY_PUBLIC_REPORT_RES_REPORT_ID = 'report_id' satisfies keyof PublicReportRes;
export const KEY_PUBLIC_REPORT_RES_REPORT_TYPE = 'report_type' satisfies keyof PublicReportRes;
export const KEY_PUBLIC_REPORT_RES_STATUS = 'status' satisfies keyof PublicReportRes;
export const KEY_PUBLIC_REPORT_RES_TRIGGER_TYPE = 'trigger_type' satisfies keyof PublicReportRes;
export const KEY_PUBLIC_REPORT_RES_UPDATED_ON = 'updated_on' satisfies keyof PublicReportRes;

export const KEYS_PUBLIC_REPORT_RES = [
  KEY_PUBLIC_REPORT_RES_CREATED_ON,
  KEY_PUBLIC_REPORT_RES_FILE_SIZE_BYTES,
  KEY_PUBLIC_REPORT_RES_GENERATED_ON,
  KEY_PUBLIC_REPORT_RES_ORGANIZATION_ID,
  KEY_PUBLIC_REPORT_RES_RECORD_COUNT,
  KEY_PUBLIC_REPORT_RES_REPORT_ID,
  KEY_PUBLIC_REPORT_RES_REPORT_TYPE,
  KEY_PUBLIC_REPORT_RES_STATUS,
  KEY_PUBLIC_REPORT_RES_TRIGGER_TYPE,
  KEY_PUBLIC_REPORT_RES_UPDATED_ON,
] as const satisfies (keyof PublicReportRes)[];

export const KEY_PUBLIC_ROLE_ASSIGNMENT_MANAGED_BY_SSO = 'managed_by_sso' satisfies keyof PublicRoleAssignment;
export const KEY_PUBLIC_ROLE_ASSIGNMENT_ROLE = 'role' satisfies keyof PublicRoleAssignment;

export const KEYS_PUBLIC_ROLE_ASSIGNMENT = [
  KEY_PUBLIC_ROLE_ASSIGNMENT_MANAGED_BY_SSO,
  KEY_PUBLIC_ROLE_ASSIGNMENT_ROLE,
] as const satisfies (keyof PublicRoleAssignment)[];

export const KEY_PUBLIC_ROLE_ASSIGNMENT_REQUEST_ROLE = 'role' satisfies keyof PublicRoleAssignmentRequest;

export const KEYS_PUBLIC_ROLE_ASSIGNMENT_REQUEST = [
  KEY_PUBLIC_ROLE_ASSIGNMENT_REQUEST_ROLE,
] as const satisfies (keyof PublicRoleAssignmentRequest)[];

export const KEY_PUBLIC_ROLE_DEFINITION_BUILT_IN = 'built_in' satisfies keyof PublicRoleDefinition;
export const KEY_PUBLIC_ROLE_DEFINITION_CREATED_ON = 'created_on' satisfies keyof PublicRoleDefinition;
export const KEY_PUBLIC_ROLE_DEFINITION_DESCRIPTION = 'description' satisfies keyof PublicRoleDefinition;
export const KEY_PUBLIC_ROLE_DEFINITION_LABEL = 'label' satisfies keyof PublicRoleDefinition;
export const KEY_PUBLIC_ROLE_DEFINITION_NAME = 'name' satisfies keyof PublicRoleDefinition;
export const KEY_PUBLIC_ROLE_DEFINITION_OWN_ORGANIZATION = 'own_organization' satisfies keyof PublicRoleDefinition;
export const KEY_PUBLIC_ROLE_DEFINITION_PERMISSIONS = 'permissions' satisfies keyof PublicRoleDefinition;
export const KEY_PUBLIC_ROLE_DEFINITION_SUB_ORGANIZATIONS = 'sub_organizations' satisfies keyof PublicRoleDefinition;
export const KEY_PUBLIC_ROLE_DEFINITION_UPDATED_ON = 'updated_on' satisfies keyof PublicRoleDefinition;

export const KEYS_PUBLIC_ROLE_DEFINITION = [
  KEY_PUBLIC_ROLE_DEFINITION_BUILT_IN,
  KEY_PUBLIC_ROLE_DEFINITION_CREATED_ON,
  KEY_PUBLIC_ROLE_DEFINITION_DESCRIPTION,
  KEY_PUBLIC_ROLE_DEFINITION_LABEL,
  KEY_PUBLIC_ROLE_DEFINITION_NAME,
  KEY_PUBLIC_ROLE_DEFINITION_OWN_ORGANIZATION,
  KEY_PUBLIC_ROLE_DEFINITION_PERMISSIONS,
  KEY_PUBLIC_ROLE_DEFINITION_SUB_ORGANIZATIONS,
  KEY_PUBLIC_ROLE_DEFINITION_UPDATED_ON,
] as const satisfies (keyof PublicRoleDefinition)[];

export const KEY_RDAP_BASE_RDAP_SERVER = 'rdap_server' satisfies keyof RdapBase;

export const KEYS_RDAP_BASE = [
  KEY_RDAP_BASE_RDAP_SERVER,
] as const satisfies (keyof RdapBase)[];

export const KEY_REALTIME_REGISTER_CREDENTIAL_CREATE_CREDENTIALS = 'credentials' satisfies keyof RealtimeRegisterCredentialCreate;
export const KEY_REALTIME_REGISTER_CREDENTIAL_CREATE_NAME = 'name' satisfies keyof RealtimeRegisterCredentialCreate;
export const KEY_REALTIME_REGISTER_CREDENTIAL_CREATE_REGISTRAR = 'registrar' satisfies keyof RealtimeRegisterCredentialCreate;

export const KEYS_REALTIME_REGISTER_CREDENTIAL_CREATE = [
  KEY_REALTIME_REGISTER_CREDENTIAL_CREATE_CREDENTIALS,
  KEY_REALTIME_REGISTER_CREDENTIAL_CREATE_NAME,
  KEY_REALTIME_REGISTER_CREDENTIAL_CREATE_REGISTRAR,
] as const satisfies (keyof RealtimeRegisterCredentialCreate)[];

export const KEY_REALTIME_REGISTER_CREDENTIAL_UPDATE_CREDENTIALS = 'credentials' satisfies keyof RealtimeRegisterCredentialUpdate;
export const KEY_REALTIME_REGISTER_CREDENTIAL_UPDATE_REGISTRAR = 'registrar' satisfies keyof RealtimeRegisterCredentialUpdate;

export const KEYS_REALTIME_REGISTER_CREDENTIAL_UPDATE = [
  KEY_REALTIME_REGISTER_CREDENTIAL_UPDATE_CREDENTIALS,
  KEY_REALTIME_REGISTER_CREDENTIAL_UPDATE_REGISTRAR,
] as const satisfies (keyof RealtimeRegisterCredentialUpdate)[];

export const KEY_REALTIME_REGISTER_CREDENTIALS_API_KEY = 'api_key' satisfies keyof RealtimeRegisterCredentials;

export const KEYS_REALTIME_REGISTER_CREDENTIALS = [
  KEY_REALTIME_REGISTER_CREDENTIALS_API_KEY,
] as const satisfies (keyof RealtimeRegisterCredentials)[];

export const KEY_REGISTRANT_CHANGE_DETAILS_CONFIRMATION_DEADLINE = 'confirmation_deadline' satisfies keyof RegistrantChangeDetails;
export const KEY_REGISTRANT_CHANGE_DETAILS_CONFIRMATION_METHOD = 'confirmation_method' satisfies keyof RegistrantChangeDetails;
export const KEY_REGISTRANT_CHANGE_DETAILS_DETAIL_TYPE = 'detail_type' satisfies keyof RegistrantChangeDetails;
export const KEY_REGISTRANT_CHANGE_DETAILS_NEW_REGISTRANT_ID = 'new_registrant_id' satisfies keyof RegistrantChangeDetails;
export const KEY_REGISTRANT_CHANGE_DETAILS_NOTIFICATION_TYPE = 'notification_type' satisfies keyof RegistrantChangeDetails;
export const KEY_REGISTRANT_CHANGE_DETAILS_PRIOR_REGISTRANT_ID = 'prior_registrant_id' satisfies keyof RegistrantChangeDetails;
export const KEY_REGISTRANT_CHANGE_DETAILS_REGISTRANT_CHANGE_ID = 'registrant_change_id' satisfies keyof RegistrantChangeDetails;
export const KEY_REGISTRANT_CHANGE_DETAILS_STATUS = 'status' satisfies keyof RegistrantChangeDetails;
export const KEY_REGISTRANT_CHANGE_DETAILS_TRANSFER_LOCK_OPT_OUT = 'transfer_lock_opt_out' satisfies keyof RegistrantChangeDetails;
export const KEY_REGISTRANT_CHANGE_DETAILS_TRANSFER_LOCK_UNTIL = 'transfer_lock_until' satisfies keyof RegistrantChangeDetails;

export const KEYS_REGISTRANT_CHANGE_DETAILS = [
  KEY_REGISTRANT_CHANGE_DETAILS_CONFIRMATION_DEADLINE,
  KEY_REGISTRANT_CHANGE_DETAILS_CONFIRMATION_METHOD,
  KEY_REGISTRANT_CHANGE_DETAILS_DETAIL_TYPE,
  KEY_REGISTRANT_CHANGE_DETAILS_NEW_REGISTRANT_ID,
  KEY_REGISTRANT_CHANGE_DETAILS_NOTIFICATION_TYPE,
  KEY_REGISTRANT_CHANGE_DETAILS_PRIOR_REGISTRANT_ID,
  KEY_REGISTRANT_CHANGE_DETAILS_REGISTRANT_CHANGE_ID,
  KEY_REGISTRANT_CHANGE_DETAILS_STATUS,
  KEY_REGISTRANT_CHANGE_DETAILS_TRANSFER_LOCK_OPT_OUT,
  KEY_REGISTRANT_CHANGE_DETAILS_TRANSFER_LOCK_UNTIL,
] as const satisfies (keyof RegistrantChangeDetails)[];

export const KEY_REGISTRANT_CHANGE_FIELD_KEY = 'key' satisfies keyof RegistrantChangeField;
export const KEY_REGISTRANT_CHANGE_FIELD_REQUIRED = 'required' satisfies keyof RegistrantChangeField;
export const KEY_REGISTRANT_CHANGE_FIELD_TYPE = 'type' satisfies keyof RegistrantChangeField;
export const KEY_REGISTRANT_CHANGE_FIELD_VALUES = 'values' satisfies keyof RegistrantChangeField;

export const KEYS_REGISTRANT_CHANGE_FIELD = [
  KEY_REGISTRANT_CHANGE_FIELD_KEY,
  KEY_REGISTRANT_CHANGE_FIELD_REQUIRED,
  KEY_REGISTRANT_CHANGE_FIELD_TYPE,
  KEY_REGISTRANT_CHANGE_FIELD_VALUES,
] as const satisfies (keyof RegistrantChangeField)[];

export const KEY_REGISTRANT_CHANGE_POLICY_BASE_CONFIRMATION = 'confirmation' satisfies keyof RegistrantChangePolicyBase;
export const KEY_REGISTRANT_CHANGE_POLICY_BASE_CONFIRMATION_FIELDS = 'confirmation_fields' satisfies keyof RegistrantChangePolicyBase;
export const KEY_REGISTRANT_CHANGE_POLICY_BASE_CONFIRMATION_WINDOW = 'confirmation_window' satisfies keyof RegistrantChangePolicyBase;
export const KEY_REGISTRANT_CHANGE_POLICY_BASE_DESIGNATED_AGENT_ALLOWED = 'designated_agent_allowed' satisfies keyof RegistrantChangePolicyBase;
export const KEY_REGISTRANT_CHANGE_POLICY_BASE_FEE = 'fee' satisfies keyof RegistrantChangePolicyBase;
export const KEY_REGISTRANT_CHANGE_POLICY_BASE_PRIOR_REGISTRANT_NOTICE = 'prior_registrant_notice' satisfies keyof RegistrantChangePolicyBase;
export const KEY_REGISTRANT_CHANGE_POLICY_BASE_RENEWS_DOMAIN = 'renews_domain' satisfies keyof RegistrantChangePolicyBase;
export const KEY_REGISTRANT_CHANGE_POLICY_BASE_REQUEST_FIELDS = 'request_fields' satisfies keyof RegistrantChangePolicyBase;
export const KEY_REGISTRANT_CHANGE_POLICY_BASE_TRANSFER_LOCK_AFTER_CHANGE = 'transfer_lock_after_change' satisfies keyof RegistrantChangePolicyBase;

export const KEYS_REGISTRANT_CHANGE_POLICY_BASE = [
  KEY_REGISTRANT_CHANGE_POLICY_BASE_CONFIRMATION,
  KEY_REGISTRANT_CHANGE_POLICY_BASE_CONFIRMATION_FIELDS,
  KEY_REGISTRANT_CHANGE_POLICY_BASE_CONFIRMATION_WINDOW,
  KEY_REGISTRANT_CHANGE_POLICY_BASE_DESIGNATED_AGENT_ALLOWED,
  KEY_REGISTRANT_CHANGE_POLICY_BASE_FEE,
  KEY_REGISTRANT_CHANGE_POLICY_BASE_PRIOR_REGISTRANT_NOTICE,
  KEY_REGISTRANT_CHANGE_POLICY_BASE_RENEWS_DOMAIN,
  KEY_REGISTRANT_CHANGE_POLICY_BASE_REQUEST_FIELDS,
  KEY_REGISTRANT_CHANGE_POLICY_BASE_TRANSFER_LOCK_AFTER_CHANGE,
] as const satisfies (keyof RegistrantChangePolicyBase)[];

export const KEY_REGISTRAR_CONTACT_CITY = 'city' satisfies keyof RegistrarContact;
export const KEY_REGISTRAR_CONTACT_COUNTRY = 'country' satisfies keyof RegistrarContact;
export const KEY_REGISTRAR_CONTACT_EMAIL = 'email' satisfies keyof RegistrarContact;
export const KEY_REGISTRAR_CONTACT_FAX = 'fax' satisfies keyof RegistrarContact;
export const KEY_REGISTRAR_CONTACT_FIRST_NAME = 'first_name' satisfies keyof RegistrarContact;
export const KEY_REGISTRAR_CONTACT_ID = 'id' satisfies keyof RegistrarContact;
export const KEY_REGISTRAR_CONTACT_LAST_NAME = 'last_name' satisfies keyof RegistrarContact;
export const KEY_REGISTRAR_CONTACT_ORG = 'org' satisfies keyof RegistrarContact;
export const KEY_REGISTRAR_CONTACT_PHONE = 'phone' satisfies keyof RegistrarContact;
export const KEY_REGISTRAR_CONTACT_POSTAL_CODE = 'postal_code' satisfies keyof RegistrarContact;
export const KEY_REGISTRAR_CONTACT_STATE = 'state' satisfies keyof RegistrarContact;
export const KEY_REGISTRAR_CONTACT_STREET = 'street' satisfies keyof RegistrarContact;
export const KEY_REGISTRAR_CONTACT_TITLE = 'title' satisfies keyof RegistrarContact;

export const KEYS_REGISTRAR_CONTACT = [
  KEY_REGISTRAR_CONTACT_CITY,
  KEY_REGISTRAR_CONTACT_COUNTRY,
  KEY_REGISTRAR_CONTACT_EMAIL,
  KEY_REGISTRAR_CONTACT_FAX,
  KEY_REGISTRAR_CONTACT_FIRST_NAME,
  KEY_REGISTRAR_CONTACT_ID,
  KEY_REGISTRAR_CONTACT_LAST_NAME,
  KEY_REGISTRAR_CONTACT_ORG,
  KEY_REGISTRAR_CONTACT_PHONE,
  KEY_REGISTRAR_CONTACT_POSTAL_CODE,
  KEY_REGISTRAR_CONTACT_STATE,
  KEY_REGISTRAR_CONTACT_STREET,
  KEY_REGISTRAR_CONTACT_TITLE,
] as const satisfies (keyof RegistrarContact)[];

export const KEY_REGISTRAR_CREDENTIAL_CREATED_ON = 'created_on' satisfies keyof RegistrarCredential;
export const KEY_REGISTRAR_CREDENTIAL_NAME = 'name' satisfies keyof RegistrarCredential;
export const KEY_REGISTRAR_CREDENTIAL_ORGANIZATION_ID = 'organization_id' satisfies keyof RegistrarCredential;
export const KEY_REGISTRAR_CREDENTIAL_REGISTRAR = 'registrar' satisfies keyof RegistrarCredential;
export const KEY_REGISTRAR_CREDENTIAL_REGISTRAR_CREDENTIAL_ID = 'registrar_credential_id' satisfies keyof RegistrarCredential;
export const KEY_REGISTRAR_CREDENTIAL_TRANSFER_ON_RENEWAL = 'transfer_on_renewal' satisfies keyof RegistrarCredential;
export const KEY_REGISTRAR_CREDENTIAL_UPDATED_ON = 'updated_on' satisfies keyof RegistrarCredential;

export const KEYS_REGISTRAR_CREDENTIAL = [
  KEY_REGISTRAR_CREDENTIAL_CREATED_ON,
  KEY_REGISTRAR_CREDENTIAL_NAME,
  KEY_REGISTRAR_CREDENTIAL_ORGANIZATION_ID,
  KEY_REGISTRAR_CREDENTIAL_REGISTRAR,
  KEY_REGISTRAR_CREDENTIAL_REGISTRAR_CREDENTIAL_ID,
  KEY_REGISTRAR_CREDENTIAL_TRANSFER_ON_RENEWAL,
  KEY_REGISTRAR_CREDENTIAL_UPDATED_ON,
] as const satisfies (keyof RegistrarCredential)[];

export const KEY_REGISTRAR_CREDENTIAL_SETTINGS_UPDATE_TRANSFER_ON_RENEWAL = 'transfer_on_renewal' satisfies keyof RegistrarCredentialSettingsUpdate;

export const KEYS_REGISTRAR_CREDENTIAL_SETTINGS_UPDATE = [
  KEY_REGISTRAR_CREDENTIAL_SETTINGS_UPDATE_TRANSFER_ON_RENEWAL,
] as const satisfies (keyof RegistrarCredentialSettingsUpdate)[];

export const KEY_REGISTRAR_DOMAIN_CONTACTS = 'contacts' satisfies keyof RegistrarDomain;
export const KEY_REGISTRAR_DOMAIN_CONTACTS_DEDUP = 'contacts_dedup' satisfies keyof RegistrarDomain;
export const KEY_REGISTRAR_DOMAIN_EXPIRY_DATE = 'expiry_date' satisfies keyof RegistrarDomain;
export const KEY_REGISTRAR_DOMAIN_NAME = 'name' satisfies keyof RegistrarDomain;
export const KEY_REGISTRAR_DOMAIN_NAMESERVERS = 'nameservers' satisfies keyof RegistrarDomain;
export const KEY_REGISTRAR_DOMAIN_REGISTRAR = 'registrar' satisfies keyof RegistrarDomain;
export const KEY_REGISTRAR_DOMAIN_STATUSES = 'statuses' satisfies keyof RegistrarDomain;
export const KEY_REGISTRAR_DOMAIN_ZONE = 'zone' satisfies keyof RegistrarDomain;

export const KEYS_REGISTRAR_DOMAIN = [
  KEY_REGISTRAR_DOMAIN_CONTACTS,
  KEY_REGISTRAR_DOMAIN_CONTACTS_DEDUP,
  KEY_REGISTRAR_DOMAIN_EXPIRY_DATE,
  KEY_REGISTRAR_DOMAIN_NAME,
  KEY_REGISTRAR_DOMAIN_NAMESERVERS,
  KEY_REGISTRAR_DOMAIN_REGISTRAR,
  KEY_REGISTRAR_DOMAIN_STATUSES,
  KEY_REGISTRAR_DOMAIN_ZONE,
] as const satisfies (keyof RegistrarDomain)[];

export const KEY_REGISTRAR_ERROR_CODE = 'code' satisfies keyof RegistrarError;
export const KEY_REGISTRAR_ERROR_MESSAGE = 'message' satisfies keyof RegistrarError;
export const KEY_REGISTRAR_ERROR_REFERENCE = 'reference' satisfies keyof RegistrarError;

export const KEYS_REGISTRAR_ERROR = [
  KEY_REGISTRAR_ERROR_CODE,
  KEY_REGISTRAR_ERROR_MESSAGE,
  KEY_REGISTRAR_ERROR_REFERENCE,
] as const satisfies (keyof RegistrarError)[];

export const KEY_REGISTRAR_NAMESERVER_HOSTNAME = 'hostname' satisfies keyof RegistrarNameserver;
export const KEY_REGISTRAR_NAMESERVER_IP_ADDRESSES = 'ip_addresses' satisfies keyof RegistrarNameserver;

export const KEYS_REGISTRAR_NAMESERVER = [
  KEY_REGISTRAR_NAMESERVER_HOSTNAME,
  KEY_REGISTRAR_NAMESERVER_IP_ADDRESSES,
] as const satisfies (keyof RegistrarNameserver)[];

export const KEY_REGISTRAR_RR_SET_NAME = 'name' satisfies keyof RegistrarRRSet;
export const KEY_REGISTRAR_RR_SET_RECORDS = 'records' satisfies keyof RegistrarRRSet;
export const KEY_REGISTRAR_RR_SET_TTL = 'ttl' satisfies keyof RegistrarRRSet;
export const KEY_REGISTRAR_RR_SET_TYPE = 'type' satisfies keyof RegistrarRRSet;

export const KEYS_REGISTRAR_RR_SET = [
  KEY_REGISTRAR_RR_SET_NAME,
  KEY_REGISTRAR_RR_SET_RECORDS,
  KEY_REGISTRAR_RR_SET_TTL,
  KEY_REGISTRAR_RR_SET_TYPE,
] as const satisfies (keyof RegistrarRRSet)[];

export const KEY_REGISTRAR_RECORD_RDATA = 'rdata' satisfies keyof RegistrarRecord;

export const KEYS_REGISTRAR_RECORD = [
  KEY_REGISTRAR_RECORD_RDATA,
] as const satisfies (keyof RegistrarRecord)[];

export const KEY_REGISTRAR_ZONE_NAME = 'name' satisfies keyof RegistrarZone;
export const KEY_REGISTRAR_ZONE_RRSETS = 'rrsets' satisfies keyof RegistrarZone;

export const KEYS_REGISTRAR_ZONE = [
  KEY_REGISTRAR_ZONE_NAME,
  KEY_REGISTRAR_ZONE_RRSETS,
] as const satisfies (keyof RegistrarZone)[];

export const KEY_REGISTRY_LOCK_BASE_PREVENTS = 'prevents' satisfies keyof RegistryLockBase;
export const KEY_REGISTRY_LOCK_BASE_REMOVAL_PROCESS = 'removal_process' satisfies keyof RegistryLockBase;
export const KEY_REGISTRY_LOCK_BASE_REQUIRES_MANUAL_REQUEST = 'requires_manual_request' satisfies keyof RegistryLockBase;
export const KEY_REGISTRY_LOCK_BASE_SUPPORTED = 'supported' satisfies keyof RegistryLockBase;

export const KEYS_REGISTRY_LOCK_BASE = [
  KEY_REGISTRY_LOCK_BASE_PREVENTS,
  KEY_REGISTRY_LOCK_BASE_REMOVAL_PROCESS,
  KEY_REGISTRY_LOCK_BASE_REQUIRES_MANUAL_REQUEST,
  KEY_REGISTRY_LOCK_BASE_SUPPORTED,
] as const satisfies (keyof RegistryLockBase)[];

export const KEY_REQUEST_HISTORY_CLIENT_IP = 'client_ip' satisfies keyof RequestHistory;
export const KEY_REQUEST_HISTORY_DURATION = 'duration' satisfies keyof RequestHistory;
export const KEY_REQUEST_HISTORY_METHOD = 'method' satisfies keyof RequestHistory;
export const KEY_REQUEST_HISTORY_PATH = 'path' satisfies keyof RequestHistory;
export const KEY_REQUEST_HISTORY_PERFORMED_BY_ID = 'performed_by_id' satisfies keyof RequestHistory;
export const KEY_REQUEST_HISTORY_PERFORMED_BY_TYPE = 'performed_by_type' satisfies keyof RequestHistory;
export const KEY_REQUEST_HISTORY_REQUEST_BODY = 'request_body' satisfies keyof RequestHistory;
export const KEY_REQUEST_HISTORY_REQUEST_COMPLETED_AT = 'request_completed_at' satisfies keyof RequestHistory;
export const KEY_REQUEST_HISTORY_REQUEST_STARTED_AT = 'request_started_at' satisfies keyof RequestHistory;
export const KEY_REQUEST_HISTORY_RESPONSE_BODY = 'response_body' satisfies keyof RequestHistory;
export const KEY_REQUEST_HISTORY_SERVER_REQUEST_ID = 'server_request_id' satisfies keyof RequestHistory;
export const KEY_REQUEST_HISTORY_STATUS_CODE = 'status_code' satisfies keyof RequestHistory;

export const KEYS_REQUEST_HISTORY = [
  KEY_REQUEST_HISTORY_CLIENT_IP,
  KEY_REQUEST_HISTORY_DURATION,
  KEY_REQUEST_HISTORY_METHOD,
  KEY_REQUEST_HISTORY_PATH,
  KEY_REQUEST_HISTORY_PERFORMED_BY_ID,
  KEY_REQUEST_HISTORY_PERFORMED_BY_TYPE,
  KEY_REQUEST_HISTORY_REQUEST_BODY,
  KEY_REQUEST_HISTORY_REQUEST_COMPLETED_AT,
  KEY_REQUEST_HISTORY_REQUEST_STARTED_AT,
  KEY_REQUEST_HISTORY_RESPONSE_BODY,
  KEY_REQUEST_HISTORY_SERVER_REQUEST_ID,
  KEY_REQUEST_HISTORY_STATUS_CODE,
] as const satisfies (keyof RequestHistory)[];

export const KEY_REQUIRED_CLAIM_ACCEPTED_PROOFS = 'accepted_proofs' satisfies keyof RequiredClaim;
export const KEY_REQUIRED_CLAIM_CLAIM = 'claim' satisfies keyof RequiredClaim;

export const KEYS_REQUIRED_CLAIM = [
  KEY_REQUIRED_CLAIM_ACCEPTED_PROOFS,
  KEY_REQUIRED_CLAIM_CLAIM,
] as const satisfies (keyof RequiredClaim)[];

export const KEY_RESERVED_DOMAINS_BASE_SOURCE = 'source' satisfies keyof ReservedDomainsBase;
export const KEY_RESERVED_DOMAINS_BASE_SUPPORTED = 'supported' satisfies keyof ReservedDomainsBase;
export const KEY_RESERVED_DOMAINS_BASE_URL = 'url' satisfies keyof ReservedDomainsBase;

export const KEYS_RESERVED_DOMAINS_BASE = [
  KEY_RESERVED_DOMAINS_BASE_SOURCE,
  KEY_RESERVED_DOMAINS_BASE_SUPPORTED,
  KEY_RESERVED_DOMAINS_BASE_URL,
] as const satisfies (keyof ReservedDomainsBase)[];

export const KEY_RGP_OPERATIONS_REPORT = 'report' satisfies keyof RgpOperations;
export const KEY_RGP_OPERATIONS_REQUEST = 'request' satisfies keyof RgpOperations;

export const KEYS_RGP_OPERATIONS = [
  KEY_RGP_OPERATIONS_REPORT,
  KEY_RGP_OPERATIONS_REQUEST,
] as const satisfies (keyof RgpOperations)[];

export const KEY_SET_RENEWAL_MODE_REQ_RENEWAL_MODE = 'renewal_mode' satisfies keyof SetRenewalModeReq;

export const KEYS_SET_RENEWAL_MODE_REQ = [
  KEY_SET_RENEWAL_MODE_REQ_RENEWAL_MODE,
] as const satisfies (keyof SetRenewalModeReq)[];

export const KEY_SET_VANITY_NAMESERVER_SET_DEFAULT_RES_VANITY_NAMESERVER_SET = 'vanity_nameserver_set' satisfies keyof SetVanityNameserverSetDefaultRes;

export const KEYS_SET_VANITY_NAMESERVER_SET_DEFAULT_RES = [
  KEY_SET_VANITY_NAMESERVER_SET_DEFAULT_RES_VANITY_NAMESERVER_SET,
] as const satisfies (keyof SetVanityNameserverSetDefaultRes)[];

export const KEY_SIGNUP_CREATE_AGREEMENTS = 'agreements' satisfies keyof SignupCreate;
export const KEY_SIGNUP_CREATE_ORGANIZATION = 'organization' satisfies keyof SignupCreate;
export const KEY_SIGNUP_CREATE_TERMS_OF_SERVICE = 'terms_of_service' satisfies keyof SignupCreate;
export const KEY_SIGNUP_CREATE_USER = 'user' satisfies keyof SignupCreate;

export const KEYS_SIGNUP_CREATE = [
  KEY_SIGNUP_CREATE_AGREEMENTS,
  KEY_SIGNUP_CREATE_ORGANIZATION,
  KEY_SIGNUP_CREATE_TERMS_OF_SERVICE,
  KEY_SIGNUP_CREATE_USER,
] as const satisfies (keyof SignupCreate)[];

export const KEY_SIGNUP_ORGANIZATION_CREATE_ADDRESS_1 = 'address_1' satisfies keyof SignupOrganizationCreate;
export const KEY_SIGNUP_ORGANIZATION_CREATE_ADDRESS_2 = 'address_2' satisfies keyof SignupOrganizationCreate;
export const KEY_SIGNUP_ORGANIZATION_CREATE_ATTRIBUTES = 'attributes' satisfies keyof SignupOrganizationCreate;
export const KEY_SIGNUP_ORGANIZATION_CREATE_BILLING_MODE = 'billing_mode' satisfies keyof SignupOrganizationCreate;
export const KEY_SIGNUP_ORGANIZATION_CREATE_BUSINESS_NUMBER = 'business_number' satisfies keyof SignupOrganizationCreate;
export const KEY_SIGNUP_ORGANIZATION_CREATE_CITY = 'city' satisfies keyof SignupOrganizationCreate;
export const KEY_SIGNUP_ORGANIZATION_CREATE_COUNTRY_CODE = 'country_code' satisfies keyof SignupOrganizationCreate;
export const KEY_SIGNUP_ORGANIZATION_CREATE_CURRENCY = 'currency' satisfies keyof SignupOrganizationCreate;
export const KEY_SIGNUP_ORGANIZATION_CREATE_DEFAULT_LOCALE = 'default_locale' satisfies keyof SignupOrganizationCreate;
export const KEY_SIGNUP_ORGANIZATION_CREATE_NAME = 'name' satisfies keyof SignupOrganizationCreate;
export const KEY_SIGNUP_ORGANIZATION_CREATE_PARENT_ORGANIZATION_ID = 'parent_organization_id' satisfies keyof SignupOrganizationCreate;
export const KEY_SIGNUP_ORGANIZATION_CREATE_POSTAL_CODE = 'postal_code' satisfies keyof SignupOrganizationCreate;
export const KEY_SIGNUP_ORGANIZATION_CREATE_STATE = 'state' satisfies keyof SignupOrganizationCreate;
export const KEY_SIGNUP_ORGANIZATION_CREATE_TAX_ID = 'tax_id' satisfies keyof SignupOrganizationCreate;
export const KEY_SIGNUP_ORGANIZATION_CREATE_TAX_ID_TYPE = 'tax_id_type' satisfies keyof SignupOrganizationCreate;
export const KEY_SIGNUP_ORGANIZATION_CREATE_USERS = 'users' satisfies keyof SignupOrganizationCreate;

export const KEYS_SIGNUP_ORGANIZATION_CREATE = [
  KEY_SIGNUP_ORGANIZATION_CREATE_ADDRESS_1,
  KEY_SIGNUP_ORGANIZATION_CREATE_ADDRESS_2,
  KEY_SIGNUP_ORGANIZATION_CREATE_ATTRIBUTES,
  KEY_SIGNUP_ORGANIZATION_CREATE_BILLING_MODE,
  KEY_SIGNUP_ORGANIZATION_CREATE_BUSINESS_NUMBER,
  KEY_SIGNUP_ORGANIZATION_CREATE_CITY,
  KEY_SIGNUP_ORGANIZATION_CREATE_COUNTRY_CODE,
  KEY_SIGNUP_ORGANIZATION_CREATE_CURRENCY,
  KEY_SIGNUP_ORGANIZATION_CREATE_DEFAULT_LOCALE,
  KEY_SIGNUP_ORGANIZATION_CREATE_NAME,
  KEY_SIGNUP_ORGANIZATION_CREATE_PARENT_ORGANIZATION_ID,
  KEY_SIGNUP_ORGANIZATION_CREATE_POSTAL_CODE,
  KEY_SIGNUP_ORGANIZATION_CREATE_STATE,
  KEY_SIGNUP_ORGANIZATION_CREATE_TAX_ID,
  KEY_SIGNUP_ORGANIZATION_CREATE_TAX_ID_TYPE,
  KEY_SIGNUP_ORGANIZATION_CREATE_USERS,
] as const satisfies (keyof SignupOrganizationCreate)[];

export const KEY_SIGNUP_ORGANIZATION = 'organization' satisfies keyof Signup;
export const KEY_SIGNUP_USER = 'user' satisfies keyof Signup;

export const KEYS_SIGNUP = [
  KEY_SIGNUP_ORGANIZATION,
  KEY_SIGNUP_USER,
] as const satisfies (keyof Signup)[];

export const KEY_SLD_LENGTH_MAX = 'max' satisfies keyof SldLength;
export const KEY_SLD_LENGTH_MIN = 'min' satisfies keyof SldLength;

export const KEYS_SLD_LENGTH = [
  KEY_SLD_LENGTH_MAX,
  KEY_SLD_LENGTH_MIN,
] as const satisfies (keyof SldLength)[];

export const KEY_STATUS_CHANGES_ADD = 'add' satisfies keyof StatusChanges;
export const KEY_STATUS_CHANGES_REMOVE = 'remove' satisfies keyof StatusChanges;

export const KEYS_STATUS_CHANGES = [
  KEY_STATUS_CHANGES_ADD,
  KEY_STATUS_CHANGES_REMOVE,
] as const satisfies (keyof StatusChanges)[];

export const KEY_STATUS_TAG_COLOR = 'color' satisfies keyof StatusTag;
export const KEY_STATUS_TAG_DESCRIPTION = 'description' satisfies keyof StatusTag;
export const KEY_STATUS_TAG_LABEL = 'label' satisfies keyof StatusTag;
export const KEY_STATUS_TAG_TAG_TYPE = 'tag_type' satisfies keyof StatusTag;

export const KEYS_STATUS_TAG = [
  KEY_STATUS_TAG_COLOR,
  KEY_STATUS_TAG_DESCRIPTION,
  KEY_STATUS_TAG_LABEL,
  KEY_STATUS_TAG_TAG_TYPE,
] as const satisfies (keyof StatusTag)[];

export const KEY_SUB_ORGANIZATION_ACCESS_MODE = 'mode' satisfies keyof SubOrganizationAccess;
export const KEY_SUB_ORGANIZATION_ACCESS_ORGANIZATION_IDS = 'organization_ids' satisfies keyof SubOrganizationAccess;

export const KEYS_SUB_ORGANIZATION_ACCESS = [
  KEY_SUB_ORGANIZATION_ACCESS_MODE,
  KEY_SUB_ORGANIZATION_ACCESS_ORGANIZATION_IDS,
] as const satisfies (keyof SubOrganizationAccess)[];

export const KEY_SUPPORT_EMAIL = 'email' satisfies keyof Support;
export const KEY_SUPPORT_HELP_CENTER_URL = 'help_center_url' satisfies keyof Support;
export const KEY_SUPPORT_STATUS_URL = 'status_url' satisfies keyof Support;
export const KEY_SUPPORT_URL = 'url' satisfies keyof Support;

export const KEYS_SUPPORT = [
  KEY_SUPPORT_EMAIL,
  KEY_SUPPORT_HELP_CENTER_URL,
  KEY_SUPPORT_STATUS_URL,
  KEY_SUPPORT_URL,
] as const satisfies (keyof Support)[];

export const KEY_SUPPORT_TICKET_CONTEXT_CONTEXT_ID = 'context_id' satisfies keyof SupportTicketContext;
export const KEY_SUPPORT_TICKET_CONTEXT_CONVERSATION_ID = 'conversation_id' satisfies keyof SupportTicketContext;
export const KEY_SUPPORT_TICKET_CONTEXT_CREATED_AT = 'created_at' satisfies keyof SupportTicketContext;
export const KEY_SUPPORT_TICKET_CONTEXT_KIND = 'kind' satisfies keyof SupportTicketContext;
export const KEY_SUPPORT_TICKET_CONTEXT_ORGANIZATION_ID = 'organization_id' satisfies keyof SupportTicketContext;
export const KEY_SUPPORT_TICKET_CONTEXT_PAYLOAD = 'payload' satisfies keyof SupportTicketContext;
export const KEY_SUPPORT_TICKET_CONTEXT_SENT_AT = 'sent_at' satisfies keyof SupportTicketContext;
export const KEY_SUPPORT_TICKET_CONTEXT_USER_ID = 'user_id' satisfies keyof SupportTicketContext;

export const KEYS_SUPPORT_TICKET_CONTEXT = [
  KEY_SUPPORT_TICKET_CONTEXT_CONTEXT_ID,
  KEY_SUPPORT_TICKET_CONTEXT_CONVERSATION_ID,
  KEY_SUPPORT_TICKET_CONTEXT_CREATED_AT,
  KEY_SUPPORT_TICKET_CONTEXT_KIND,
  KEY_SUPPORT_TICKET_CONTEXT_ORGANIZATION_ID,
  KEY_SUPPORT_TICKET_CONTEXT_PAYLOAD,
  KEY_SUPPORT_TICKET_CONTEXT_SENT_AT,
  KEY_SUPPORT_TICKET_CONTEXT_USER_ID,
] as const satisfies (keyof SupportTicketContext)[];

export const KEY_SUPPORT_TICKET_CONTEXT_PAYLOAD_CATEGORY = 'category' satisfies keyof SupportTicketContextPayload;
export const KEY_SUPPORT_TICKET_CONTEXT_PAYLOAD_CHECKS = 'checks' satisfies keyof SupportTicketContextPayload;
export const KEY_SUPPORT_TICKET_CONTEXT_PAYLOAD_CONTENT = 'content' satisfies keyof SupportTicketContextPayload;
export const KEY_SUPPORT_TICKET_CONTEXT_PAYLOAD_OUTCOME = 'outcome' satisfies keyof SupportTicketContextPayload;
export const KEY_SUPPORT_TICKET_CONTEXT_PAYLOAD_REFERENCES = 'references' satisfies keyof SupportTicketContextPayload;
export const KEY_SUPPORT_TICKET_CONTEXT_PAYLOAD_REPLACES = 'replaces' satisfies keyof SupportTicketContextPayload;
export const KEY_SUPPORT_TICKET_CONTEXT_PAYLOAD_SCHEMA = 'schema' satisfies keyof SupportTicketContextPayload;
export const KEY_SUPPORT_TICKET_CONTEXT_PAYLOAD_SUBJECT = 'subject' satisfies keyof SupportTicketContextPayload;
export const KEY_SUPPORT_TICKET_CONTEXT_PAYLOAD_SUMMARY = 'summary' satisfies keyof SupportTicketContextPayload;

export const KEYS_SUPPORT_TICKET_CONTEXT_PAYLOAD = [
  KEY_SUPPORT_TICKET_CONTEXT_PAYLOAD_CATEGORY,
  KEY_SUPPORT_TICKET_CONTEXT_PAYLOAD_CHECKS,
  KEY_SUPPORT_TICKET_CONTEXT_PAYLOAD_CONTENT,
  KEY_SUPPORT_TICKET_CONTEXT_PAYLOAD_OUTCOME,
  KEY_SUPPORT_TICKET_CONTEXT_PAYLOAD_REFERENCES,
  KEY_SUPPORT_TICKET_CONTEXT_PAYLOAD_REPLACES,
  KEY_SUPPORT_TICKET_CONTEXT_PAYLOAD_SCHEMA,
  KEY_SUPPORT_TICKET_CONTEXT_PAYLOAD_SUBJECT,
  KEY_SUPPORT_TICKET_CONTEXT_PAYLOAD_SUMMARY,
] as const satisfies (keyof SupportTicketContextPayload)[];

export const KEY_SUPPORT_TICKET_REFERENCES_BATCH_IDS = 'batch_ids' satisfies keyof SupportTicketReferences;
export const KEY_SUPPORT_TICKET_REFERENCES_DOMAINS = 'domains' satisfies keyof SupportTicketReferences;
export const KEY_SUPPORT_TICKET_REFERENCES_JOB_IDS = 'job_ids' satisfies keyof SupportTicketReferences;
export const KEY_SUPPORT_TICKET_REFERENCES_REQUEST_IDS = 'request_ids' satisfies keyof SupportTicketReferences;

export const KEYS_SUPPORT_TICKET_REFERENCES = [
  KEY_SUPPORT_TICKET_REFERENCES_BATCH_IDS,
  KEY_SUPPORT_TICKET_REFERENCES_DOMAINS,
  KEY_SUPPORT_TICKET_REFERENCES_JOB_IDS,
  KEY_SUPPORT_TICKET_REFERENCES_REQUEST_IDS,
] as const satisfies (keyof SupportTicketReferences)[];

export const KEY_SYNC_FAILURE_BATCH_ID = 'batch_id' satisfies keyof SyncFailure;
export const KEY_SYNC_FAILURE_CREATED_ON = 'created_on' satisfies keyof SyncFailure;
export const KEY_SYNC_FAILURE_DOMAIN_NAME = 'domain_name' satisfies keyof SyncFailure;
export const KEY_SYNC_FAILURE_ERROR = 'error' satisfies keyof SyncFailure;

export const KEYS_SYNC_FAILURE = [
  KEY_SYNC_FAILURE_BATCH_ID,
  KEY_SYNC_FAILURE_CREATED_ON,
  KEY_SYNC_FAILURE_DOMAIN_NAME,
  KEY_SYNC_FAILURE_ERROR,
] as const satisfies (keyof SyncFailure)[];

export const KEY_SYNC_FAILURE_ERROR_CODE = 'code' satisfies keyof SyncFailureError;
export const KEY_SYNC_FAILURE_ERROR_DETAIL = 'detail' satisfies keyof SyncFailureError;
export const KEY_SYNC_FAILURE_ERROR_REGISTRAR_ERROR = 'registrar_error' satisfies keyof SyncFailureError;
export const KEY_SYNC_FAILURE_ERROR_RETRYABLE = 'retryable' satisfies keyof SyncFailureError;
export const KEY_SYNC_FAILURE_ERROR_STATUS = 'status' satisfies keyof SyncFailureError;
export const KEY_SYNC_FAILURE_ERROR_TITLE = 'title' satisfies keyof SyncFailureError;
export const KEY_SYNC_FAILURE_ERROR_TYPE = 'type' satisfies keyof SyncFailureError;

export const KEYS_SYNC_FAILURE_ERROR = [
  KEY_SYNC_FAILURE_ERROR_CODE,
  KEY_SYNC_FAILURE_ERROR_DETAIL,
  KEY_SYNC_FAILURE_ERROR_REGISTRAR_ERROR,
  KEY_SYNC_FAILURE_ERROR_RETRYABLE,
  KEY_SYNC_FAILURE_ERROR_STATUS,
  KEY_SYNC_FAILURE_ERROR_TITLE,
  KEY_SYNC_FAILURE_ERROR_TYPE,
] as const satisfies (keyof SyncFailureError)[];

export const KEY_SYNC_STATUS_BATCH_ID = 'batch_id' satisfies keyof SyncStatus;
export const KEY_SYNC_STATUS_COMPLETED_ON = 'completed_on' satisfies keyof SyncStatus;
export const KEY_SYNC_STATUS_CREATED_ON = 'created_on' satisfies keyof SyncStatus;
export const KEY_SYNC_STATUS_ERROR_CODE = 'error_code' satisfies keyof SyncStatus;
export const KEY_SYNC_STATUS_ERROR_DETAIL = 'error_detail' satisfies keyof SyncStatus;
export const KEY_SYNC_STATUS_ERROR_MESSAGE = 'error_message' satisfies keyof SyncStatus;
export const KEY_SYNC_STATUS_FAILED = 'failed' satisfies keyof SyncStatus;
export const KEY_SYNC_STATUS_PROGRESS_PERCENTAGE = 'progress_percentage' satisfies keyof SyncStatus;
export const KEY_SYNC_STATUS_QUEUED = 'queued' satisfies keyof SyncStatus;
export const KEY_SYNC_STATUS_RUNNING = 'running' satisfies keyof SyncStatus;
export const KEY_SYNC_STATUS_STATUS = 'status' satisfies keyof SyncStatus;
export const KEY_SYNC_STATUS_SUCCEEDED = 'succeeded' satisfies keyof SyncStatus;
export const KEY_SYNC_STATUS_TOTAL = 'total' satisfies keyof SyncStatus;
export const KEY_SYNC_STATUS_UPDATED_ON = 'updated_on' satisfies keyof SyncStatus;

export const KEYS_SYNC_STATUS = [
  KEY_SYNC_STATUS_BATCH_ID,
  KEY_SYNC_STATUS_COMPLETED_ON,
  KEY_SYNC_STATUS_CREATED_ON,
  KEY_SYNC_STATUS_ERROR_CODE,
  KEY_SYNC_STATUS_ERROR_DETAIL,
  KEY_SYNC_STATUS_ERROR_MESSAGE,
  KEY_SYNC_STATUS_FAILED,
  KEY_SYNC_STATUS_PROGRESS_PERCENTAGE,
  KEY_SYNC_STATUS_QUEUED,
  KEY_SYNC_STATUS_RUNNING,
  KEY_SYNC_STATUS_STATUS,
  KEY_SYNC_STATUS_SUCCEEDED,
  KEY_SYNC_STATUS_TOTAL,
  KEY_SYNC_STATUS_UPDATED_ON,
] as const satisfies (keyof SyncStatus)[];

export const KEY_TAG_CREATE_COLOR = 'color' satisfies keyof TagCreate;
export const KEY_TAG_CREATE_DESCRIPTION = 'description' satisfies keyof TagCreate;
export const KEY_TAG_CREATE_LABEL = 'label' satisfies keyof TagCreate;
export const KEY_TAG_CREATE_TYPE = 'type' satisfies keyof TagCreate;

export const KEYS_TAG_CREATE = [
  KEY_TAG_CREATE_COLOR,
  KEY_TAG_CREATE_DESCRIPTION,
  KEY_TAG_CREATE_LABEL,
  KEY_TAG_CREATE_TYPE,
] as const satisfies (keyof TagCreate)[];

export const KEY_TAG_ENRICHED_COLOR = 'color' satisfies keyof TagEnriched;
export const KEY_TAG_ENRICHED_LABEL = 'label' satisfies keyof TagEnriched;
export const KEY_TAG_ENRICHED_TAG_ID = 'tag_id' satisfies keyof TagEnriched;

export const KEYS_TAG_ENRICHED = [
  KEY_TAG_ENRICHED_COLOR,
  KEY_TAG_ENRICHED_LABEL,
  KEY_TAG_ENRICHED_TAG_ID,
] as const satisfies (keyof TagEnriched)[];

export const KEY_TAG_COLOR = 'color' satisfies keyof Tag;
export const KEY_TAG_CREATED_ON = 'created_on' satisfies keyof Tag;
export const KEY_TAG_DESCRIPTION = 'description' satisfies keyof Tag;
export const KEY_TAG_LABEL = 'label' satisfies keyof Tag;
export const KEY_TAG_OBJECT_COUNT = 'object_count' satisfies keyof Tag;
export const KEY_TAG_TAG_ID = 'tag_id' satisfies keyof Tag;
export const KEY_TAG_TYPE = 'type' satisfies keyof Tag;
export const KEY_TAG_UPDATED_ON = 'updated_on' satisfies keyof Tag;

export const KEYS_TAG = [
  KEY_TAG_COLOR,
  KEY_TAG_CREATED_ON,
  KEY_TAG_DESCRIPTION,
  KEY_TAG_LABEL,
  KEY_TAG_OBJECT_COUNT,
  KEY_TAG_TAG_ID,
  KEY_TAG_TYPE,
  KEY_TAG_UPDATED_ON,
] as const satisfies (keyof Tag)[];

export const KEY_TAG_UPDATE_COLOR = 'color' satisfies keyof TagUpdate;
export const KEY_TAG_UPDATE_DESCRIPTION = 'description' satisfies keyof TagUpdate;
export const KEY_TAG_UPDATE_LABEL = 'label' satisfies keyof TagUpdate;

export const KEYS_TAG_UPDATE = [
  KEY_TAG_UPDATE_COLOR,
  KEY_TAG_UPDATE_DESCRIPTION,
  KEY_TAG_UPDATE_LABEL,
] as const satisfies (keyof TagUpdate)[];

export const KEY_TERMS_OF_SERVICE_ACCEPT_ACCEPTED = 'accepted' satisfies keyof TermsOfServiceAccept;

export const KEYS_TERMS_OF_SERVICE_ACCEPT = [
  KEY_TERMS_OF_SERVICE_ACCEPT_ACCEPTED,
] as const satisfies (keyof TermsOfServiceAccept)[];

export const KEY_THEME_DARK = 'dark' satisfies keyof Theme;
export const KEY_THEME_FONT_FAMILY = 'font_family' satisfies keyof Theme;
export const KEY_THEME_FONT_URL = 'font_url' satisfies keyof Theme;
export const KEY_THEME_LIGHT = 'light' satisfies keyof Theme;
export const KEY_THEME_RADIUS = 'radius' satisfies keyof Theme;

export const KEYS_THEME = [
  KEY_THEME_DARK,
  KEY_THEME_FONT_FAMILY,
  KEY_THEME_FONT_URL,
  KEY_THEME_LIGHT,
  KEY_THEME_RADIUS,
] as const satisfies (keyof Theme)[];

export const KEY_TLD_BASE_NAME = 'name' satisfies keyof TldBase;
export const KEY_TLD_BASE_THIRD_LEVEL_STRUCTURE = 'third_level_structure' satisfies keyof TldBase;
export const KEY_TLD_BASE_TYPE = 'type' satisfies keyof TldBase;

export const KEYS_TLD_BASE = [
  KEY_TLD_BASE_NAME,
  KEY_TLD_BASE_THIRD_LEVEL_STRUCTURE,
  KEY_TLD_BASE_TYPE,
] as const satisfies (keyof TldBase)[];

export const KEY_TLD_RESPONSE_SHORT_TLD = 'tld' satisfies keyof TldResponseShort;
export const KEY_TLD_RESPONSE_SHORT_TYPE = 'type' satisfies keyof TldResponseShort;

export const KEYS_TLD_RESPONSE_SHORT = [
  KEY_TLD_RESPONSE_SHORT_TLD,
  KEY_TLD_RESPONSE_SHORT_TYPE,
] as const satisfies (keyof TldResponseShort)[];

export const KEY_TLD_SPECIFICATION_CHARACTERS = 'characters' satisfies keyof TldSpecification;
export const KEY_TLD_SPECIFICATION_CONTACTS = 'contacts' satisfies keyof TldSpecification;
export const KEY_TLD_SPECIFICATION_DNS_CONFIGURATION = 'dns_configuration' satisfies keyof TldSpecification;
export const KEY_TLD_SPECIFICATION_DOMAIN_LIFECYCLE = 'domain_lifecycle' satisfies keyof TldSpecification;
export const KEY_TLD_SPECIFICATION_DOMAIN_STATUSES = 'domain_statuses' satisfies keyof TldSpecification;
export const KEY_TLD_SPECIFICATION_IDN = 'idn' satisfies keyof TldSpecification;
export const KEY_TLD_SPECIFICATION_LAUNCH_PHASES = 'launch_phases' satisfies keyof TldSpecification;
export const KEY_TLD_SPECIFICATION_LEGAL_REQUIREMENTS = 'legal_requirements' satisfies keyof TldSpecification;
export const KEY_TLD_SPECIFICATION_LOCAL_PRESENCE = 'local_presence' satisfies keyof TldSpecification;
export const KEY_TLD_SPECIFICATION_PARKING_ENABLED = 'parking_enabled' satisfies keyof TldSpecification;
export const KEY_TLD_SPECIFICATION_PREMIUM_DOMAINS = 'premium_domains' satisfies keyof TldSpecification;
export const KEY_TLD_SPECIFICATION_RDAP = 'rdap' satisfies keyof TldSpecification;
export const KEY_TLD_SPECIFICATION_REGISTRY_LOCK = 'registry_lock' satisfies keyof TldSpecification;
export const KEY_TLD_SPECIFICATION_RESERVED_DOMAINS = 'reserved_domains' satisfies keyof TldSpecification;
export const KEY_TLD_SPECIFICATION_TLDS = 'tlds' satisfies keyof TldSpecification;
export const KEY_TLD_SPECIFICATION_TRANSFER_POLICIES = 'transfer_policies' satisfies keyof TldSpecification;
export const KEY_TLD_SPECIFICATION_VERIFICATION_POLICIES = 'verification_policies' satisfies keyof TldSpecification;
export const KEY_TLD_SPECIFICATION_WHOIS = 'whois' satisfies keyof TldSpecification;

export const KEYS_TLD_SPECIFICATION = [
  KEY_TLD_SPECIFICATION_CHARACTERS,
  KEY_TLD_SPECIFICATION_CONTACTS,
  KEY_TLD_SPECIFICATION_DNS_CONFIGURATION,
  KEY_TLD_SPECIFICATION_DOMAIN_LIFECYCLE,
  KEY_TLD_SPECIFICATION_DOMAIN_STATUSES,
  KEY_TLD_SPECIFICATION_IDN,
  KEY_TLD_SPECIFICATION_LAUNCH_PHASES,
  KEY_TLD_SPECIFICATION_LEGAL_REQUIREMENTS,
  KEY_TLD_SPECIFICATION_LOCAL_PRESENCE,
  KEY_TLD_SPECIFICATION_PARKING_ENABLED,
  KEY_TLD_SPECIFICATION_PREMIUM_DOMAINS,
  KEY_TLD_SPECIFICATION_RDAP,
  KEY_TLD_SPECIFICATION_REGISTRY_LOCK,
  KEY_TLD_SPECIFICATION_RESERVED_DOMAINS,
  KEY_TLD_SPECIFICATION_TLDS,
  KEY_TLD_SPECIFICATION_TRANSFER_POLICIES,
  KEY_TLD_SPECIFICATION_VERIFICATION_POLICIES,
  KEY_TLD_SPECIFICATION_WHOIS,
] as const satisfies (keyof TldSpecification)[];

export const KEY_TM_ADDR_CC = 'cc' satisfies keyof TmAddr;
export const KEY_TM_ADDR_CITY = 'city' satisfies keyof TmAddr;
export const KEY_TM_ADDR_PC = 'pc' satisfies keyof TmAddr;
export const KEY_TM_ADDR_SP = 'sp' satisfies keyof TmAddr;
export const KEY_TM_ADDR_STREET = 'street' satisfies keyof TmAddr;

export const KEYS_TM_ADDR = [
  KEY_TM_ADDR_CC,
  KEY_TM_ADDR_CITY,
  KEY_TM_ADDR_PC,
  KEY_TM_ADDR_SP,
  KEY_TM_ADDR_STREET,
] as const satisfies (keyof TmAddr)[];

export const KEY_TM_CLAIM_CLASS_DESCS = 'class_descs' satisfies keyof TmClaim;
export const KEY_TM_CLAIM_CONTACTS = 'contacts' satisfies keyof TmClaim;
export const KEY_TM_CLAIM_GOODS_AND_SERVICES = 'goods_and_services' satisfies keyof TmClaim;
export const KEY_TM_CLAIM_HOLDERS = 'holders' satisfies keyof TmClaim;
export const KEY_TM_CLAIM_JUR_DESC = 'jur_desc' satisfies keyof TmClaim;
export const KEY_TM_CLAIM_MARK_NAME = 'mark_name' satisfies keyof TmClaim;
export const KEY_TM_CLAIM_NOT_EXACT_MATCH = 'not_exact_match' satisfies keyof TmClaim;

export const KEYS_TM_CLAIM = [
  KEY_TM_CLAIM_CLASS_DESCS,
  KEY_TM_CLAIM_CONTACTS,
  KEY_TM_CLAIM_GOODS_AND_SERVICES,
  KEY_TM_CLAIM_HOLDERS,
  KEY_TM_CLAIM_JUR_DESC,
  KEY_TM_CLAIM_MARK_NAME,
  KEY_TM_CLAIM_NOT_EXACT_MATCH,
] as const satisfies (keyof TmClaim)[];

export const KEY_TM_CLASS_DESC_CLASS_NUM = 'class_num' satisfies keyof TmClassDesc;
export const KEY_TM_CLASS_DESC_DESCRIPTION = 'description' satisfies keyof TmClassDesc;

export const KEYS_TM_CLASS_DESC = [
  KEY_TM_CLASS_DESC_CLASS_NUM,
  KEY_TM_CLASS_DESC_DESCRIPTION,
] as const satisfies (keyof TmClassDesc)[];

export const KEY_TM_CONTACT_ADDR = 'addr' satisfies keyof TmContact;
export const KEY_TM_CONTACT_EMAIL = 'email' satisfies keyof TmContact;
export const KEY_TM_CONTACT_FAX = 'fax' satisfies keyof TmContact;
export const KEY_TM_CONTACT_NAME = 'name' satisfies keyof TmContact;
export const KEY_TM_CONTACT_ORG = 'org' satisfies keyof TmContact;
export const KEY_TM_CONTACT_TYPE = 'type' satisfies keyof TmContact;
export const KEY_TM_CONTACT_VOICE = 'voice' satisfies keyof TmContact;

export const KEYS_TM_CONTACT = [
  KEY_TM_CONTACT_ADDR,
  KEY_TM_CONTACT_EMAIL,
  KEY_TM_CONTACT_FAX,
  KEY_TM_CONTACT_NAME,
  KEY_TM_CONTACT_ORG,
  KEY_TM_CONTACT_TYPE,
  KEY_TM_CONTACT_VOICE,
] as const satisfies (keyof TmContact)[];

export const KEY_TM_COURT_CC = 'cc' satisfies keyof TmCourt;
export const KEY_TM_COURT_COURT_NAME = 'court_name' satisfies keyof TmCourt;
export const KEY_TM_COURT_REF_NUM = 'ref_num' satisfies keyof TmCourt;
export const KEY_TM_COURT_REGION = 'region' satisfies keyof TmCourt;

export const KEYS_TM_COURT = [
  KEY_TM_COURT_CC,
  KEY_TM_COURT_COURT_NAME,
  KEY_TM_COURT_REF_NUM,
  KEY_TM_COURT_REGION,
] as const satisfies (keyof TmCourt)[];

export const KEY_TM_HOLDER_ADDR = 'addr' satisfies keyof TmHolder;
export const KEY_TM_HOLDER_EMAIL = 'email' satisfies keyof TmHolder;
export const KEY_TM_HOLDER_ENTITLEMENT = 'entitlement' satisfies keyof TmHolder;
export const KEY_TM_HOLDER_FAX = 'fax' satisfies keyof TmHolder;
export const KEY_TM_HOLDER_NAME = 'name' satisfies keyof TmHolder;
export const KEY_TM_HOLDER_ORG = 'org' satisfies keyof TmHolder;
export const KEY_TM_HOLDER_VOICE = 'voice' satisfies keyof TmHolder;

export const KEYS_TM_HOLDER = [
  KEY_TM_HOLDER_ADDR,
  KEY_TM_HOLDER_EMAIL,
  KEY_TM_HOLDER_ENTITLEMENT,
  KEY_TM_HOLDER_FAX,
  KEY_TM_HOLDER_NAME,
  KEY_TM_HOLDER_ORG,
  KEY_TM_HOLDER_VOICE,
] as const satisfies (keyof TmHolder)[];

export const KEY_TM_JUR_DESC_DESCRIPTION = 'description' satisfies keyof TmJurDesc;
export const KEY_TM_JUR_DESC_JUR_CC = 'jur_cc' satisfies keyof TmJurDesc;

export const KEYS_TM_JUR_DESC = [
  KEY_TM_JUR_DESC_DESCRIPTION,
  KEY_TM_JUR_DESC_JUR_CC,
] as const satisfies (keyof TmJurDesc)[];

export const KEY_TM_NOT_EXACT_MATCH_COURT = 'court' satisfies keyof TmNotExactMatch;
export const KEY_TM_NOT_EXACT_MATCH_INTRO = 'intro' satisfies keyof TmNotExactMatch;
export const KEY_TM_NOT_EXACT_MATCH_UDRP = 'udrp' satisfies keyof TmNotExactMatch;

export const KEYS_TM_NOT_EXACT_MATCH = [
  KEY_TM_NOT_EXACT_MATCH_COURT,
  KEY_TM_NOT_EXACT_MATCH_INTRO,
  KEY_TM_NOT_EXACT_MATCH_UDRP,
] as const satisfies (keyof TmNotExactMatch)[];

export const KEY_TM_UDRP_CASE_NO = 'case_no' satisfies keyof TmUdrp;
export const KEY_TM_UDRP_UDRP_PROVIDER = 'udrp_provider' satisfies keyof TmUdrp;

export const KEYS_TM_UDRP = [
  KEY_TM_UDRP_CASE_NO,
  KEY_TM_UDRP_UDRP_PROVIDER,
] as const satisfies (keyof TmUdrp)[];

export const KEY_TRADEMARK_CLAIMS_BASE_END_DATE = 'end_date' satisfies keyof TrademarkClaimsBase;
export const KEY_TRADEMARK_CLAIMS_BASE_START_DATE = 'start_date' satisfies keyof TrademarkClaimsBase;
export const KEY_TRADEMARK_CLAIMS_BASE_SUPPORTED = 'supported' satisfies keyof TrademarkClaimsBase;
export const KEY_TRADEMARK_CLAIMS_BASE_TMCH_REQUIRED = 'tmch_required' satisfies keyof TrademarkClaimsBase;

export const KEYS_TRADEMARK_CLAIMS_BASE = [
  KEY_TRADEMARK_CLAIMS_BASE_END_DATE,
  KEY_TRADEMARK_CLAIMS_BASE_START_DATE,
  KEY_TRADEMARK_CLAIMS_BASE_SUPPORTED,
  KEY_TRADEMARK_CLAIMS_BASE_TMCH_REQUIRED,
] as const satisfies (keyof TrademarkClaimsBase)[];

export const KEY_TRANSFER_LOCK_POLICY_BASE_SUPPORTED_BY_REGISTRAR = 'supported_by_registrar' satisfies keyof TransferLockPolicyBase;
export const KEY_TRANSFER_LOCK_POLICY_BASE_SUPPORTED_BY_REGISTRY = 'supported_by_registry' satisfies keyof TransferLockPolicyBase;

export const KEYS_TRANSFER_LOCK_POLICY_BASE = [
  KEY_TRANSFER_LOCK_POLICY_BASE_SUPPORTED_BY_REGISTRAR,
  KEY_TRANSFER_LOCK_POLICY_BASE_SUPPORTED_BY_REGISTRY,
] as const satisfies (keyof TransferLockPolicyBase)[];

export const KEY_TRANSFER_POLICIES_BASE_AUTHINFO_MAX_LENGTH = 'authinfo_max_length' satisfies keyof TransferPoliciesBase;
export const KEY_TRANSFER_POLICIES_BASE_AUTHINFO_MIN_LENGTH = 'authinfo_min_length' satisfies keyof TransferPoliciesBase;
export const KEY_TRANSFER_POLICIES_BASE_AUTHINFO_PATTERN = 'authinfo_pattern' satisfies keyof TransferPoliciesBase;
export const KEY_TRANSFER_POLICIES_BASE_AUTHINFO_REQUIRED = 'authinfo_required' satisfies keyof TransferPoliciesBase;
export const KEY_TRANSFER_POLICIES_BASE_AUTHINFO_SET_BY_REGISTRAR = 'authinfo_set_by_registrar' satisfies keyof TransferPoliciesBase;
export const KEY_TRANSFER_POLICIES_BASE_AUTHINFO_TIME_LIMITED = 'authinfo_time_limited' satisfies keyof TransferPoliciesBase;
export const KEY_TRANSFER_POLICIES_BASE_AUTHINFO_VALIDITY_PERIOD = 'authinfo_validity_period' satisfies keyof TransferPoliciesBase;
export const KEY_TRANSFER_POLICIES_BASE_CONTACTS_IN_TRANSFER_COMMAND = 'contacts_in_transfer_command' satisfies keyof TransferPoliciesBase;
export const KEY_TRANSFER_POLICIES_BASE_INFO_CONTACT_AUTHINFO = 'info_contact_authinfo' satisfies keyof TransferPoliciesBase;
export const KEY_TRANSFER_POLICIES_BASE_INFO_DOMAIN_AUTHINFO = 'info_domain_authinfo' satisfies keyof TransferPoliciesBase;
export const KEY_TRANSFER_POLICIES_BASE_POST_TRANSFER_REQUIREMENTS = 'post_transfer_requirements' satisfies keyof TransferPoliciesBase;
export const KEY_TRANSFER_POLICIES_BASE_SUPPORTED = 'supported' satisfies keyof TransferPoliciesBase;
export const KEY_TRANSFER_POLICIES_BASE_TRANSFER_ACK = 'transfer_ack' satisfies keyof TransferPoliciesBase;
export const KEY_TRANSFER_POLICIES_BASE_TRANSFER_EMAIL_REQUIRED = 'transfer_email_required' satisfies keyof TransferPoliciesBase;
export const KEY_TRANSFER_POLICIES_BASE_TRANSFER_LOCK_POLICY = 'transfer_lock_policy' satisfies keyof TransferPoliciesBase;
export const KEY_TRANSFER_POLICIES_BASE_TRANSFER_NACK = 'transfer_nack' satisfies keyof TransferPoliciesBase;
export const KEY_TRANSFER_POLICIES_BASE_TRANSFER_RENEWAL_PERIOD = 'transfer_renewal_period' satisfies keyof TransferPoliciesBase;
export const KEY_TRANSFER_POLICIES_BASE_TRANSFER_RENEWS_DOMAIN = 'transfer_renews_domain' satisfies keyof TransferPoliciesBase;
export const KEY_TRANSFER_POLICIES_BASE_TRANSFER_TIME = 'transfer_time' satisfies keyof TransferPoliciesBase;

export const KEYS_TRANSFER_POLICIES_BASE = [
  KEY_TRANSFER_POLICIES_BASE_AUTHINFO_MAX_LENGTH,
  KEY_TRANSFER_POLICIES_BASE_AUTHINFO_MIN_LENGTH,
  KEY_TRANSFER_POLICIES_BASE_AUTHINFO_PATTERN,
  KEY_TRANSFER_POLICIES_BASE_AUTHINFO_REQUIRED,
  KEY_TRANSFER_POLICIES_BASE_AUTHINFO_SET_BY_REGISTRAR,
  KEY_TRANSFER_POLICIES_BASE_AUTHINFO_TIME_LIMITED,
  KEY_TRANSFER_POLICIES_BASE_AUTHINFO_VALIDITY_PERIOD,
  KEY_TRANSFER_POLICIES_BASE_CONTACTS_IN_TRANSFER_COMMAND,
  KEY_TRANSFER_POLICIES_BASE_INFO_CONTACT_AUTHINFO,
  KEY_TRANSFER_POLICIES_BASE_INFO_DOMAIN_AUTHINFO,
  KEY_TRANSFER_POLICIES_BASE_POST_TRANSFER_REQUIREMENTS,
  KEY_TRANSFER_POLICIES_BASE_SUPPORTED,
  KEY_TRANSFER_POLICIES_BASE_TRANSFER_ACK,
  KEY_TRANSFER_POLICIES_BASE_TRANSFER_EMAIL_REQUIRED,
  KEY_TRANSFER_POLICIES_BASE_TRANSFER_LOCK_POLICY,
  KEY_TRANSFER_POLICIES_BASE_TRANSFER_NACK,
  KEY_TRANSFER_POLICIES_BASE_TRANSFER_RENEWAL_PERIOD,
  KEY_TRANSFER_POLICIES_BASE_TRANSFER_RENEWS_DOMAIN,
  KEY_TRANSFER_POLICIES_BASE_TRANSFER_TIME,
] as const satisfies (keyof TransferPoliciesBase)[];

export const KEY_UNKNOWN_CONTEXT_CONTEXT_ID = 'context_id' satisfies keyof UnknownContext;
export const KEY_UNKNOWN_CONTEXT_CONVERSATION_ID = 'conversation_id' satisfies keyof UnknownContext;
export const KEY_UNKNOWN_CONTEXT_CREATED_AT = 'created_at' satisfies keyof UnknownContext;
export const KEY_UNKNOWN_CONTEXT_KIND = 'kind' satisfies keyof UnknownContext;
export const KEY_UNKNOWN_CONTEXT_ORGANIZATION_ID = 'organization_id' satisfies keyof UnknownContext;
export const KEY_UNKNOWN_CONTEXT_PAYLOAD = 'payload' satisfies keyof UnknownContext;
export const KEY_UNKNOWN_CONTEXT_USER_ID = 'user_id' satisfies keyof UnknownContext;

export const KEYS_UNKNOWN_CONTEXT = [
  KEY_UNKNOWN_CONTEXT_CONTEXT_ID,
  KEY_UNKNOWN_CONTEXT_CONVERSATION_ID,
  KEY_UNKNOWN_CONTEXT_CREATED_AT,
  KEY_UNKNOWN_CONTEXT_KIND,
  KEY_UNKNOWN_CONTEXT_ORGANIZATION_ID,
  KEY_UNKNOWN_CONTEXT_PAYLOAD,
  KEY_UNKNOWN_CONTEXT_USER_ID,
] as const satisfies (keyof UnknownContext)[];

export const KEY_USER_CREATED_ON = 'created_on' satisfies keyof User;
export const KEY_USER_DEACTIVATED_ON = 'deactivated_on' satisfies keyof User;
export const KEY_USER_EMAIL = 'email' satisfies keyof User;
export const KEY_USER_FIRST_NAME = 'first_name' satisfies keyof User;
export const KEY_USER_IDENTITY_PROVIDER_ID = 'identity_provider_id' satisfies keyof User;
export const KEY_USER_KEYCLOAK_USER_ID = 'keycloak_user_id' satisfies keyof User;
export const KEY_USER_LAST_NAME = 'last_name' satisfies keyof User;
export const KEY_USER_LOCALE = 'locale' satisfies keyof User;
export const KEY_USER_ORGANIZATION_ID = 'organization_id' satisfies keyof User;
export const KEY_USER_PHONE = 'phone' satisfies keyof User;
export const KEY_USER_PROVISIONED_BY = 'provisioned_by' satisfies keyof User;
export const KEY_USER_UPDATED_ON = 'updated_on' satisfies keyof User;
export const KEY_USER_USER_ID = 'user_id' satisfies keyof User;
export const KEY_USER_USERNAME = 'username' satisfies keyof User;

export const KEYS_USER = [
  KEY_USER_CREATED_ON,
  KEY_USER_DEACTIVATED_ON,
  KEY_USER_EMAIL,
  KEY_USER_FIRST_NAME,
  KEY_USER_IDENTITY_PROVIDER_ID,
  KEY_USER_KEYCLOAK_USER_ID,
  KEY_USER_LAST_NAME,
  KEY_USER_LOCALE,
  KEY_USER_ORGANIZATION_ID,
  KEY_USER_PHONE,
  KEY_USER_PROVISIONED_BY,
  KEY_USER_UPDATED_ON,
  KEY_USER_USER_ID,
  KEY_USER_USERNAME,
] as const satisfies (keyof User)[];

export const KEY_USER_AGREEMENT_ACCEPTANCE_ACCEPTED = 'accepted' satisfies keyof UserAgreementAcceptance;
export const KEY_USER_AGREEMENT_ACCEPTANCE_TYPE = 'type' satisfies keyof UserAgreementAcceptance;
export const KEY_USER_AGREEMENT_ACCEPTANCE_URL = 'url' satisfies keyof UserAgreementAcceptance;
export const KEY_USER_AGREEMENT_ACCEPTANCE_VERSION = 'version' satisfies keyof UserAgreementAcceptance;

export const KEYS_USER_AGREEMENT_ACCEPTANCE = [
  KEY_USER_AGREEMENT_ACCEPTANCE_ACCEPTED,
  KEY_USER_AGREEMENT_ACCEPTANCE_TYPE,
  KEY_USER_AGREEMENT_ACCEPTANCE_URL,
  KEY_USER_AGREEMENT_ACCEPTANCE_VERSION,
] as const satisfies (keyof UserAgreementAcceptance)[];

export const KEY_USER_ATTRIBUTE_BASE_KEY = 'key' satisfies keyof UserAttributeBase;
export const KEY_USER_ATTRIBUTE_BASE_VALUE = 'value' satisfies keyof UserAttributeBase;

export const KEYS_USER_ATTRIBUTE_BASE = [
  KEY_USER_ATTRIBUTE_BASE_KEY,
  KEY_USER_ATTRIBUTE_BASE_VALUE,
] as const satisfies (keyof UserAttributeBase)[];

export const KEY_USER_ATTRIBUTE_KEY = 'key' satisfies keyof UserAttribute;
export const KEY_USER_ATTRIBUTE_VALUE = 'value' satisfies keyof UserAttribute;

export const KEYS_USER_ATTRIBUTE = [
  KEY_USER_ATTRIBUTE_KEY,
  KEY_USER_ATTRIBUTE_VALUE,
] as const satisfies (keyof UserAttribute)[];

export const KEY_USER_CREATE_EMAIL = 'email' satisfies keyof UserCreate;
export const KEY_USER_CREATE_FIRST_NAME = 'first_name' satisfies keyof UserCreate;
export const KEY_USER_CREATE_LAST_NAME = 'last_name' satisfies keyof UserCreate;
export const KEY_USER_CREATE_LOCALE = 'locale' satisfies keyof UserCreate;
export const KEY_USER_CREATE_PASSWORD = 'password' satisfies keyof UserCreate;
export const KEY_USER_CREATE_PHONE = 'phone' satisfies keyof UserCreate;
export const KEY_USER_CREATE_USER_ATTRIBUTES = 'user_attributes' satisfies keyof UserCreate;
export const KEY_USER_CREATE_USERNAME = 'username' satisfies keyof UserCreate;

export const KEYS_USER_CREATE = [
  KEY_USER_CREATE_EMAIL,
  KEY_USER_CREATE_FIRST_NAME,
  KEY_USER_CREATE_LAST_NAME,
  KEY_USER_CREATE_LOCALE,
  KEY_USER_CREATE_PASSWORD,
  KEY_USER_CREATE_PHONE,
  KEY_USER_CREATE_USER_ATTRIBUTES,
  KEY_USER_CREATE_USERNAME,
] as const satisfies (keyof UserCreate)[];

export const KEY_USER_IDENTITY_PROVIDER_DISPLAY_NAME = 'display_name' satisfies keyof UserIdentityProvider;
export const KEY_USER_IDENTITY_PROVIDER_IDENTITY_PROVIDER_ID = 'identity_provider_id' satisfies keyof UserIdentityProvider;

export const KEYS_USER_IDENTITY_PROVIDER = [
  KEY_USER_IDENTITY_PROVIDER_DISPLAY_NAME,
  KEY_USER_IDENTITY_PROVIDER_IDENTITY_PROVIDER_ID,
] as const satisfies (keyof UserIdentityProvider)[];

export const KEY_USER_ORGANIZATION_META_CURRENCY = 'currency' satisfies keyof UserOrganizationMeta;
export const KEY_USER_ORGANIZATION_META_PARENT_ORGANIZATION_ID = 'parent_organization_id' satisfies keyof UserOrganizationMeta;

export const KEYS_USER_ORGANIZATION_META = [
  KEY_USER_ORGANIZATION_META_CURRENCY,
  KEY_USER_ORGANIZATION_META_PARENT_ORGANIZATION_ID,
] as const satisfies (keyof UserOrganizationMeta)[];

export const KEY_USER_PROFILE_CREATED_ON = 'created_on' satisfies keyof UserProfile;
export const KEY_USER_PROFILE_EMAIL = 'email' satisfies keyof UserProfile;
export const KEY_USER_PROFILE_FIRST_NAME = 'first_name' satisfies keyof UserProfile;
export const KEY_USER_PROFILE_IDENTITY_PROVIDER = 'identity_provider' satisfies keyof UserProfile;
export const KEY_USER_PROFILE_LAST_NAME = 'last_name' satisfies keyof UserProfile;
export const KEY_USER_PROFILE_LOCALE = 'locale' satisfies keyof UserProfile;
export const KEY_USER_PROFILE_ORGANIZATION = 'organization' satisfies keyof UserProfile;
export const KEY_USER_PROFILE_ORGANIZATION_ACCESS = 'organization_access' satisfies keyof UserProfile;
export const KEY_USER_PROFILE_ORGANIZATION_ID = 'organization_id' satisfies keyof UserProfile;
export const KEY_USER_PROFILE_PERMISSIONS = 'permissions' satisfies keyof UserProfile;
export const KEY_USER_PROFILE_PHONE = 'phone' satisfies keyof UserProfile;
export const KEY_USER_PROFILE_PROVISIONED_BY = 'provisioned_by' satisfies keyof UserProfile;
export const KEY_USER_PROFILE_ROLE = 'role' satisfies keyof UserProfile;
export const KEY_USER_PROFILE_SSO_MANAGED_FIELDS = 'sso_managed_fields' satisfies keyof UserProfile;
export const KEY_USER_PROFILE_UPDATED_ON = 'updated_on' satisfies keyof UserProfile;
export const KEY_USER_PROFILE_USER_ATTRIBUTES = 'user_attributes' satisfies keyof UserProfile;
export const KEY_USER_PROFILE_USER_ID = 'user_id' satisfies keyof UserProfile;
export const KEY_USER_PROFILE_USERNAME = 'username' satisfies keyof UserProfile;

export const KEYS_USER_PROFILE = [
  KEY_USER_PROFILE_CREATED_ON,
  KEY_USER_PROFILE_EMAIL,
  KEY_USER_PROFILE_FIRST_NAME,
  KEY_USER_PROFILE_IDENTITY_PROVIDER,
  KEY_USER_PROFILE_LAST_NAME,
  KEY_USER_PROFILE_LOCALE,
  KEY_USER_PROFILE_ORGANIZATION,
  KEY_USER_PROFILE_ORGANIZATION_ACCESS,
  KEY_USER_PROFILE_ORGANIZATION_ID,
  KEY_USER_PROFILE_PERMISSIONS,
  KEY_USER_PROFILE_PHONE,
  KEY_USER_PROFILE_PROVISIONED_BY,
  KEY_USER_PROFILE_ROLE,
  KEY_USER_PROFILE_SSO_MANAGED_FIELDS,
  KEY_USER_PROFILE_UPDATED_ON,
  KEY_USER_PROFILE_USER_ATTRIBUTES,
  KEY_USER_PROFILE_USER_ID,
  KEY_USER_PROFILE_USERNAME,
] as const satisfies (keyof UserProfile)[];

export const KEY_USER_PUBLIC_CREATED_ON = 'created_on' satisfies keyof UserPublic;
export const KEY_USER_PUBLIC_EMAIL = 'email' satisfies keyof UserPublic;
export const KEY_USER_PUBLIC_FIRST_NAME = 'first_name' satisfies keyof UserPublic;
export const KEY_USER_PUBLIC_IDENTITY_PROVIDER = 'identity_provider' satisfies keyof UserPublic;
export const KEY_USER_PUBLIC_LAST_NAME = 'last_name' satisfies keyof UserPublic;
export const KEY_USER_PUBLIC_LOCALE = 'locale' satisfies keyof UserPublic;
export const KEY_USER_PUBLIC_ORGANIZATION_ID = 'organization_id' satisfies keyof UserPublic;
export const KEY_USER_PUBLIC_PHONE = 'phone' satisfies keyof UserPublic;
export const KEY_USER_PUBLIC_PROVISIONED_BY = 'provisioned_by' satisfies keyof UserPublic;
export const KEY_USER_PUBLIC_SSO_MANAGED_FIELDS = 'sso_managed_fields' satisfies keyof UserPublic;
export const KEY_USER_PUBLIC_UPDATED_ON = 'updated_on' satisfies keyof UserPublic;
export const KEY_USER_PUBLIC_USER_ID = 'user_id' satisfies keyof UserPublic;
export const KEY_USER_PUBLIC_USERNAME = 'username' satisfies keyof UserPublic;

export const KEYS_USER_PUBLIC = [
  KEY_USER_PUBLIC_CREATED_ON,
  KEY_USER_PUBLIC_EMAIL,
  KEY_USER_PUBLIC_FIRST_NAME,
  KEY_USER_PUBLIC_IDENTITY_PROVIDER,
  KEY_USER_PUBLIC_LAST_NAME,
  KEY_USER_PUBLIC_LOCALE,
  KEY_USER_PUBLIC_ORGANIZATION_ID,
  KEY_USER_PUBLIC_PHONE,
  KEY_USER_PUBLIC_PROVISIONED_BY,
  KEY_USER_PUBLIC_SSO_MANAGED_FIELDS,
  KEY_USER_PUBLIC_UPDATED_ON,
  KEY_USER_PUBLIC_USER_ID,
  KEY_USER_PUBLIC_USERNAME,
] as const satisfies (keyof UserPublic)[];

export const KEY_USER_PUBLIC_WITH_ATTRIBUTES_CREATED_ON = 'created_on' satisfies keyof UserPublicWithAttributes;
export const KEY_USER_PUBLIC_WITH_ATTRIBUTES_EMAIL = 'email' satisfies keyof UserPublicWithAttributes;
export const KEY_USER_PUBLIC_WITH_ATTRIBUTES_FIRST_NAME = 'first_name' satisfies keyof UserPublicWithAttributes;
export const KEY_USER_PUBLIC_WITH_ATTRIBUTES_IDENTITY_PROVIDER = 'identity_provider' satisfies keyof UserPublicWithAttributes;
export const KEY_USER_PUBLIC_WITH_ATTRIBUTES_LAST_NAME = 'last_name' satisfies keyof UserPublicWithAttributes;
export const KEY_USER_PUBLIC_WITH_ATTRIBUTES_LOCALE = 'locale' satisfies keyof UserPublicWithAttributes;
export const KEY_USER_PUBLIC_WITH_ATTRIBUTES_ORGANIZATION_ID = 'organization_id' satisfies keyof UserPublicWithAttributes;
export const KEY_USER_PUBLIC_WITH_ATTRIBUTES_PHONE = 'phone' satisfies keyof UserPublicWithAttributes;
export const KEY_USER_PUBLIC_WITH_ATTRIBUTES_PROVISIONED_BY = 'provisioned_by' satisfies keyof UserPublicWithAttributes;
export const KEY_USER_PUBLIC_WITH_ATTRIBUTES_SSO_MANAGED_FIELDS = 'sso_managed_fields' satisfies keyof UserPublicWithAttributes;
export const KEY_USER_PUBLIC_WITH_ATTRIBUTES_UPDATED_ON = 'updated_on' satisfies keyof UserPublicWithAttributes;
export const KEY_USER_PUBLIC_WITH_ATTRIBUTES_USER_ATTRIBUTES = 'user_attributes' satisfies keyof UserPublicWithAttributes;
export const KEY_USER_PUBLIC_WITH_ATTRIBUTES_USER_ID = 'user_id' satisfies keyof UserPublicWithAttributes;
export const KEY_USER_PUBLIC_WITH_ATTRIBUTES_USERNAME = 'username' satisfies keyof UserPublicWithAttributes;

export const KEYS_USER_PUBLIC_WITH_ATTRIBUTES = [
  KEY_USER_PUBLIC_WITH_ATTRIBUTES_CREATED_ON,
  KEY_USER_PUBLIC_WITH_ATTRIBUTES_EMAIL,
  KEY_USER_PUBLIC_WITH_ATTRIBUTES_FIRST_NAME,
  KEY_USER_PUBLIC_WITH_ATTRIBUTES_IDENTITY_PROVIDER,
  KEY_USER_PUBLIC_WITH_ATTRIBUTES_LAST_NAME,
  KEY_USER_PUBLIC_WITH_ATTRIBUTES_LOCALE,
  KEY_USER_PUBLIC_WITH_ATTRIBUTES_ORGANIZATION_ID,
  KEY_USER_PUBLIC_WITH_ATTRIBUTES_PHONE,
  KEY_USER_PUBLIC_WITH_ATTRIBUTES_PROVISIONED_BY,
  KEY_USER_PUBLIC_WITH_ATTRIBUTES_SSO_MANAGED_FIELDS,
  KEY_USER_PUBLIC_WITH_ATTRIBUTES_UPDATED_ON,
  KEY_USER_PUBLIC_WITH_ATTRIBUTES_USER_ATTRIBUTES,
  KEY_USER_PUBLIC_WITH_ATTRIBUTES_USER_ID,
  KEY_USER_PUBLIC_WITH_ATTRIBUTES_USERNAME,
] as const satisfies (keyof UserPublicWithAttributes)[];

export const KEY_USER_PUBLIC_WITH_ROLE_CREATED_ON = 'created_on' satisfies keyof UserPublicWithRole;
export const KEY_USER_PUBLIC_WITH_ROLE_EMAIL = 'email' satisfies keyof UserPublicWithRole;
export const KEY_USER_PUBLIC_WITH_ROLE_FIRST_NAME = 'first_name' satisfies keyof UserPublicWithRole;
export const KEY_USER_PUBLIC_WITH_ROLE_IDENTITY_PROVIDER = 'identity_provider' satisfies keyof UserPublicWithRole;
export const KEY_USER_PUBLIC_WITH_ROLE_LAST_NAME = 'last_name' satisfies keyof UserPublicWithRole;
export const KEY_USER_PUBLIC_WITH_ROLE_LOCALE = 'locale' satisfies keyof UserPublicWithRole;
export const KEY_USER_PUBLIC_WITH_ROLE_ORGANIZATION_ID = 'organization_id' satisfies keyof UserPublicWithRole;
export const KEY_USER_PUBLIC_WITH_ROLE_PHONE = 'phone' satisfies keyof UserPublicWithRole;
export const KEY_USER_PUBLIC_WITH_ROLE_PROVISIONED_BY = 'provisioned_by' satisfies keyof UserPublicWithRole;
export const KEY_USER_PUBLIC_WITH_ROLE_ROLE = 'role' satisfies keyof UserPublicWithRole;
export const KEY_USER_PUBLIC_WITH_ROLE_ROLE_MANAGED_BY_SSO = 'role_managed_by_sso' satisfies keyof UserPublicWithRole;
export const KEY_USER_PUBLIC_WITH_ROLE_SSO_MANAGED_FIELDS = 'sso_managed_fields' satisfies keyof UserPublicWithRole;
export const KEY_USER_PUBLIC_WITH_ROLE_UPDATED_ON = 'updated_on' satisfies keyof UserPublicWithRole;
export const KEY_USER_PUBLIC_WITH_ROLE_USER_ID = 'user_id' satisfies keyof UserPublicWithRole;
export const KEY_USER_PUBLIC_WITH_ROLE_USERNAME = 'username' satisfies keyof UserPublicWithRole;

export const KEYS_USER_PUBLIC_WITH_ROLE = [
  KEY_USER_PUBLIC_WITH_ROLE_CREATED_ON,
  KEY_USER_PUBLIC_WITH_ROLE_EMAIL,
  KEY_USER_PUBLIC_WITH_ROLE_FIRST_NAME,
  KEY_USER_PUBLIC_WITH_ROLE_IDENTITY_PROVIDER,
  KEY_USER_PUBLIC_WITH_ROLE_LAST_NAME,
  KEY_USER_PUBLIC_WITH_ROLE_LOCALE,
  KEY_USER_PUBLIC_WITH_ROLE_ORGANIZATION_ID,
  KEY_USER_PUBLIC_WITH_ROLE_PHONE,
  KEY_USER_PUBLIC_WITH_ROLE_PROVISIONED_BY,
  KEY_USER_PUBLIC_WITH_ROLE_ROLE,
  KEY_USER_PUBLIC_WITH_ROLE_ROLE_MANAGED_BY_SSO,
  KEY_USER_PUBLIC_WITH_ROLE_SSO_MANAGED_FIELDS,
  KEY_USER_PUBLIC_WITH_ROLE_UPDATED_ON,
  KEY_USER_PUBLIC_WITH_ROLE_USER_ID,
  KEY_USER_PUBLIC_WITH_ROLE_USERNAME,
] as const satisfies (keyof UserPublicWithRole)[];

export const KEY_USER_TOKEN_ACCESS_TOKEN = 'access_token' satisfies keyof UserToken;
export const KEY_USER_TOKEN_EXPIRES_IN = 'expires_in' satisfies keyof UserToken;
export const KEY_USER_TOKEN_REFRESH_EXPIRES_IN = 'refresh_expires_in' satisfies keyof UserToken;
export const KEY_USER_TOKEN_REFRESH_TOKEN = 'refresh_token' satisfies keyof UserToken;
export const KEY_USER_TOKEN_TOKEN_TYPE = 'token_type' satisfies keyof UserToken;

export const KEYS_USER_TOKEN = [
  KEY_USER_TOKEN_ACCESS_TOKEN,
  KEY_USER_TOKEN_EXPIRES_IN,
  KEY_USER_TOKEN_REFRESH_EXPIRES_IN,
  KEY_USER_TOKEN_REFRESH_TOKEN,
  KEY_USER_TOKEN_TOKEN_TYPE,
] as const satisfies (keyof UserToken)[];

export const KEY_USER_UPDATE_EMAIL = 'email' satisfies keyof UserUpdate;
export const KEY_USER_UPDATE_FIRST_NAME = 'first_name' satisfies keyof UserUpdate;
export const KEY_USER_UPDATE_LAST_NAME = 'last_name' satisfies keyof UserUpdate;
export const KEY_USER_UPDATE_LOCALE = 'locale' satisfies keyof UserUpdate;
export const KEY_USER_UPDATE_PHONE = 'phone' satisfies keyof UserUpdate;
export const KEY_USER_UPDATE_USER_ATTRIBUTES = 'user_attributes' satisfies keyof UserUpdate;
export const KEY_USER_UPDATE_USERNAME = 'username' satisfies keyof UserUpdate;

export const KEYS_USER_UPDATE = [
  KEY_USER_UPDATE_EMAIL,
  KEY_USER_UPDATE_FIRST_NAME,
  KEY_USER_UPDATE_LAST_NAME,
  KEY_USER_UPDATE_LOCALE,
  KEY_USER_UPDATE_PHONE,
  KEY_USER_UPDATE_USER_ATTRIBUTES,
  KEY_USER_UPDATE_USERNAME,
] as const satisfies (keyof UserUpdate)[];

export const KEY_VALIDATION_ERROR_CTX = 'ctx' satisfies keyof ValidationError;
export const KEY_VALIDATION_ERROR_INPUT = 'input' satisfies keyof ValidationError;
export const KEY_VALIDATION_ERROR_LOC = 'loc' satisfies keyof ValidationError;
export const KEY_VALIDATION_ERROR_MSG = 'msg' satisfies keyof ValidationError;
export const KEY_VALIDATION_ERROR_TYPE = 'type' satisfies keyof ValidationError;

export const KEYS_VALIDATION_ERROR = [
  KEY_VALIDATION_ERROR_CTX,
  KEY_VALIDATION_ERROR_INPUT,
  KEY_VALIDATION_ERROR_LOC,
  KEY_VALIDATION_ERROR_MSG,
  KEY_VALIDATION_ERROR_TYPE,
] as const satisfies (keyof ValidationError)[];

export const KEY_VANITY_NAMESERVER_DTO_HOSTNAME = 'hostname' satisfies keyof VanityNameserverDTO;
export const KEY_VANITY_NAMESERVER_DTO_POSITION = 'position' satisfies keyof VanityNameserverDTO;

export const KEYS_VANITY_NAMESERVER_DTO = [
  KEY_VANITY_NAMESERVER_DTO_HOSTNAME,
  KEY_VANITY_NAMESERVER_DTO_POSITION,
] as const satisfies (keyof VanityNameserverDTO)[];

export const KEY_VANITY_NAMESERVER_SET_CREATE_HOSTNAMES = 'hostnames' satisfies keyof VanityNameserverSetCreate;
export const KEY_VANITY_NAMESERVER_SET_CREATE_NAME = 'name' satisfies keyof VanityNameserverSetCreate;
export const KEY_VANITY_NAMESERVER_SET_CREATE_PARENT_DOMAIN_NAME = 'parent_domain_name' satisfies keyof VanityNameserverSetCreate;
export const KEY_VANITY_NAMESERVER_SET_CREATE_SOA_RNAME = 'soa_rname' satisfies keyof VanityNameserverSetCreate;

export const KEYS_VANITY_NAMESERVER_SET_CREATE = [
  KEY_VANITY_NAMESERVER_SET_CREATE_HOSTNAMES,
  KEY_VANITY_NAMESERVER_SET_CREATE_NAME,
  KEY_VANITY_NAMESERVER_SET_CREATE_PARENT_DOMAIN_NAME,
  KEY_VANITY_NAMESERVER_SET_CREATE_SOA_RNAME,
] as const satisfies (keyof VanityNameserverSetCreate)[];

export const KEY_VANITY_NAMESERVER_SET_DTO_NAME = 'name' satisfies keyof VanityNameserverSetDTO;
export const KEY_VANITY_NAMESERVER_SET_DTO_NAMESERVERS = 'nameservers' satisfies keyof VanityNameserverSetDTO;
export const KEY_VANITY_NAMESERVER_SET_DTO_PARENT_DOMAIN_NAME = 'parent_domain_name' satisfies keyof VanityNameserverSetDTO;
export const KEY_VANITY_NAMESERVER_SET_DTO_SET_ID = 'set_id' satisfies keyof VanityNameserverSetDTO;
export const KEY_VANITY_NAMESERVER_SET_DTO_SOA_RNAME = 'soa_rname' satisfies keyof VanityNameserverSetDTO;

export const KEYS_VANITY_NAMESERVER_SET_DTO = [
  KEY_VANITY_NAMESERVER_SET_DTO_NAME,
  KEY_VANITY_NAMESERVER_SET_DTO_NAMESERVERS,
  KEY_VANITY_NAMESERVER_SET_DTO_PARENT_DOMAIN_NAME,
  KEY_VANITY_NAMESERVER_SET_DTO_SET_ID,
  KEY_VANITY_NAMESERVER_SET_DTO_SOA_RNAME,
] as const satisfies (keyof VanityNameserverSetDTO)[];

export const KEY_VANITY_NAMESERVER_SET_SUMMARY_DTO_EXPIRES_ON = 'expires_on' satisfies keyof VanityNameserverSetSummaryDTO;
export const KEY_VANITY_NAMESERVER_SET_SUMMARY_DTO_GRACE_PERIOD_ENDS_AT = 'grace_period_ends_at' satisfies keyof VanityNameserverSetSummaryDTO;
export const KEY_VANITY_NAMESERVER_SET_SUMMARY_DTO_IS_DEFAULT = 'is_default' satisfies keyof VanityNameserverSetSummaryDTO;
export const KEY_VANITY_NAMESERVER_SET_SUMMARY_DTO_NAME = 'name' satisfies keyof VanityNameserverSetSummaryDTO;
export const KEY_VANITY_NAMESERVER_SET_SUMMARY_DTO_NAMESERVERS = 'nameservers' satisfies keyof VanityNameserverSetSummaryDTO;
export const KEY_VANITY_NAMESERVER_SET_SUMMARY_DTO_ORGANIZATION_ID = 'organization_id' satisfies keyof VanityNameserverSetSummaryDTO;
export const KEY_VANITY_NAMESERVER_SET_SUMMARY_DTO_PARENT_DOMAIN_NAME = 'parent_domain_name' satisfies keyof VanityNameserverSetSummaryDTO;
export const KEY_VANITY_NAMESERVER_SET_SUMMARY_DTO_RENEW_SCHEDULED_AT = 'renew_scheduled_at' satisfies keyof VanityNameserverSetSummaryDTO;
export const KEY_VANITY_NAMESERVER_SET_SUMMARY_DTO_RENEWAL_MODE = 'renewal_mode' satisfies keyof VanityNameserverSetSummaryDTO;
export const KEY_VANITY_NAMESERVER_SET_SUMMARY_DTO_SET_ID = 'set_id' satisfies keyof VanityNameserverSetSummaryDTO;
export const KEY_VANITY_NAMESERVER_SET_SUMMARY_DTO_SOA_RNAME = 'soa_rname' satisfies keyof VanityNameserverSetSummaryDTO;
export const KEY_VANITY_NAMESERVER_SET_SUMMARY_DTO_STATUS = 'status' satisfies keyof VanityNameserverSetSummaryDTO;

export const KEYS_VANITY_NAMESERVER_SET_SUMMARY_DTO = [
  KEY_VANITY_NAMESERVER_SET_SUMMARY_DTO_EXPIRES_ON,
  KEY_VANITY_NAMESERVER_SET_SUMMARY_DTO_GRACE_PERIOD_ENDS_AT,
  KEY_VANITY_NAMESERVER_SET_SUMMARY_DTO_IS_DEFAULT,
  KEY_VANITY_NAMESERVER_SET_SUMMARY_DTO_NAME,
  KEY_VANITY_NAMESERVER_SET_SUMMARY_DTO_NAMESERVERS,
  KEY_VANITY_NAMESERVER_SET_SUMMARY_DTO_ORGANIZATION_ID,
  KEY_VANITY_NAMESERVER_SET_SUMMARY_DTO_PARENT_DOMAIN_NAME,
  KEY_VANITY_NAMESERVER_SET_SUMMARY_DTO_RENEW_SCHEDULED_AT,
  KEY_VANITY_NAMESERVER_SET_SUMMARY_DTO_RENEWAL_MODE,
  KEY_VANITY_NAMESERVER_SET_SUMMARY_DTO_SET_ID,
  KEY_VANITY_NAMESERVER_SET_SUMMARY_DTO_SOA_RNAME,
  KEY_VANITY_NAMESERVER_SET_SUMMARY_DTO_STATUS,
] as const satisfies (keyof VanityNameserverSetSummaryDTO)[];

export const KEY_VANITY_NS_CHECK_PUBLIC_REQ_SET_ID = 'set_id' satisfies keyof VanityNsCheckPublicReq;

export const KEYS_VANITY_NS_CHECK_PUBLIC_REQ = [
  KEY_VANITY_NS_CHECK_PUBLIC_REQ_SET_ID,
] as const satisfies (keyof VanityNsCheckPublicReq)[];

export const KEY_VANITY_NS_CHECK_RES_CHECKS = 'checks' satisfies keyof VanityNsCheckRes;
export const KEY_VANITY_NS_CHECK_RES_PARENT_DOMAIN_NAME = 'parent_domain_name' satisfies keyof VanityNsCheckRes;
export const KEY_VANITY_NS_CHECK_RES_SET_ID = 'set_id' satisfies keyof VanityNsCheckRes;
export const KEY_VANITY_NS_CHECK_RES_STATUS = 'status' satisfies keyof VanityNsCheckRes;
export const KEY_VANITY_NS_CHECK_RES_SUMMARY = 'summary' satisfies keyof VanityNsCheckRes;

export const KEYS_VANITY_NS_CHECK_RES = [
  KEY_VANITY_NS_CHECK_RES_CHECKS,
  KEY_VANITY_NS_CHECK_RES_PARENT_DOMAIN_NAME,
  KEY_VANITY_NS_CHECK_RES_SET_ID,
  KEY_VANITY_NS_CHECK_RES_STATUS,
  KEY_VANITY_NS_CHECK_RES_SUMMARY,
] as const satisfies (keyof VanityNsCheckRes)[];

export const KEY_VANITY_NS_CHECK_RESULT_DTO_CONFIDENCE = 'confidence' satisfies keyof VanityNsCheckResultDTO;
export const KEY_VANITY_NS_CHECK_RESULT_DTO_DETAIL = 'detail' satisfies keyof VanityNsCheckResultDTO;
export const KEY_VANITY_NS_CHECK_RESULT_DTO_ID = 'id' satisfies keyof VanityNsCheckResultDTO;
export const KEY_VANITY_NS_CHECK_RESULT_DTO_LABEL = 'label' satisfies keyof VanityNsCheckResultDTO;
export const KEY_VANITY_NS_CHECK_RESULT_DTO_OBSERVED = 'observed' satisfies keyof VanityNsCheckResultDTO;
export const KEY_VANITY_NS_CHECK_RESULT_DTO_REMEDIATION = 'remediation' satisfies keyof VanityNsCheckResultDTO;
export const KEY_VANITY_NS_CHECK_RESULT_DTO_SEVERITY = 'severity' satisfies keyof VanityNsCheckResultDTO;
export const KEY_VANITY_NS_CHECK_RESULT_DTO_SOURCE = 'source' satisfies keyof VanityNsCheckResultDTO;
export const KEY_VANITY_NS_CHECK_RESULT_DTO_STATUS = 'status' satisfies keyof VanityNsCheckResultDTO;

export const KEYS_VANITY_NS_CHECK_RESULT_DTO = [
  KEY_VANITY_NS_CHECK_RESULT_DTO_CONFIDENCE,
  KEY_VANITY_NS_CHECK_RESULT_DTO_DETAIL,
  KEY_VANITY_NS_CHECK_RESULT_DTO_ID,
  KEY_VANITY_NS_CHECK_RESULT_DTO_LABEL,
  KEY_VANITY_NS_CHECK_RESULT_DTO_OBSERVED,
  KEY_VANITY_NS_CHECK_RESULT_DTO_REMEDIATION,
  KEY_VANITY_NS_CHECK_RESULT_DTO_SEVERITY,
  KEY_VANITY_NS_CHECK_RESULT_DTO_SOURCE,
  KEY_VANITY_NS_CHECK_RESULT_DTO_STATUS,
] as const satisfies (keyof VanityNsCheckResultDTO)[];

export const KEY_VANITY_NS_CHECK_SUMMARY_DTO_DETAIL = 'detail' satisfies keyof VanityNsCheckSummaryDTO;
export const KEY_VANITY_NS_CHECK_SUMMARY_DTO_STATE = 'state' satisfies keyof VanityNsCheckSummaryDTO;

export const KEYS_VANITY_NS_CHECK_SUMMARY_DTO = [
  KEY_VANITY_NS_CHECK_SUMMARY_DTO_DETAIL,
  KEY_VANITY_NS_CHECK_SUMMARY_DTO_STATE,
] as const satisfies (keyof VanityNsCheckSummaryDTO)[];

export const KEY_VERIFICATION_DEADLINE_DATE = 'date' satisfies keyof VerificationDeadline;
export const KEY_VERIFICATION_DEADLINE_TYPE = 'type' satisfies keyof VerificationDeadline;

export const KEYS_VERIFICATION_DEADLINE = [
  KEY_VERIFICATION_DEADLINE_DATE,
  KEY_VERIFICATION_DEADLINE_TYPE,
] as const satisfies (keyof VerificationDeadline)[];

export const KEY_VERIFICATION_REGISTRANT_DETAILS_CONTACT_ID = 'contact_id' satisfies keyof VerificationRegistrantDetails;
export const KEY_VERIFICATION_REGISTRANT_DETAILS_EMAIL = 'email' satisfies keyof VerificationRegistrantDetails;
export const KEY_VERIFICATION_REGISTRANT_DETAILS_NAME = 'name' satisfies keyof VerificationRegistrantDetails;

export const KEYS_VERIFICATION_REGISTRANT_DETAILS = [
  KEY_VERIFICATION_REGISTRANT_DETAILS_CONTACT_ID,
  KEY_VERIFICATION_REGISTRANT_DETAILS_EMAIL,
  KEY_VERIFICATION_REGISTRANT_DETAILS_NAME,
] as const satisfies (keyof VerificationRegistrantDetails)[];

export const KEY_VERIFICATION_CLAIMS = 'claims' satisfies keyof Verification;
export const KEY_VERIFICATION_DEADLINES = 'deadlines' satisfies keyof Verification;

export const KEYS_VERIFICATION = [
  KEY_VERIFICATION_CLAIMS,
  KEY_VERIFICATION_DEADLINES,
] as const satisfies (keyof Verification)[];

export const KEY_WAITLIST_APPLY_REQUEST_NOTE = 'note' satisfies keyof WaitlistApplyRequest;

export const KEYS_WAITLIST_APPLY_REQUEST = [
  KEY_WAITLIST_APPLY_REQUEST_NOTE,
] as const satisfies (keyof WaitlistApplyRequest)[];

export const KEY_WAITLIST_ENTRY_APPLIED_ON = 'applied_on' satisfies keyof WaitlistEntry;
export const KEY_WAITLIST_ENTRY_DECIDED_ON = 'decided_on' satisfies keyof WaitlistEntry;
export const KEY_WAITLIST_ENTRY_PRODUCT = 'product' satisfies keyof WaitlistEntry;
export const KEY_WAITLIST_ENTRY_STATUS = 'status' satisfies keyof WaitlistEntry;

export const KEYS_WAITLIST_ENTRY = [
  KEY_WAITLIST_ENTRY_APPLIED_ON,
  KEY_WAITLIST_ENTRY_DECIDED_ON,
  KEY_WAITLIST_ENTRY_PRODUCT,
  KEY_WAITLIST_ENTRY_STATUS,
] as const satisfies (keyof WaitlistEntry)[];

export const KEY_WAITLIST_PRODUCT_LIST_PRODUCTS = 'products' satisfies keyof WaitlistProductList;

export const KEYS_WAITLIST_PRODUCT_LIST = [
  KEY_WAITLIST_PRODUCT_LIST_PRODUCTS,
] as const satisfies (keyof WaitlistProductList)[];

export const KEY_WAITLIST_PRODUCT_STATE_APPLIED_ON = 'applied_on' satisfies keyof WaitlistProductState;
export const KEY_WAITLIST_PRODUCT_STATE_CAN_APPLY = 'can_apply' satisfies keyof WaitlistProductState;
export const KEY_WAITLIST_PRODUCT_STATE_DECIDED_ON = 'decided_on' satisfies keyof WaitlistProductState;
export const KEY_WAITLIST_PRODUCT_STATE_DESCRIPTION = 'description' satisfies keyof WaitlistProductState;
export const KEY_WAITLIST_PRODUCT_STATE_DISPLAY_NAME = 'display_name' satisfies keyof WaitlistProductState;
export const KEY_WAITLIST_PRODUCT_STATE_PRODUCT = 'product' satisfies keyof WaitlistProductState;
export const KEY_WAITLIST_PRODUCT_STATE_STATUS = 'status' satisfies keyof WaitlistProductState;

export const KEYS_WAITLIST_PRODUCT_STATE = [
  KEY_WAITLIST_PRODUCT_STATE_APPLIED_ON,
  KEY_WAITLIST_PRODUCT_STATE_CAN_APPLY,
  KEY_WAITLIST_PRODUCT_STATE_DECIDED_ON,
  KEY_WAITLIST_PRODUCT_STATE_DESCRIPTION,
  KEY_WAITLIST_PRODUCT_STATE_DISPLAY_NAME,
  KEY_WAITLIST_PRODUCT_STATE_PRODUCT,
  KEY_WAITLIST_PRODUCT_STATE_STATUS,
] as const satisfies (keyof WaitlistProductState)[];

export const KEY_WHITELABEL_BASE_CREATE_LABEL = 'label' satisfies keyof WhitelabelBaseCreate;
export const KEY_WHITELABEL_BASE_CREATE_PERIOD = 'period' satisfies keyof WhitelabelBaseCreate;
export const KEY_WHITELABEL_BASE_CREATE_TIER = 'tier' satisfies keyof WhitelabelBaseCreate;

export const KEYS_WHITELABEL_BASE_CREATE = [
  KEY_WHITELABEL_BASE_CREATE_LABEL,
  KEY_WHITELABEL_BASE_CREATE_PERIOD,
  KEY_WHITELABEL_BASE_CREATE_TIER,
] as const satisfies (keyof WhitelabelBaseCreate)[];

export const KEY_WHITELABEL_BRANDING_PATCH_ENABLED = 'enabled' satisfies keyof WhitelabelBrandingPatch;
export const KEY_WHITELABEL_BRANDING_PATCH_LABEL = 'label' satisfies keyof WhitelabelBrandingPatch;
export const KEY_WHITELABEL_BRANDING_PATCH_RENEWAL_MODE = 'renewal_mode' satisfies keyof WhitelabelBrandingPatch;

export const KEYS_WHITELABEL_BRANDING_PATCH = [
  KEY_WHITELABEL_BRANDING_PATCH_ENABLED,
  KEY_WHITELABEL_BRANDING_PATCH_LABEL,
  KEY_WHITELABEL_BRANDING_PATCH_RENEWAL_MODE,
] as const satisfies (keyof WhitelabelBrandingPatch)[];

export const KEY_WHITELABEL_BRANDING_RECHECK_AUTH_SUBDOMAIN = 'auth_subdomain' satisfies keyof WhitelabelBrandingRecheck;
export const KEY_WHITELABEL_BRANDING_RECHECK_CREATE_ZONE = 'create_zone' satisfies keyof WhitelabelBrandingRecheck;
export const KEY_WHITELABEL_BRANDING_RECHECK_DASHBOARD_SUBDOMAIN = 'dashboard_subdomain' satisfies keyof WhitelabelBrandingRecheck;
export const KEY_WHITELABEL_BRANDING_RECHECK_HOSTNAME = 'hostname' satisfies keyof WhitelabelBrandingRecheck;

export const KEYS_WHITELABEL_BRANDING_RECHECK = [
  KEY_WHITELABEL_BRANDING_RECHECK_AUTH_SUBDOMAIN,
  KEY_WHITELABEL_BRANDING_RECHECK_CREATE_ZONE,
  KEY_WHITELABEL_BRANDING_RECHECK_DASHBOARD_SUBDOMAIN,
  KEY_WHITELABEL_BRANDING_RECHECK_HOSTNAME,
] as const satisfies (keyof WhitelabelBrandingRecheck)[];

export const KEY_WHITELABEL_BRANDING_AUTH_HOSTNAME = 'auth_hostname' satisfies keyof WhitelabelBranding;
export const KEY_WHITELABEL_BRANDING_BASE_AUTH_HOSTNAME = 'base_auth_hostname' satisfies keyof WhitelabelBranding;
export const KEY_WHITELABEL_BRANDING_BASE_HOSTNAME = 'base_hostname' satisfies keyof WhitelabelBranding;
export const KEY_WHITELABEL_BRANDING_BASE_LABEL = 'base_label' satisfies keyof WhitelabelBranding;
export const KEY_WHITELABEL_BRANDING_CREATED_ON = 'created_on' satisfies keyof WhitelabelBranding;
export const KEY_WHITELABEL_BRANDING_ENABLED = 'enabled' satisfies keyof WhitelabelBranding;
export const KEY_WHITELABEL_BRANDING_FAILURE_CODE = 'failure_code' satisfies keyof WhitelabelBranding;
export const KEY_WHITELABEL_BRANDING_FAILURE_DETAIL = 'failure_detail' satisfies keyof WhitelabelBranding;
export const KEY_WHITELABEL_BRANDING_FAILURE_TYPE = 'failure_type' satisfies keyof WhitelabelBranding;
export const KEY_WHITELABEL_BRANDING_HOSTNAME = 'hostname' satisfies keyof WhitelabelBranding;
export const KEY_WHITELABEL_BRANDING_KEYCLOAK_CLIENT_ID = 'keycloak_client_id' satisfies keyof WhitelabelBranding;
export const KEY_WHITELABEL_BRANDING_ONBOARDING_STATUS = 'onboarding_status' satisfies keyof WhitelabelBranding;
export const KEY_WHITELABEL_BRANDING_ORGANIZATION_ID = 'organization_id' satisfies keyof WhitelabelBranding;
export const KEY_WHITELABEL_BRANDING_SUBSCRIPTION = 'subscription' satisfies keyof WhitelabelBranding;
export const KEY_WHITELABEL_BRANDING_TIER = 'tier' satisfies keyof WhitelabelBranding;
export const KEY_WHITELABEL_BRANDING_UPDATED_ON = 'updated_on' satisfies keyof WhitelabelBranding;
export const KEY_WHITELABEL_BRANDING_VERIFICATION_DOMAIN = 'verification_domain' satisfies keyof WhitelabelBranding;
export const KEY_WHITELABEL_BRANDING_WHITELABEL_BRANDING_ID = 'whitelabel_branding_id' satisfies keyof WhitelabelBranding;

export const KEYS_WHITELABEL_BRANDING = [
  KEY_WHITELABEL_BRANDING_AUTH_HOSTNAME,
  KEY_WHITELABEL_BRANDING_BASE_AUTH_HOSTNAME,
  KEY_WHITELABEL_BRANDING_BASE_HOSTNAME,
  KEY_WHITELABEL_BRANDING_BASE_LABEL,
  KEY_WHITELABEL_BRANDING_CREATED_ON,
  KEY_WHITELABEL_BRANDING_ENABLED,
  KEY_WHITELABEL_BRANDING_FAILURE_CODE,
  KEY_WHITELABEL_BRANDING_FAILURE_DETAIL,
  KEY_WHITELABEL_BRANDING_FAILURE_TYPE,
  KEY_WHITELABEL_BRANDING_HOSTNAME,
  KEY_WHITELABEL_BRANDING_KEYCLOAK_CLIENT_ID,
  KEY_WHITELABEL_BRANDING_ONBOARDING_STATUS,
  KEY_WHITELABEL_BRANDING_ORGANIZATION_ID,
  KEY_WHITELABEL_BRANDING_SUBSCRIPTION,
  KEY_WHITELABEL_BRANDING_TIER,
  KEY_WHITELABEL_BRANDING_UPDATED_ON,
  KEY_WHITELABEL_BRANDING_VERIFICATION_DOMAIN,
  KEY_WHITELABEL_BRANDING_WHITELABEL_BRANDING_ID,
] as const satisfies (keyof WhitelabelBranding)[];

export const KEY_WHITELABEL_PLUS_CREATE_AUTH_SUBDOMAIN = 'auth_subdomain' satisfies keyof WhitelabelPlusCreate;
export const KEY_WHITELABEL_PLUS_CREATE_CREATE_ZONE = 'create_zone' satisfies keyof WhitelabelPlusCreate;
export const KEY_WHITELABEL_PLUS_CREATE_DASHBOARD_SUBDOMAIN = 'dashboard_subdomain' satisfies keyof WhitelabelPlusCreate;
export const KEY_WHITELABEL_PLUS_CREATE_HOSTNAME = 'hostname' satisfies keyof WhitelabelPlusCreate;
export const KEY_WHITELABEL_PLUS_CREATE_LABEL = 'label' satisfies keyof WhitelabelPlusCreate;
export const KEY_WHITELABEL_PLUS_CREATE_PERIOD = 'period' satisfies keyof WhitelabelPlusCreate;
export const KEY_WHITELABEL_PLUS_CREATE_TIER = 'tier' satisfies keyof WhitelabelPlusCreate;

export const KEYS_WHITELABEL_PLUS_CREATE = [
  KEY_WHITELABEL_PLUS_CREATE_AUTH_SUBDOMAIN,
  KEY_WHITELABEL_PLUS_CREATE_CREATE_ZONE,
  KEY_WHITELABEL_PLUS_CREATE_DASHBOARD_SUBDOMAIN,
  KEY_WHITELABEL_PLUS_CREATE_HOSTNAME,
  KEY_WHITELABEL_PLUS_CREATE_LABEL,
  KEY_WHITELABEL_PLUS_CREATE_PERIOD,
  KEY_WHITELABEL_PLUS_CREATE_TIER,
] as const satisfies (keyof WhitelabelPlusCreate)[];

export const KEY_WHITELABEL_SUBSCRIPTION_INFO_EXPIRES_ON = 'expires_on' satisfies keyof WhitelabelSubscriptionInfo;
export const KEY_WHITELABEL_SUBSCRIPTION_INFO_GRACE_PERIOD_ENDS_AT = 'grace_period_ends_at' satisfies keyof WhitelabelSubscriptionInfo;
export const KEY_WHITELABEL_SUBSCRIPTION_INFO_PERIOD = 'period' satisfies keyof WhitelabelSubscriptionInfo;
export const KEY_WHITELABEL_SUBSCRIPTION_INFO_RENEW_SCHEDULED_AT = 'renew_scheduled_at' satisfies keyof WhitelabelSubscriptionInfo;
export const KEY_WHITELABEL_SUBSCRIPTION_INFO_RENEWAL_MODE = 'renewal_mode' satisfies keyof WhitelabelSubscriptionInfo;

export const KEYS_WHITELABEL_SUBSCRIPTION_INFO = [
  KEY_WHITELABEL_SUBSCRIPTION_INFO_EXPIRES_ON,
  KEY_WHITELABEL_SUBSCRIPTION_INFO_GRACE_PERIOD_ENDS_AT,
  KEY_WHITELABEL_SUBSCRIPTION_INFO_PERIOD,
  KEY_WHITELABEL_SUBSCRIPTION_INFO_RENEW_SCHEDULED_AT,
  KEY_WHITELABEL_SUBSCRIPTION_INFO_RENEWAL_MODE,
] as const satisfies (keyof WhitelabelSubscriptionInfo)[];

export const KEY_WHITELABEL_UPGRADE_TO_PLUS_AUTH_SUBDOMAIN = 'auth_subdomain' satisfies keyof WhitelabelUpgradeToPlus;
export const KEY_WHITELABEL_UPGRADE_TO_PLUS_CREATE_ZONE = 'create_zone' satisfies keyof WhitelabelUpgradeToPlus;
export const KEY_WHITELABEL_UPGRADE_TO_PLUS_DASHBOARD_SUBDOMAIN = 'dashboard_subdomain' satisfies keyof WhitelabelUpgradeToPlus;
export const KEY_WHITELABEL_UPGRADE_TO_PLUS_HOSTNAME = 'hostname' satisfies keyof WhitelabelUpgradeToPlus;

export const KEYS_WHITELABEL_UPGRADE_TO_PLUS = [
  KEY_WHITELABEL_UPGRADE_TO_PLUS_AUTH_SUBDOMAIN,
  KEY_WHITELABEL_UPGRADE_TO_PLUS_CREATE_ZONE,
  KEY_WHITELABEL_UPGRADE_TO_PLUS_DASHBOARD_SUBDOMAIN,
  KEY_WHITELABEL_UPGRADE_TO_PLUS_HOSTNAME,
] as const satisfies (keyof WhitelabelUpgradeToPlus)[];

export const KEY_WHOIS_BASE_WHOIS_SERVER = 'whois_server' satisfies keyof WhoisBase;

export const KEYS_WHOIS_BASE = [
  KEY_WHOIS_BASE_WHOIS_SERVER,
] as const satisfies (keyof WhoisBase)[];

export const KEY_ZONE_NXDOMAIN_NAME_FIRST_LISTED_DATE = 'first_listed_date' satisfies keyof ZoneNxdomainName;
export const KEY_ZONE_NXDOMAIN_NAME_LAST_LISTED_DATE = 'last_listed_date' satisfies keyof ZoneNxdomainName;
export const KEY_ZONE_NXDOMAIN_NAME_LISTED_DAYS = 'listed_days' satisfies keyof ZoneNxdomainName;
export const KEY_ZONE_NXDOMAIN_NAME_NXDOMAIN_COUNT = 'nxdomain_count' satisfies keyof ZoneNxdomainName;
export const KEY_ZONE_NXDOMAIN_NAME_QNAME = 'qname' satisfies keyof ZoneNxdomainName;
export const KEY_ZONE_NXDOMAIN_NAME_QTYPE = 'qtype' satisfies keyof ZoneNxdomainName;

export const KEYS_ZONE_NXDOMAIN_NAME = [
  KEY_ZONE_NXDOMAIN_NAME_FIRST_LISTED_DATE,
  KEY_ZONE_NXDOMAIN_NAME_LAST_LISTED_DATE,
  KEY_ZONE_NXDOMAIN_NAME_LISTED_DAYS,
  KEY_ZONE_NXDOMAIN_NAME_NXDOMAIN_COUNT,
  KEY_ZONE_NXDOMAIN_NAME_QNAME,
  KEY_ZONE_NXDOMAIN_NAME_QTYPE,
] as const satisfies (keyof ZoneNxdomainName)[];

export const KEY_ZONE_NXDOMAIN_STATISTICS_DATA_AVAILABLE_FROM = 'data_available_from' satisfies keyof ZoneNxdomainStatistics;
export const KEY_ZONE_NXDOMAIN_STATISTICS_DATA_AVAILABLE_TO = 'data_available_to' satisfies keyof ZoneNxdomainStatistics;
export const KEY_ZONE_NXDOMAIN_STATISTICS_DATA_COMPLETE_TO = 'data_complete_to' satisfies keyof ZoneNxdomainStatistics;
export const KEY_ZONE_NXDOMAIN_STATISTICS_END_DATE = 'end_date' satisfies keyof ZoneNxdomainStatistics;
export const KEY_ZONE_NXDOMAIN_STATISTICS_PAGINATION = 'pagination' satisfies keyof ZoneNxdomainStatistics;
export const KEY_ZONE_NXDOMAIN_STATISTICS_QTYPE = 'qtype' satisfies keyof ZoneNxdomainStatistics;
export const KEY_ZONE_NXDOMAIN_STATISTICS_RESULTS = 'results' satisfies keyof ZoneNxdomainStatistics;
export const KEY_ZONE_NXDOMAIN_STATISTICS_START_DATE = 'start_date' satisfies keyof ZoneNxdomainStatistics;
export const KEY_ZONE_NXDOMAIN_STATISTICS_TOTALS = 'totals' satisfies keyof ZoneNxdomainStatistics;
export const KEY_ZONE_NXDOMAIN_STATISTICS_ZONE_NAME = 'zone_name' satisfies keyof ZoneNxdomainStatistics;

export const KEYS_ZONE_NXDOMAIN_STATISTICS = [
  KEY_ZONE_NXDOMAIN_STATISTICS_DATA_AVAILABLE_FROM,
  KEY_ZONE_NXDOMAIN_STATISTICS_DATA_AVAILABLE_TO,
  KEY_ZONE_NXDOMAIN_STATISTICS_DATA_COMPLETE_TO,
  KEY_ZONE_NXDOMAIN_STATISTICS_END_DATE,
  KEY_ZONE_NXDOMAIN_STATISTICS_PAGINATION,
  KEY_ZONE_NXDOMAIN_STATISTICS_QTYPE,
  KEY_ZONE_NXDOMAIN_STATISTICS_RESULTS,
  KEY_ZONE_NXDOMAIN_STATISTICS_START_DATE,
  KEY_ZONE_NXDOMAIN_STATISTICS_TOTALS,
  KEY_ZONE_NXDOMAIN_STATISTICS_ZONE_NAME,
] as const satisfies (keyof ZoneNxdomainStatistics)[];

export const KEY_ZONE_NXDOMAIN_TOTALS_LISTED_NXDOMAIN_COUNT = 'listed_nxdomain_count' satisfies keyof ZoneNxdomainTotals;
export const KEY_ZONE_NXDOMAIN_TOTALS_NXDOMAIN_COUNT = 'nxdomain_count' satisfies keyof ZoneNxdomainTotals;

export const KEYS_ZONE_NXDOMAIN_TOTALS = [
  KEY_ZONE_NXDOMAIN_TOTALS_LISTED_NXDOMAIN_COUNT,
  KEY_ZONE_NXDOMAIN_TOTALS_NXDOMAIN_COUNT,
] as const satisfies (keyof ZoneNxdomainTotals)[];

export const KEY_ZONE_STATISTICS_BUCKET_COVERED_FROM = 'covered_from' satisfies keyof ZoneStatisticsBucket;
export const KEY_ZONE_STATISTICS_BUCKET_COVERED_TO = 'covered_to' satisfies keyof ZoneStatisticsBucket;
export const KEY_ZONE_STATISTICS_BUCKET_NXDOMAIN_COUNT = 'nxdomain_count' satisfies keyof ZoneStatisticsBucket;
export const KEY_ZONE_STATISTICS_BUCKET_PARTIAL = 'partial' satisfies keyof ZoneStatisticsBucket;
export const KEY_ZONE_STATISTICS_BUCKET_PERIOD_END = 'period_end' satisfies keyof ZoneStatisticsBucket;
export const KEY_ZONE_STATISTICS_BUCKET_PERIOD_START = 'period_start' satisfies keyof ZoneStatisticsBucket;
export const KEY_ZONE_STATISTICS_BUCKET_QUERY_COUNT = 'query_count' satisfies keyof ZoneStatisticsBucket;

export const KEYS_ZONE_STATISTICS_BUCKET = [
  KEY_ZONE_STATISTICS_BUCKET_COVERED_FROM,
  KEY_ZONE_STATISTICS_BUCKET_COVERED_TO,
  KEY_ZONE_STATISTICS_BUCKET_NXDOMAIN_COUNT,
  KEY_ZONE_STATISTICS_BUCKET_PARTIAL,
  KEY_ZONE_STATISTICS_BUCKET_PERIOD_END,
  KEY_ZONE_STATISTICS_BUCKET_PERIOD_START,
  KEY_ZONE_STATISTICS_BUCKET_QUERY_COUNT,
] as const satisfies (keyof ZoneStatisticsBucket)[];

export const KEY_ZONE_STATISTICS_BUCKETS = 'buckets' satisfies keyof ZoneStatistics;
export const KEY_ZONE_STATISTICS_DATA_AVAILABLE_FROM = 'data_available_from' satisfies keyof ZoneStatistics;
export const KEY_ZONE_STATISTICS_DATA_AVAILABLE_TO = 'data_available_to' satisfies keyof ZoneStatistics;
export const KEY_ZONE_STATISTICS_END_DATE = 'end_date' satisfies keyof ZoneStatistics;
export const KEY_ZONE_STATISTICS_GRANULARITY = 'granularity' satisfies keyof ZoneStatistics;
export const KEY_ZONE_STATISTICS_START_DATE = 'start_date' satisfies keyof ZoneStatistics;
export const KEY_ZONE_STATISTICS_TOTALS = 'totals' satisfies keyof ZoneStatistics;
export const KEY_ZONE_STATISTICS_ZONE_NAME = 'zone_name' satisfies keyof ZoneStatistics;

export const KEYS_ZONE_STATISTICS = [
  KEY_ZONE_STATISTICS_BUCKETS,
  KEY_ZONE_STATISTICS_DATA_AVAILABLE_FROM,
  KEY_ZONE_STATISTICS_DATA_AVAILABLE_TO,
  KEY_ZONE_STATISTICS_END_DATE,
  KEY_ZONE_STATISTICS_GRANULARITY,
  KEY_ZONE_STATISTICS_START_DATE,
  KEY_ZONE_STATISTICS_TOTALS,
  KEY_ZONE_STATISTICS_ZONE_NAME,
] as const satisfies (keyof ZoneStatistics)[];

export const KEY_ZONE_STATISTICS_TOTALS_NXDOMAIN_COUNT = 'nxdomain_count' satisfies keyof ZoneStatisticsTotals;
export const KEY_ZONE_STATISTICS_TOTALS_QUERY_COUNT = 'query_count' satisfies keyof ZoneStatisticsTotals;

export const KEYS_ZONE_STATISTICS_TOTALS = [
  KEY_ZONE_STATISTICS_TOTALS_NXDOMAIN_COUNT,
  KEY_ZONE_STATISTICS_TOTALS_QUERY_COUNT,
] as const satisfies (keyof ZoneStatisticsTotals)[];

export const KEY_ZONE_VANITY_SET_UPDATE_VANITY_NAMESERVER_SET_ID = 'vanity_nameserver_set_id' satisfies keyof ZoneVanitySetUpdate;

export const KEYS_ZONE_VANITY_SET_UPDATE = [
  KEY_ZONE_VANITY_SET_UPDATE_VANITY_NAMESERVER_SET_ID,
] as const satisfies (keyof ZoneVanitySetUpdate)[];

export const KEY_ZONES_CONTEXT_CONTEXT_ID = 'context_id' satisfies keyof ZonesContext;
export const KEY_ZONES_CONTEXT_CONVERSATION_ID = 'conversation_id' satisfies keyof ZonesContext;
export const KEY_ZONES_CONTEXT_CREATED_AT = 'created_at' satisfies keyof ZonesContext;
export const KEY_ZONES_CONTEXT_KIND = 'kind' satisfies keyof ZonesContext;
export const KEY_ZONES_CONTEXT_ORGANIZATION_ID = 'organization_id' satisfies keyof ZonesContext;
export const KEY_ZONES_CONTEXT_PAYLOAD = 'payload' satisfies keyof ZonesContext;
export const KEY_ZONES_CONTEXT_USER_ID = 'user_id' satisfies keyof ZonesContext;

export const KEYS_ZONES_CONTEXT = [
  KEY_ZONES_CONTEXT_CONTEXT_ID,
  KEY_ZONES_CONTEXT_CONVERSATION_ID,
  KEY_ZONES_CONTEXT_CREATED_AT,
  KEY_ZONES_CONTEXT_KIND,
  KEY_ZONES_CONTEXT_ORGANIZATION_ID,
  KEY_ZONES_CONTEXT_PAYLOAD,
  KEY_ZONES_CONTEXT_USER_ID,
] as const satisfies (keyof ZonesContext)[];

export const KEY_ZONES_CONTEXT_CREATE_KIND = 'kind' satisfies keyof ZonesContextCreate;
export const KEY_ZONES_CONTEXT_CREATE_PAYLOAD = 'payload' satisfies keyof ZonesContextCreate;

export const KEYS_ZONES_CONTEXT_CREATE = [
  KEY_ZONES_CONTEXT_CREATE_KIND,
  KEY_ZONES_CONTEXT_CREATE_PAYLOAD,
] as const satisfies (keyof ZonesContextCreate)[];

export const KEY_ZONES_CONTEXT_PAYLOAD_META = 'meta' satisfies keyof ZonesContextPayload;
export const KEY_ZONES_CONTEXT_PAYLOAD_PAGINATION = 'pagination' satisfies keyof ZonesContextPayload;
export const KEY_ZONES_CONTEXT_PAYLOAD_RESULTS = 'results' satisfies keyof ZonesContextPayload;

export const KEYS_ZONES_CONTEXT_PAYLOAD = [
  KEY_ZONES_CONTEXT_PAYLOAD_META,
  KEY_ZONES_CONTEXT_PAYLOAD_PAGINATION,
  KEY_ZONES_CONTEXT_PAYLOAD_RESULTS,
] as const satisfies (keyof ZonesContextPayload)[];

export const KEY_REQUEST_AUTHCODE_BE_DETAIL = 'detail' satisfies keyof RequestAuthcodeBe;
export const KEY_REQUEST_AUTHCODE_BE_NAME = 'name' satisfies keyof RequestAuthcodeBe;
export const KEY_REQUEST_AUTHCODE_BE_SUCCESS = 'success' satisfies keyof RequestAuthcodeBe;

export const KEYS_REQUEST_AUTHCODE_BE = [
  KEY_REQUEST_AUTHCODE_BE_DETAIL,
  KEY_REQUEST_AUTHCODE_BE_NAME,
  KEY_REQUEST_AUTHCODE_BE_SUCCESS,
] as const satisfies (keyof RequestAuthcodeBe)[];

export const KEY_REQUEST_AUTHCODE_CYMRU_AUTH_CODE = 'auth_code' satisfies keyof RequestAuthcodeCymru;
export const KEY_REQUEST_AUTHCODE_CYMRU_DETAIL = 'detail' satisfies keyof RequestAuthcodeCymru;
export const KEY_REQUEST_AUTHCODE_CYMRU_NAME = 'name' satisfies keyof RequestAuthcodeCymru;
export const KEY_REQUEST_AUTHCODE_CYMRU_SUCCESS = 'success' satisfies keyof RequestAuthcodeCymru;

export const KEYS_REQUEST_AUTHCODE_CYMRU = [
  KEY_REQUEST_AUTHCODE_CYMRU_AUTH_CODE,
  KEY_REQUEST_AUTHCODE_CYMRU_DETAIL,
  KEY_REQUEST_AUTHCODE_CYMRU_NAME,
  KEY_REQUEST_AUTHCODE_CYMRU_SUCCESS,
] as const satisfies (keyof RequestAuthcodeCymru)[];

export const KEY_REQUEST_AUTHCODE_CZ_DETAIL = 'detail' satisfies keyof RequestAuthcodeCz;
export const KEY_REQUEST_AUTHCODE_CZ_NAME = 'name' satisfies keyof RequestAuthcodeCz;
export const KEY_REQUEST_AUTHCODE_CZ_RECIPIENTS = 'recipients' satisfies keyof RequestAuthcodeCz;
export const KEY_REQUEST_AUTHCODE_CZ_SUCCESS = 'success' satisfies keyof RequestAuthcodeCz;

export const KEYS_REQUEST_AUTHCODE_CZ = [
  KEY_REQUEST_AUTHCODE_CZ_DETAIL,
  KEY_REQUEST_AUTHCODE_CZ_NAME,
  KEY_REQUEST_AUTHCODE_CZ_RECIPIENTS,
  KEY_REQUEST_AUTHCODE_CZ_SUCCESS,
] as const satisfies (keyof RequestAuthcodeCz)[];

export const KEY_REQUEST_AUTHCODE_DK_AUTH_CODE = 'auth_code' satisfies keyof RequestAuthcodeDk;
export const KEY_REQUEST_AUTHCODE_DK_AUTH_CODE_EXPIRES_ON = 'auth_code_expires_on' satisfies keyof RequestAuthcodeDk;
export const KEY_REQUEST_AUTHCODE_DK_DETAIL = 'detail' satisfies keyof RequestAuthcodeDk;
export const KEY_REQUEST_AUTHCODE_DK_NAME = 'name' satisfies keyof RequestAuthcodeDk;
export const KEY_REQUEST_AUTHCODE_DK_SUCCESS = 'success' satisfies keyof RequestAuthcodeDk;

export const KEYS_REQUEST_AUTHCODE_DK = [
  KEY_REQUEST_AUTHCODE_DK_AUTH_CODE,
  KEY_REQUEST_AUTHCODE_DK_AUTH_CODE_EXPIRES_ON,
  KEY_REQUEST_AUTHCODE_DK_DETAIL,
  KEY_REQUEST_AUTHCODE_DK_NAME,
  KEY_REQUEST_AUTHCODE_DK_SUCCESS,
] as const satisfies (keyof RequestAuthcodeDk)[];

export const KEY_REQUEST_AUTHCODE_EU_AUTH_CODE = 'auth_code' satisfies keyof RequestAuthcodeEu;
export const KEY_REQUEST_AUTHCODE_EU_AUTH_CODE_EXPIRES_ON = 'auth_code_expires_on' satisfies keyof RequestAuthcodeEu;
export const KEY_REQUEST_AUTHCODE_EU_DETAIL = 'detail' satisfies keyof RequestAuthcodeEu;
export const KEY_REQUEST_AUTHCODE_EU_NAME = 'name' satisfies keyof RequestAuthcodeEu;
export const KEY_REQUEST_AUTHCODE_EU_SUCCESS = 'success' satisfies keyof RequestAuthcodeEu;

export const KEYS_REQUEST_AUTHCODE_EU = [
  KEY_REQUEST_AUTHCODE_EU_AUTH_CODE,
  KEY_REQUEST_AUTHCODE_EU_AUTH_CODE_EXPIRES_ON,
  KEY_REQUEST_AUTHCODE_EU_DETAIL,
  KEY_REQUEST_AUTHCODE_EU_NAME,
  KEY_REQUEST_AUTHCODE_EU_SUCCESS,
] as const satisfies (keyof RequestAuthcodeEu)[];

export const KEY_REQUEST_AUTHCODE_LT_AUTH_CODE = 'auth_code' satisfies keyof RequestAuthcodeLt;
export const KEY_REQUEST_AUTHCODE_LT_AUTH_CODE_EXPIRES_ON = 'auth_code_expires_on' satisfies keyof RequestAuthcodeLt;
export const KEY_REQUEST_AUTHCODE_LT_DETAIL = 'detail' satisfies keyof RequestAuthcodeLt;
export const KEY_REQUEST_AUTHCODE_LT_NAME = 'name' satisfies keyof RequestAuthcodeLt;
export const KEY_REQUEST_AUTHCODE_LT_SUCCESS = 'success' satisfies keyof RequestAuthcodeLt;

export const KEYS_REQUEST_AUTHCODE_LT = [
  KEY_REQUEST_AUTHCODE_LT_AUTH_CODE,
  KEY_REQUEST_AUTHCODE_LT_AUTH_CODE_EXPIRES_ON,
  KEY_REQUEST_AUTHCODE_LT_DETAIL,
  KEY_REQUEST_AUTHCODE_LT_NAME,
  KEY_REQUEST_AUTHCODE_LT_SUCCESS,
] as const satisfies (keyof RequestAuthcodeLt)[];

export const KEY_REQUEST_AUTHCODE_NU_AUTH_CODE = 'auth_code' satisfies keyof RequestAuthcodeNu;
export const KEY_REQUEST_AUTHCODE_NU_DETAIL = 'detail' satisfies keyof RequestAuthcodeNu;
export const KEY_REQUEST_AUTHCODE_NU_NAME = 'name' satisfies keyof RequestAuthcodeNu;
export const KEY_REQUEST_AUTHCODE_NU_SUCCESS = 'success' satisfies keyof RequestAuthcodeNu;

export const KEYS_REQUEST_AUTHCODE_NU = [
  KEY_REQUEST_AUTHCODE_NU_AUTH_CODE,
  KEY_REQUEST_AUTHCODE_NU_DETAIL,
  KEY_REQUEST_AUTHCODE_NU_NAME,
  KEY_REQUEST_AUTHCODE_NU_SUCCESS,
] as const satisfies (keyof RequestAuthcodeNu)[];

export const KEY_REQUEST_AUTHCODE_SE_AUTH_CODE = 'auth_code' satisfies keyof RequestAuthcodeSe;
export const KEY_REQUEST_AUTHCODE_SE_DETAIL = 'detail' satisfies keyof RequestAuthcodeSe;
export const KEY_REQUEST_AUTHCODE_SE_NAME = 'name' satisfies keyof RequestAuthcodeSe;
export const KEY_REQUEST_AUTHCODE_SE_SUCCESS = 'success' satisfies keyof RequestAuthcodeSe;

export const KEYS_REQUEST_AUTHCODE_SE = [
  KEY_REQUEST_AUTHCODE_SE_AUTH_CODE,
  KEY_REQUEST_AUTHCODE_SE_DETAIL,
  KEY_REQUEST_AUTHCODE_SE_NAME,
  KEY_REQUEST_AUTHCODE_SE_SUCCESS,
] as const satisfies (keyof RequestAuthcodeSe)[];

export const KEY_REQUEST_AUTHCODE_WALES_AUTH_CODE = 'auth_code' satisfies keyof RequestAuthcodeWales;
export const KEY_REQUEST_AUTHCODE_WALES_DETAIL = 'detail' satisfies keyof RequestAuthcodeWales;
export const KEY_REQUEST_AUTHCODE_WALES_NAME = 'name' satisfies keyof RequestAuthcodeWales;
export const KEY_REQUEST_AUTHCODE_WALES_SUCCESS = 'success' satisfies keyof RequestAuthcodeWales;

export const KEYS_REQUEST_AUTHCODE_WALES = [
  KEY_REQUEST_AUTHCODE_WALES_AUTH_CODE,
  KEY_REQUEST_AUTHCODE_WALES_DETAIL,
  KEY_REQUEST_AUTHCODE_WALES_NAME,
  KEY_REQUEST_AUTHCODE_WALES_SUCCESS,
] as const satisfies (keyof RequestAuthcodeWales)[];

export const KEY_DOMAIN_AVAILABILITY_LIST_META = 'meta' satisfies keyof DomainAvailabilityList;
export const KEY_DOMAIN_AVAILABILITY_LIST_RESULTS = 'results' satisfies keyof DomainAvailabilityList;

export const KEYS_DOMAIN_AVAILABILITY_LIST = [
  KEY_DOMAIN_AVAILABILITY_LIST_META,
  KEY_DOMAIN_AVAILABILITY_LIST_RESULTS,
] as const satisfies (keyof DomainAvailabilityList)[];

export const KEY_DOMAIN_AVAILABILITY_CHECK_AVAILABLE = 'available' satisfies keyof DomainAvailabilityCheck;
export const KEY_DOMAIN_AVAILABILITY_CHECK_CLAIMS_KEY = 'claims_key' satisfies keyof DomainAvailabilityCheck;
export const KEY_DOMAIN_AVAILABILITY_CHECK_DOMAIN = 'domain' satisfies keyof DomainAvailabilityCheck;
export const KEY_DOMAIN_AVAILABILITY_CHECK_DOMAIN_ACE = 'domain_ace' satisfies keyof DomainAvailabilityCheck;
export const KEY_DOMAIN_AVAILABILITY_CHECK_DOMAIN_UNICODE = 'domain_unicode' satisfies keyof DomainAvailabilityCheck;
export const KEY_DOMAIN_AVAILABILITY_CHECK_ERROR = 'error' satisfies keyof DomainAvailabilityCheck;
export const KEY_DOMAIN_AVAILABILITY_CHECK_IS_PREMIUM = 'is_premium' satisfies keyof DomainAvailabilityCheck;
export const KEY_DOMAIN_AVAILABILITY_CHECK_PREMIUM_PRICING = 'premium_pricing' satisfies keyof DomainAvailabilityCheck;
export const KEY_DOMAIN_AVAILABILITY_CHECK_REASON = 'reason' satisfies keyof DomainAvailabilityCheck;

export const KEYS_DOMAIN_AVAILABILITY_CHECK = [
  KEY_DOMAIN_AVAILABILITY_CHECK_AVAILABLE,
  KEY_DOMAIN_AVAILABILITY_CHECK_CLAIMS_KEY,
  KEY_DOMAIN_AVAILABILITY_CHECK_DOMAIN,
  KEY_DOMAIN_AVAILABILITY_CHECK_DOMAIN_ACE,
  KEY_DOMAIN_AVAILABILITY_CHECK_DOMAIN_UNICODE,
  KEY_DOMAIN_AVAILABILITY_CHECK_ERROR,
  KEY_DOMAIN_AVAILABILITY_CHECK_IS_PREMIUM,
  KEY_DOMAIN_AVAILABILITY_CHECK_PREMIUM_PRICING,
  KEY_DOMAIN_AVAILABILITY_CHECK_REASON,
] as const satisfies (keyof DomainAvailabilityCheck)[];
