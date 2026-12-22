import type {
  AggregationsContext,
  AggregationsContextCreate,
  AiInferenceUsageSeries,
  AiInferenceUsageSummary,
  AllowedNumberOfNameserverBase,
  AuditFilters,
  AuditFinding,
  AuditFindingsContext,
  AuditFindingsContextPayload,
  AuditFix,
  AuditRule,
  AuditSourceStatus,
  AuditTotals,
  Auth,
  BillingTransaction,
  Brand,
  BrandingDesignContext,
  BrandingDocument,
  BulkObjectCustomFieldChanges,
  BulkObjectTagChanges,
  CallOperationResultContext,
  CentralNicCredentialCreate,
  ClaimsNotice,
  ClaimsNoticesRequest,
  ContactAttestReq,
  ContactAttestVerificationReq,
  ContactAttributeDefinition,
  ContactAttributeSet,
  ContactAttributeSetCreate,
  ContactAttributeSetUpdate,
  ContactConfigBase,
  ContactCreate,
  ContactCreateBulkCommand,
  ContactCreateBulkInstance,
  ContactCreateBulkPayload,
  ContactCreateBulkTemplate,
  ContactCreateCommand,
  ContactCreatePayloadData,
  ContactStatusTag,
  ContactVerification,
  ContactVerificationApi,
  ContactVerificationEmail,
  ContactsBase,
  ContactsContext,
  ContactsContextCreate,
  Conversation,
  ConversationCreateRequest,
  ConversationPatchRequest,
  CreateJobBatch,
  CreateReportReq,
  CustomField,
  CustomFieldCreate,
  CustomFieldInitialValue,
  CustomFieldRef,
  CustomFieldUpdate,
  CustomFieldValueSet,
  CustomRoleCreate,
  CustomRoleUpdate,
  DnsConfigurationBase,
  DnsRecord,
  DnsRrset,
  DnsZone,
  DnsZoneCreate,
  DnsZoneCreateBulkCommand,
  DnsZoneCreateBulkPayload,
  DnsZoneCreateBulkTemplate,
  DnsZoneCreateCommand,
  DnsZoneCreatePayloadData,
  DnsZoneDTO,
  DnsZonePatchRecordsBulkCommand,
  DnsZonePatchRecordsBulkInstance,
  DnsZonePatchRecordsBulkPayload,
  DnsZonePatchRrsetsBulkCommand,
  DnsZonePatchRrsetsBulkInstance,
  DnsZonePatchRrsetsBulkPayload,
  DnsZoneRestampVanityNsBulkCommand,
  DnsZoneRestampVanityNsBulkPayload,
  DnsZoneUpdateBulkCommand,
  DnsZoneUpdateBulkPayload,
  DnsZoneUpdateCommand,
  Domain,
  DomainAvailabilityCheck,
  DomainAvailabilityRequest,
  DomainBestellsystemCredentialCreate,
  DomainCreate,
  DomainCreateBulkCommand,
  DomainCreateBulkInstance,
  DomainCreateBulkPayload,
  DomainCreateBulkTemplate,
  DomainCreateCommand,
  DomainCreatePayloadData,
  DomainForwardCreateBulkCommand,
  DomainForwardCreateBulkPayload,
  DomainForwardCreateBulkTemplate,
  DomainForwardCreateRequest,
  DomainForwardDeleteBulkCommand,
  DomainForwardDeleteBulkPayload,
  DomainForwardDisableBulkCommand,
  DomainForwardDisableBulkPayload,
  DomainForwardEnableBulkCommand,
  DomainForwardEnableBulkPayload,
  DomainForwardUpdateBulkCommand,
  DomainForwardUpdateBulkPayload,
  DomainForwardsContext,
  DomainForwardsContextCreate,
  DomainLifecycleBase,
  DomainModificationDetails,
  DomainPeriod,
  DomainPreRegistrationItemCreate,
  DomainPreRegistrationItemUpdate,
  DomainPreRegistrationRegistration,
  DomainRecommendationsContext,
  DomainRecommendationsContextCreate,
  DomainRegistrantChangeBulkCommand,
  DomainRegistrantChangeBulkPayload,
  DomainRegistrantChangeBulkTemplate,
  DomainRegistrantChangeRequest,
  DomainRenewalDetails,
  DomainRenewalPrice,
  DomainSearchSuggestionPriceData,
  DomainTransferBulkCommand,
  DomainTransferBulkInstance,
  DomainTransferBulkPayload,
  DomainTransferBulkTemplate,
  DomainTransferCommand,
  DomainTransferIn,
  DomainTransferPayloadData,
  DomainUpdate,
  DomainUpdateBulkCommand,
  DomainUpdateBulkInstance,
  DomainUpdateBulkPayload,
  DomainUpdateCommand,
  DomainUpdatePayloadData,
  DomainVerificationDetails,
  DomainsContext,
  DomainsContextCreate,
  EmailForwardAlias,
  EmailForwardAliasCreate,
  EmailForwardAliasUpdate,
  EmailForwardCreate,
  EmailForwardCreateBulkCommand,
  EmailForwardCreateBulkPayload,
  EmailForwardCreateBulkTemplate,
  EmailForwardDeleteBulkCommand,
  EmailForwardDeleteBulkPayload,
  EmailForwardDisableBulkCommand,
  EmailForwardDisableBulkPayload,
  EmailForwardEnableBulkCommand,
  EmailForwardEnableBulkPayload,
  EmailForwardUpdateBulkCommand,
  EmailForwardUpdateBulkPayload,
  EmailForwardsContext,
  EmailForwardsContextCreate,
  EmailVerificationPolicy,
  EnomCredentialCreate,
  EventData,
  EventResponse,
  Footer,
  HostCreate,
  HostSchema,
  HostUpdate,
  HttpRedirectList,
  IdentityVerificationPolicy,
  InternetXCredentialCreate,
  InternetXCredentials,
  Invoice,
  JobBatchRequest,
  JobBatchRetry,
  JobBatchStatus,
  JobCountsByStatus,
  LaunchPhasesBase,
  LegalRequirementBase,
  MailTemplate,
  MailTemplateBlock,
  MailTemplateVariable,
  MarketplaceDomainPurchaseItemCreate,
  MemoryFact,
  MemoryFactCreateRequest,
  MemoryFactPatchRequest,
  MonikerCredentialCreate,
  NicDirectCredentialCreate,
  NicManagerCredentialCreate,
  NorIdDeclaration,
  NorIdDeclarationConfirmRequest,
  NorIdResellerDeclarationRequest,
  ObjectCustomField,
  ObjectTagChanges,
  OpenSrsCredentialCreate,
  OpenproviderCredentialCreate,
  OpusDnsCredentialCreate,
  OrderCreate,
  Organization,
  OrganizationAccess,
  OrganizationAttribute,
  OrganizationAttributeCreate,
  OrganizationAttributeResponse,
  OrganizationAttributeUpdate,
  OrganizationCreate,
  OrganizationToken,
  OrganizationUpdate,
  OrganizationWithBillingData,
  Palette,
  ParkingAgreementAcceptance,
  ParkingCreateBulkCommand,
  ParkingCreateBulkPayload,
  ParkingCreateBulkTemplate,
  ParkingCreatePayloadData,
  ParkingDeleteBulkCommand,
  ParkingDeleteBulkPayload,
  ParkingDisableBulkCommand,
  ParkingDisableBulkPayload,
  ParkingEnableBulkCommand,
  ParkingEnableBulkPayload,
  ParkingMetrics,
  ParkingStatistics,
  Period,
  PremiumPriceEntryRes,
  PremiumPricingAction,
  PricingPeriod,
  PublicRoleAssignment,
  PublicRoleDefinition,
  RdapBase,
  RealtimeRegisterCredentialCreate,
  RegistrantChangeDetails,
  RegistrantChangeField,
  RegistrantChangePolicyBase,
  RegistrarDomain,
  RegistrarNameserver,
  RegistrarRRSet,
  RegistrarZone,
  ReservedDomainsBase,
  RgpOperations,
  SignupOrganizationCreate,
  SldLength,
  StatusTag,
  SubOrganizationAccess,
  Support,
  SupportTicketContext,
  SupportTicketContextPayload,
  SyncStatus,
  Tag,
  TagCreate,
  TagEnriched,
  TagUpdate,
  Theme,
  TldBase,
  TldSpecification,
  TmAddr,
  TmClaim,
  TmCourt,
  TmJurDesc,
  TmNotExactMatch,
  TransferPoliciesBase,
  User,
  UserAgreementAcceptance,
  UserAttribute,
  UserAttributeBase,
  UserCreate,
  UserProfile,
  UserPublic,
  UserPublicWithAttributes,
  UserPublicWithRole,
  UserToken,
  UserUpdate,
  VanityNameserverDTO,
  VanityNameserverSetCreate,
  WaitlistApplyRequest,
  WhitelabelBaseCreate,
  WhitelabelBranding,
  WhitelabelBrandingPatch,
  WhitelabelBrandingRecheck,
  WhitelabelPlusCreate,
  WhitelabelUpgradeToPlus,
  ZonesContext,
  ZonesContextCreate,
} from './schemas';
import { type Endpoint, AI_CONCIERGE_CONVERSATIONS_BY_CONVERSATION_ID_CONTEXTS_ENDPOINT, AI_CONCIERGE_CONVERSATIONS_BY_CONVERSATION_ID_MESSAGES_ENDPOINT, AI_CONCIERGE_CONVERSATIONS_ENDPOINT, AI_CONCIERGE_MEMORY_FACTS_ENDPOINT, ARCHIVE_EMAIL_FORWARD_LOGS_ALIASES_BY_EMAIL_FORWARD_ALIAS_ID_ENDPOINT, ARCHIVE_EMAIL_FORWARD_LOGS_BY_EMAIL_FORWARD_ID_ENDPOINT, ARCHIVE_OBJECT_LOGS_BY_OBJECT_ID_ENDPOINT, ARCHIVE_OBJECT_LOGS_ENDPOINT, ARCHIVE_REQUEST_HISTORY_ENDPOINT, AVAILABILITY_ENDPOINT, AVAILABILITY_STREAM_ENDPOINT, CONNECT_REGISTRARS_BY_REGISTRAR_CREDENTIAL_ID_SYNC_FAILURES_ENDPOINT, CONNECT_REGISTRARS_ENDPOINT, CONTACTS_ATTRIBUTE_SETS_ENDPOINT, CONTACTS_BY_CONTACT_ID_VERIFICATION_CASES_ENDPOINT, CONTACTS_ENDPOINT, DNS_BY_ZONE_NAME_STATISTICS_ENDPOINT, DNS_BY_ZONE_NAME_STATISTICS_NXDOMAINS_ENDPOINT, DNS_DOMAIN_FORWARDS_ENDPOINT, DNS_EMAIL_FORWARDS_ENDPOINT, DNS_ENDPOINT, DNS_STATISTICS_ENDPOINT, DNS_STATISTICS_INACTIVE_ZONES_ENDPOINT, DNS_STATISTICS_MOVERS_ENDPOINT, DNS_STATISTICS_TOP_ZONES_ENDPOINT, DOMAINS_BY_DOMAIN_REFERENCE_REGISTRANT_CHANGES_ENDPOINT, DOMAINS_BY_DOMAIN_REFERENCE_VERIFICATIONS_ENDPOINT, DOMAINS_CHECK_ENDPOINT, DOMAINS_ENDPOINT, DOMAINS_STATISTICS_ENDPOINT, DOMAINS_SUMMARY_ENDPOINT, DOMAIN_FORWARDS_ENDPOINT, DOMAIN_FORWARDS_STATISTICS_ENDPOINT, DOMAIN_FORWARDS_STATISTICS_MOVERS_ENDPOINT, DOMAIN_SEARCH_SUGGEST_ENDPOINT, EMAIL_FORWARDS_ENDPOINT, EVENTS_ENDPOINT, JOBS_BY_BATCH_ID_JOBS_ENDPOINT, JOBS_ENDPOINT, ORDERS_ENDPOINT, ORDERS_PRE_REGISTRATIONS_PRIORITY_ACCESS_ELIGIBILITY_ENDPOINT, ORDERS_PRE_REGISTRATIONS_PRIORITY_ACCESS_ENDPOINT, ORGANIZATIONS_BY_ORGANIZATION_ID_BILLING_INVOICES_ENDPOINT, ORGANIZATIONS_BY_ORGANIZATION_ID_BILLING_RECEIPTS_ENDPOINT, ORGANIZATIONS_BY_ORGANIZATION_ID_TRANSACTIONS_ENDPOINT, ORGANIZATIONS_BY_ORGANIZATION_ID_USAGE_BY_PRODUCT_ENDPOINT, ORGANIZATIONS_ENDPOINT, ORGANIZATIONS_USERS_ENDPOINT, PARKING_ENDPOINT, REPORTS_ENDPOINT, TAGS_ENDPOINT, VANITY_NAMESERVER_SETS_BY_SET_ID_ZONES_ENDPOINT, VANITY_NAMESERVER_SETS_ENDPOINT } from './endpoints';
import type { HttpMethod } from './permissions';

export interface FieldConstraints {
  readonly minLength?: number;
  readonly maxLength?: number;
  readonly minimum?: number;
  readonly maximum?: number;
  readonly exclusiveMinimum?: number;
  readonly exclusiveMaximum?: number;
  readonly minItems?: number;
  readonly maxItems?: number;
  readonly pattern?: RegExp;
}

export interface ParameterConstraints extends FieldConstraints {
  readonly default?: unknown;
}

export const PARAMETER_CONSTRAINTS = {
  [AI_CONCIERGE_CONVERSATIONS_ENDPOINT]: {
    get: {
      page: { default: 1, minimum: 1 },
      page_size: { default: 20, minimum: 1, maximum: 200 },
    },
  },
  [AI_CONCIERGE_CONVERSATIONS_BY_CONVERSATION_ID_CONTEXTS_ENDPOINT]: {
    get: {
      page: { default: 1, minimum: 1 },
      page_size: { default: 20, minimum: 1, maximum: 200 },
    },
  },
  [AI_CONCIERGE_CONVERSATIONS_BY_CONVERSATION_ID_MESSAGES_ENDPOINT]: {
    get: {
      page: { default: 1, minimum: 1 },
      page_size: { default: 20, minimum: 1, maximum: 200 },
      recent: { minimum: 1, maximum: 200 },
    },
  },
  [AI_CONCIERGE_MEMORY_FACTS_ENDPOINT]: {
    get: {
      limit: { default: 50, minimum: 1, maximum: 200 },
    },
  },
  [ARCHIVE_EMAIL_FORWARD_LOGS_ALIASES_BY_EMAIL_FORWARD_ALIAS_ID_ENDPOINT]: {
    get: {
      sort_by: { default: "created_on" },
      sort_order: { default: "desc" },
      page_size: { default: 50, minimum: 1, maximum: 1000 },
      page: { default: 1, minimum: 1 },
    },
  },
  [ARCHIVE_EMAIL_FORWARD_LOGS_BY_EMAIL_FORWARD_ID_ENDPOINT]: {
    get: {
      sort_by: { default: "created_on" },
      sort_order: { default: "desc" },
      page_size: { default: 50, minimum: 1, maximum: 1000 },
      page: { default: 1, minimum: 1 },
    },
  },
  [ARCHIVE_OBJECT_LOGS_ENDPOINT]: {
    get: {
      sort_by: { default: "created_on" },
      sort_order: { default: "desc" },
      page_size: { default: 50, minimum: 1, maximum: 1000 },
      page: { default: 1, minimum: 1 },
    },
  },
  [ARCHIVE_OBJECT_LOGS_BY_OBJECT_ID_ENDPOINT]: {
    get: {
      sort_by: { default: "created_on" },
      sort_order: { default: "desc" },
      page_size: { default: 50, minimum: 1, maximum: 1000 },
      page: { default: 1, minimum: 1 },
    },
  },
  [ARCHIVE_REQUEST_HISTORY_ENDPOINT]: {
    get: {
      sort_by: { default: "created_on" },
      sort_order: { default: "desc" },
      page_size: { default: 50, minimum: 1, maximum: 1000 },
      page: { default: 1, minimum: 1 },
    },
  },
  [AVAILABILITY_ENDPOINT]: {
    get: {
      domains: { maxItems: 50 },
    },
  },
  [AVAILABILITY_STREAM_ENDPOINT]: {
    get: {
      domains: { maxItems: 1000 },
    },
  },
  [CONNECT_REGISTRARS_ENDPOINT]: {
    get: {
      page: { default: 1, minimum: 1 },
      page_size: { default: 10, minimum: 1, maximum: 1000 },
    },
  },
  [CONNECT_REGISTRARS_BY_REGISTRAR_CREDENTIAL_ID_SYNC_FAILURES_ENDPOINT]: {
    get: {
      page: { default: 1, minimum: 1 },
      page_size: { default: 10, minimum: 1, maximum: 1000 },
    },
  },
  [CONTACTS_ENDPOINT]: {
    get: {
      page: { default: 1, minimum: 1 },
      page_size: { default: 10, minimum: 1, maximum: 1000 },
      sort_by: { default: "created_on" },
      sort_order: { default: "desc" },
      status_tag_mode: { default: "match_any" },
      tag_mode: { default: "match_any" },
    },
  },
  [CONTACTS_ATTRIBUTE_SETS_ENDPOINT]: {
    get: {
      page: { default: 1, minimum: 1 },
      page_size: { default: 10, minimum: 1, maximum: 1000 },
      sort_by: { default: "created_on" },
      sort_order: { default: "desc" },
    },
  },
  [CONTACTS_BY_CONTACT_ID_VERIFICATION_CASES_ENDPOINT]: {
    get: {
      page: { default: 1, minimum: 1 },
      page_size: { default: 10, minimum: 1, maximum: 1000 },
    },
  },
  [DNS_ENDPOINT]: {
    get: {
      page: { default: 1, minimum: 1 },
      page_size: { default: 10, minimum: 1, maximum: 1000 },
      sort_by: { default: "created_on" },
      sort_order: { default: "desc" },
      tag_mode: { default: "match_any" },
    },
  },
  [DNS_DOMAIN_FORWARDS_ENDPOINT]: {
    get: {
      page: { default: 1, minimum: 1 },
      page_size: { default: 10, minimum: 1, maximum: 1000 },
      sort_by: { default: "created_on" },
      sort_order: { default: "desc" },
    },
  },
  [DNS_EMAIL_FORWARDS_ENDPOINT]: {
    get: {
      page: { default: 1, minimum: 1 },
      page_size: { default: 10, minimum: 1, maximum: 1000 },
      sort_by: { default: "created_on" },
      sort_order: { default: "desc" },
    },
  },
  [DNS_STATISTICS_ENDPOINT]: {
    get: {
      granularity: { default: "day" },
      include_sub_organizations: { default: false },
    },
  },
  [DNS_STATISTICS_INACTIVE_ZONES_ENDPOINT]: {
    get: {
      period: { default: "30d" },
      page: { default: 1, minimum: 1, maximum: 1000 },
      page_size: { default: 100, minimum: 1, maximum: 1000 },
      include_sub_organizations: { default: false },
    },
  },
  [DNS_STATISTICS_MOVERS_ENDPOINT]: {
    get: {
      period: { default: "30d" },
      direction: { default: "drop" },
      limit: { default: 20, minimum: 1, maximum: 100 },
      min_query_count: { default: 100, minimum: 0, maximum: 9223372036854776000 },
      include_sub_organizations: { default: false },
    },
  },
  [DNS_STATISTICS_TOP_ZONES_ENDPOINT]: {
    get: {
      period: { default: "30d" },
      rank_by: { default: "queries" },
      limit: { default: 20, minimum: 1, maximum: 100 },
      min_query_count: { default: 0, minimum: 0, maximum: 9223372036854776000 },
      include_sub_organizations: { default: false },
    },
  },
  [DNS_BY_ZONE_NAME_STATISTICS_ENDPOINT]: {
    get: {
      granularity: { default: "day" },
    },
  },
  [DNS_BY_ZONE_NAME_STATISTICS_NXDOMAINS_ENDPOINT]: {
    get: {
      qtype: { pattern: /^[A-Za-z0-9]{1,16}$/u },
      page: { default: 1, minimum: 1, maximum: 1000 },
      page_size: { default: 100, minimum: 1, maximum: 1000 },
    },
  },
  [DOMAIN_FORWARDS_ENDPOINT]: {
    get: {
      page: { default: 1, minimum: 1 },
      page_size: { default: 10, minimum: 1, maximum: 1000 },
      sort_by: { default: "created_on" },
      sort_order: { default: "desc" },
    },
  },
  [DOMAIN_FORWARDS_STATISTICS_ENDPOINT]: {
    get: {
      granularity: { default: "day" },
      exclude_bots: { default: false },
      include_sub_organizations: { default: false },
      breakdown: { default: "none" },
      breakdown_limit: { default: 10, minimum: 1, maximum: 100 },
    },
  },
  [DOMAIN_FORWARDS_STATISTICS_MOVERS_ENDPOINT]: {
    get: {
      period: { default: "30d" },
      direction: { default: "drop" },
      limit: { default: 20, minimum: 1, maximum: 100 },
      min_visits: { default: 100, minimum: 0, maximum: 9223372036854776000 },
      exclude_bots: { default: false },
      include_sub_organizations: { default: false },
    },
  },
  [DOMAIN_SEARCH_SUGGEST_ENDPOINT]: {
    get: {
      limit: { minimum: 1, maximum: 100 },
    },
  },
  [DOMAINS_ENDPOINT]: {
    get: {
      page: { default: 1, minimum: 1 },
      page_size: { default: 10, minimum: 1, maximum: 1000 },
      sort_by: { default: "created_on" },
      sort_order: { default: "desc" },
      status_tag_mode: { default: "match_any" },
      tag_mode: { default: "match_any" },
      account_type_mode: { default: "match_any" },
    },
  },
  [DOMAINS_CHECK_ENDPOINT]: {
    get: {
      domains: { maxItems: 500 },
    },
  },
  [DOMAINS_STATISTICS_ENDPOINT]: {
    get: {
      granularity: { default: "day" },
      breakdown: { default: "none" },
      breakdown_limit: { default: 10, minimum: 1, maximum: 50 },
      include_sub_organizations: { default: false },
    },
  },
  [DOMAINS_SUMMARY_ENDPOINT]: {
    get: {
      account_type_mode: { default: "match_any" },
    },
  },
  [DOMAINS_BY_DOMAIN_REFERENCE_REGISTRANT_CHANGES_ENDPOINT]: {
    get: {
      page: { default: 1, minimum: 1 },
      page_size: { default: 10, minimum: 1, maximum: 1000 },
    },
  },
  [DOMAINS_BY_DOMAIN_REFERENCE_VERIFICATIONS_ENDPOINT]: {
    get: {
      page: { default: 1, minimum: 1 },
      page_size: { default: 10, minimum: 1, maximum: 1000 },
    },
  },
  [EMAIL_FORWARDS_ENDPOINT]: {
    get: {
      page: { default: 1, minimum: 1 },
      page_size: { default: 10, minimum: 1, maximum: 1000 },
      sort_by: { default: "created_on" },
      sort_order: { default: "desc" },
    },
  },
  [EVENTS_ENDPOINT]: {
    get: {
      page: { default: 1, minimum: 1 },
      page_size: { default: 10, minimum: 1, maximum: 1000 },
      sort_by: { default: "created_on" },
      sort_order: { default: "desc" },
      acknowledged: { default: false },
    },
  },
  [JOBS_ENDPOINT]: {
    get: {
      sort_by: { default: "created_on" },
      sort_order: { default: "desc" },
      page: { default: 1, minimum: 1 },
      page_size: { default: 50, minimum: 1, maximum: 100 },
    },
  },
  [JOBS_BY_BATCH_ID_JOBS_ENDPOINT]: {
    get: {
      page: { default: 1, minimum: 1 },
      page_size: { default: 100, minimum: 1, maximum: 1000 },
    },
  },
  [ORDERS_ENDPOINT]: {
    get: {
      page: { default: 1, minimum: 1 },
      page_size: { default: 10, minimum: 1, maximum: 1000 },
      sort_by: { default: "created_on" },
      sort_order: { default: "desc" },
    },
  },
  [ORDERS_PRE_REGISTRATIONS_PRIORITY_ACCESS_ENDPOINT]: {
    get: {
      page: { default: 1, minimum: 1 },
      page_size: { default: 10, minimum: 1, maximum: 1000 },
    },
  },
  [ORDERS_PRE_REGISTRATIONS_PRIORITY_ACCESS_ELIGIBILITY_ENDPOINT]: {
    get: {
      domain: { minItems: 1, maxItems: 100 },
    },
  },
  [ORGANIZATIONS_ENDPOINT]: {
    get: {
      page: { default: 1, minimum: 1 },
      page_size: { default: 10, minimum: 1, maximum: 1000 },
      sort_by: { default: "created_on" },
      sort_order: { default: "desc" },
      search: { maxLength: 200 },
      country_code: { pattern: /^\w{2}$/u },
    },
  },
  [ORGANIZATIONS_USERS_ENDPOINT]: {
    get: {
      page: { default: 1, minimum: 1 },
      page_size: { default: 10, minimum: 1, maximum: 1000 },
      sort_by: { default: "created_on" },
      sort_order: { default: "desc" },
      search: { maxLength: 200 },
    },
  },
  [ORGANIZATIONS_BY_ORGANIZATION_ID_BILLING_INVOICES_ENDPOINT]: {
    get: {
      page: { default: 1, minimum: 1 },
      page_size: { default: 10, minimum: 1, maximum: 1000 },
    },
  },
  [ORGANIZATIONS_BY_ORGANIZATION_ID_BILLING_RECEIPTS_ENDPOINT]: {
    get: {
      page: { default: 1, minimum: 1 },
      page_size: { default: 10, minimum: 1, maximum: 1000 },
    },
  },
  [ORGANIZATIONS_BY_ORGANIZATION_ID_TRANSACTIONS_ENDPOINT]: {
    get: {
      page: { default: 1, minimum: 1 },
      page_size: { default: 10, minimum: 1, maximum: 1000 },
      sort_by: { default: "created_on" },
      sort_order: { default: "desc" },
      product_reference: { minLength: 1, maxLength: 255 },
    },
  },
  [ORGANIZATIONS_BY_ORGANIZATION_ID_USAGE_BY_PRODUCT_ENDPOINT]: {
    get: {
      granularity: { default: "day" },
    },
  },
  [PARKING_ENDPOINT]: {
    get: {
      page: { default: 1, minimum: 1 },
      page_size: { default: 10, minimum: 1, maximum: 1000 },
      sort_by: { default: "created_on" },
      sort_order: { default: "desc" },
    },
  },
  [REPORTS_ENDPOINT]: {
    get: {
      page: { default: 1, minimum: 1 },
      page_size: { default: 50, minimum: 1, maximum: 100 },
    },
  },
  [TAGS_ENDPOINT]: {
    get: {
      page: { default: 1, minimum: 1 },
      page_size: { default: 10, minimum: 1, maximum: 1000 },
      sort_by: { default: "label" },
      sort_order: { default: "asc" },
    },
  },
  [VANITY_NAMESERVER_SETS_ENDPOINT]: {
    get: {
      page: { default: 1, minimum: 1 },
      page_size: { default: 10, minimum: 1, maximum: 1000 },
    },
  },
  [VANITY_NAMESERVER_SETS_BY_SET_ID_ZONES_ENDPOINT]: {
    get: {
      page: { default: 1, minimum: 1 },
      page_size: { default: 10, minimum: 1, maximum: 1000 },
    },
  },
} as const satisfies {
  readonly [E in Endpoint]?: { readonly [M in HttpMethod]?: Readonly<Record<string, ParameterConstraints>> };
};

export const AGGREGATIONS_CONTEXT_DEFAULTS = {
  kind: "aggregations",
} satisfies Partial<AggregationsContext>;

export const AGGREGATIONS_CONTEXT_CREATE_DEFAULTS = {
  kind: "aggregations",
} satisfies Partial<AggregationsContextCreate>;

export const AI_INFERENCE_USAGE_SERIES_DEFAULTS = {
  product: "ai_inference",
} satisfies Partial<AiInferenceUsageSeries>;

export const AI_INFERENCE_USAGE_SUMMARY_DEFAULTS = {
  product: "ai_inference",
} satisfies Partial<AiInferenceUsageSummary>;

export const ALLOWED_NUMBER_OF_NAMESERVER_BASE_CONSTRAINTS = {
  min: { minimum: 0 },
} as const satisfies { readonly [K in keyof AllowedNumberOfNameserverBase]?: FieldConstraints };

export const AUDIT_FILTERS_DEFAULTS = {
  names: 0,
} satisfies Partial<AuditFilters>;

export const AUDIT_FINDING_DEFAULTS = {
  entity: "",
  managed: false,
  name: "",
  severity: "",
} satisfies Partial<AuditFinding>;

export const AUDIT_FINDINGS_CONTEXT_DEFAULTS = {
  kind: "audit_findings",
} satisfies Partial<AuditFindingsContext>;

export const AUDIT_FINDINGS_CONTEXT_PAYLOAD_DEFAULTS = {
  complete: false,
  schema: "",
  scope: "",
  truncated: false,
} satisfies Partial<AuditFindingsContextPayload>;

export const AUDIT_FIX_DEFAULTS = {
  hint: "",
} satisfies Partial<AuditFix>;

export const AUDIT_RULE_DEFAULTS = {
  count: 0,
  explanation: "",
  severity: "",
  title: "",
} satisfies Partial<AuditRule>;

export const AUDIT_SOURCE_STATUS_DEFAULTS = {
  status: "",
} satisfies Partial<AuditSourceStatus>;

export const AUDIT_TOTALS_DEFAULTS = {
  critical: 0,
  domains_checked: 0,
  findings: 0,
  info: 0,
  scans_checked: 0,
  warning: 0,
  zones_checked: 0,
} satisfies Partial<AuditTotals>;

export const AUTH_CONSTRAINTS = {
  client_id: { pattern: /^[a-zA-Z0-9._-]{1,255}$/u },
} as const satisfies { readonly [K in keyof Auth]?: FieldConstraints };

export const BILLING_TRANSACTION_CONSTRAINTS = {
  amount: { pattern: /^(?!^[-+.]*$)[+-]?0*(?:\d{0,8}|(?=[\d.]{1,11}0*$)\d{0,8}\.\d{0,2}0*$)/u },
  price: { pattern: /^(?!^[-+.]*$)[+-]?0*(?:\d{0,8}|(?=[\d.]{1,11}0*$)\d{0,8}\.\d{0,2}0*$)/u },
  product_reference: { minLength: 1, maxLength: 255 },
  tax_amount: { pattern: /^(?!^[-+.]*$)[+-]?0*(?:\d{0,8}|(?=[\d.]{1,11}0*$)\d{0,8}\.\d{0,2}0*$)/u },
  tax_rate: { pattern: /^(?!^[-+.]*$)[+-]?0*(?:\d{0,8}|(?=[\d.]{1,11}0*$)\d{0,8}\.\d{0,2}0*$)/u },
  unit: { minLength: 1, maxLength: 255 },
  volume: { pattern: /^(?!^[-+.]*$)[+-]?0*(?:\d{0,8}|(?=[\d.]{1,11}0*$)\d{0,8}\.\d{0,2}0*$)/u },
} as const satisfies { readonly [K in keyof BillingTransaction]?: FieldConstraints };

export const BILLING_TRANSACTION_DEFAULTS = {
  status: "pending",
} satisfies Partial<BillingTransaction>;

export const BRAND_CONSTRAINTS = {
  name: { minLength: 1, maxLength: 255 },
} as const satisfies { readonly [K in keyof Brand]?: FieldConstraints };

export const BRANDING_DESIGN_CONTEXT_DEFAULTS = {
  kind: "branding_design",
} satisfies Partial<BrandingDesignContext>;

export const BRANDING_DOCUMENT_DEFAULTS = {
  version: 1,
} satisfies Partial<BrandingDocument>;

export const BULK_OBJECT_CUSTOM_FIELD_CHANGES_CONSTRAINTS = {
  objects: { minItems: 1, maxItems: 250 },
} as const satisfies { readonly [K in keyof BulkObjectCustomFieldChanges]?: FieldConstraints };

export const BULK_OBJECT_TAG_CHANGES_CONSTRAINTS = {
  add: { maxItems: 1000 },
  objects: { minItems: 1, maxItems: 1000 },
  remove: { maxItems: 1000 },
  replace: { maxItems: 1000 },
} as const satisfies { readonly [K in keyof BulkObjectTagChanges]?: FieldConstraints };

export const CALL_OPERATION_RESULT_CONTEXT_DEFAULTS = {
  kind: "call_operation_result",
} satisfies Partial<CallOperationResultContext>;

export const CENTRAL_NIC_CREDENTIAL_CREATE_CONSTRAINTS = {
  name: { minLength: 1, maxLength: 255 },
} as const satisfies { readonly [K in keyof CentralNicCredentialCreate]?: FieldConstraints };

export const CLAIMS_NOTICE_DEFAULTS = {
  notice_footer: "",
  notice_footer_url: "",
  notice_intro: "",
  notice_not_exact_match_intro: "",
  notice_title: "",
  rendered_html: "",
} satisfies Partial<ClaimsNotice>;

export const CLAIMS_NOTICES_REQUEST_CONSTRAINTS = {
  claims_keys: { minItems: 1, maxItems: 1 },
} as const satisfies { readonly [K in keyof ClaimsNoticesRequest]?: FieldConstraints };

export const CONTACT_ATTEST_REQ_CONSTRAINTS = {
  attestations: { minItems: 0, maxItems: 50 },
} as const satisfies { readonly [K in keyof ContactAttestReq]?: FieldConstraints };

export const CONTACT_ATTEST_VERIFICATION_REQ_CONSTRAINTS = {
  attestation_reference: { minLength: 0, maxLength: 255 },
} as const satisfies { readonly [K in keyof ContactAttestVerificationReq]?: FieldConstraints };

export const CONTACT_ATTRIBUTE_DEFINITION_DEFAULTS = {
  required: false,
} satisfies Partial<ContactAttributeDefinition>;

export const CONTACT_ATTRIBUTE_SET_CREATE_CONSTRAINTS = {
  label: { minLength: 1, maxLength: 255 },
} as const satisfies { readonly [K in keyof ContactAttributeSetCreate]?: FieldConstraints };

export const CONTACT_ATTRIBUTE_SET_CONSTRAINTS = {
  label: { minLength: 1, maxLength: 255 },
} as const satisfies { readonly [K in keyof ContactAttributeSet]?: FieldConstraints };

export const CONTACT_ATTRIBUTE_SET_DEFAULTS = {
  linked_contacts: 0,
} satisfies Partial<ContactAttributeSet>;

export const CONTACT_ATTRIBUTE_SET_UPDATE_CONSTRAINTS = {
  label: { minLength: 1, maxLength: 255 },
} as const satisfies { readonly [K in keyof ContactAttributeSetUpdate]?: FieldConstraints };

export const CONTACT_CONFIG_BASE_CONSTRAINTS = {
  max: { minimum: 0 },
  min: { minimum: 0 },
} as const satisfies { readonly [K in keyof ContactConfigBase]?: FieldConstraints };

export const CONTACT_CREATE_CONSTRAINTS = {
  city: { minLength: 1, maxLength: 255 },
  country: { pattern: /^\w{2}$/u },
  first_name: { minLength: 1, maxLength: 255 },
  last_name: { minLength: 1, maxLength: 255 },
  org: { minLength: 1, maxLength: 255 },
  postal_code: { minLength: 1, maxLength: 255 },
  state: { minLength: 1, maxLength: 255 },
  street: { minLength: 1, maxLength: 255 },
  title: { minLength: 1, maxLength: 255 },
} as const satisfies { readonly [K in keyof ContactCreate]?: FieldConstraints };

export const CONTACT_CREATE_BULK_COMMAND_DEFAULTS = {
  command: "contact_create_bulk",
  version: "v1",
} satisfies Partial<ContactCreateBulkCommand>;

export const CONTACT_CREATE_BULK_INSTANCE_CONSTRAINTS = {
  city: { minLength: 1, maxLength: 255 },
  country: { pattern: /^\w{2}$/u },
  first_name: { minLength: 1, maxLength: 255 },
  last_name: { minLength: 1, maxLength: 255 },
  org: { minLength: 1, maxLength: 255 },
  postal_code: { minLength: 1, maxLength: 255 },
  state: { minLength: 1, maxLength: 255 },
  street: { minLength: 1, maxLength: 255 },
  title: { minLength: 1, maxLength: 255 },
} as const satisfies { readonly [K in keyof ContactCreateBulkInstance]?: FieldConstraints };

export const CONTACT_CREATE_BULK_PAYLOAD_CONSTRAINTS = {
  instances: { minItems: 1, maxItems: 1000 },
} as const satisfies { readonly [K in keyof ContactCreateBulkPayload]?: FieldConstraints };

export const CONTACT_CREATE_BULK_TEMPLATE_CONSTRAINTS = {
  country: { pattern: /^\w{2}$/u },
  org: { minLength: 1, maxLength: 255 },
  state: { minLength: 1, maxLength: 255 },
  title: { minLength: 1, maxLength: 255 },
} as const satisfies { readonly [K in keyof ContactCreateBulkTemplate]?: FieldConstraints };

export const CONTACT_CREATE_COMMAND_DEFAULTS = {
  command: "contact_create",
  version: "v1",
} satisfies Partial<ContactCreateCommand>;

export const CONTACT_CREATE_PAYLOAD_DATA_CONSTRAINTS = {
  city: { minLength: 1, maxLength: 255 },
  country: { pattern: /^\w{2}$/u },
  first_name: { minLength: 1, maxLength: 255 },
  last_name: { minLength: 1, maxLength: 255 },
  org: { minLength: 1, maxLength: 255 },
  postal_code: { minLength: 1, maxLength: 255 },
  state: { minLength: 1, maxLength: 255 },
  street: { minLength: 1, maxLength: 255 },
  title: { minLength: 1, maxLength: 255 },
} as const satisfies { readonly [K in keyof ContactCreatePayloadData]?: FieldConstraints };

export const CONTACT_STATUS_TAG_CONSTRAINTS = {
  label: { minLength: 1, maxLength: 255 },
} as const satisfies { readonly [K in keyof ContactStatusTag]?: FieldConstraints };

export const CONTACT_VERIFICATION_API_CONSTRAINTS = {
  token: { minLength: 35, maxLength: 256 },
} as const satisfies { readonly [K in keyof ContactVerificationApi]?: FieldConstraints };

export const CONTACT_VERIFICATION_API_DEFAULTS = {
  status: "pending",
} satisfies Partial<ContactVerificationApi>;

export const CONTACT_VERIFICATION_EMAIL_DEFAULTS = {
  status: "pending",
} satisfies Partial<ContactVerificationEmail>;

export const CONTACT_VERIFICATION_DEFAULTS = {
  status: "pending",
} satisfies Partial<ContactVerification>;

export const CONTACTS_BASE_DEFAULTS = {
  authinfo_supported: true,
} satisfies Partial<ContactsBase>;

export const CONTACTS_CONTEXT_DEFAULTS = {
  kind: "contacts",
} satisfies Partial<ContactsContext>;

export const CONTACTS_CONTEXT_CREATE_DEFAULTS = {
  kind: "contacts",
} satisfies Partial<ContactsContextCreate>;

export const CONVERSATION_DEFAULTS = {
  message_count: 0,
} satisfies Partial<Conversation>;

export const CONVERSATION_CREATE_REQUEST_CONSTRAINTS = {
  title: { maxLength: 200 },
} as const satisfies { readonly [K in keyof ConversationCreateRequest]?: FieldConstraints };

export const CONVERSATION_PATCH_REQUEST_CONSTRAINTS = {
  title: { maxLength: 200 },
} as const satisfies { readonly [K in keyof ConversationPatchRequest]?: FieldConstraints };

export const CREATE_JOB_BATCH_DEFAULTS = {
  jobs_duplicated: 0,
} satisfies Partial<CreateJobBatch>;

export const CREATE_REPORT_REQ_DEFAULTS = {
  report_type: "domain_inventory",
} satisfies Partial<CreateReportReq>;

export const CUSTOM_FIELD_CREATE_CONSTRAINTS = {
  key: { maxLength: 64, pattern: /^[a-z][a-z0-9_]*$/u },
  label: { minLength: 1, maxLength: 255 },
  priority: { minimum: -2147483648, maximum: 2147483647 },
} as const satisfies { readonly [K in keyof CustomFieldCreate]?: FieldConstraints };

export const CUSTOM_FIELD_CREATE_DEFAULTS = {
  priority: 0,
  required: false,
  visible: true,
} satisfies Partial<CustomFieldCreate>;

export const CUSTOM_FIELD_INITIAL_VALUE_CONSTRAINTS = {
  key: { maxLength: 64, pattern: /^[a-z][a-z0-9_]*$/u },
} as const satisfies { readonly [K in keyof CustomFieldInitialValue]?: FieldConstraints };

export const CUSTOM_FIELD_REF_CONSTRAINTS = {
  key: { maxLength: 64, pattern: /^[a-z][a-z0-9_]*$/u },
} as const satisfies { readonly [K in keyof CustomFieldRef]?: FieldConstraints };

export const CUSTOM_FIELD_CONSTRAINTS = {
  key: { maxLength: 64, pattern: /^[a-z][a-z0-9_]*$/u },
  label: { maxLength: 255 },
  priority: { minimum: -2147483648, maximum: 2147483647 },
} as const satisfies { readonly [K in keyof CustomField]?: FieldConstraints };

export const CUSTOM_FIELD_DEFAULTS = {
  priority: 0,
  required: false,
  visible: true,
} satisfies Partial<CustomField>;

export const CUSTOM_FIELD_UPDATE_CONSTRAINTS = {
  label: { minLength: 1, maxLength: 255 },
  priority: { minimum: -2147483648, maximum: 2147483647 },
} as const satisfies { readonly [K in keyof CustomFieldUpdate]?: FieldConstraints };

export const CUSTOM_FIELD_VALUE_SET_CONSTRAINTS = {
  key: { maxLength: 64, pattern: /^[a-z][a-z0-9_]*$/u },
} as const satisfies { readonly [K in keyof CustomFieldValueSet]?: FieldConstraints };

export const CUSTOM_ROLE_CREATE_CONSTRAINTS = {
  name: { minLength: 1, maxLength: 64 },
} as const satisfies { readonly [K in keyof CustomRoleCreate]?: FieldConstraints };

export const CUSTOM_ROLE_CREATE_DEFAULTS = {
  own_organization: true,
} satisfies Partial<CustomRoleCreate>;

export const CUSTOM_ROLE_UPDATE_CONSTRAINTS = {
  name: { minLength: 1, maxLength: 64 },
} as const satisfies { readonly [K in keyof CustomRoleUpdate]?: FieldConstraints };

export const DNS_CONFIGURATION_BASE_CONSTRAINTS = {
  dnssec_submit_digest_types: { minItems: 1 },
  registry_root_nameserver_update: { minimum: 0 },
} as const satisfies { readonly [K in keyof DnsConfigurationBase]?: FieldConstraints };

export const DNS_RECORD_DEFAULTS = {
  protected: false,
} satisfies Partial<DnsRecord>;

export const DNS_RRSET_DEFAULTS = {
  protected: false,
} satisfies Partial<DnsRrset>;

export const DNS_ZONE_CREATE_DEFAULTS = {
  dnssec_status: "disabled",
} satisfies Partial<DnsZoneCreate>;

export const DNS_ZONE_CREATE_BULK_COMMAND_DEFAULTS = {
  command: "dns_zone_create_bulk",
  version: "v1",
} satisfies Partial<DnsZoneCreateBulkCommand>;

export const DNS_ZONE_CREATE_BULK_PAYLOAD_CONSTRAINTS = {
  instances: { minItems: 1, maxItems: 1000 },
} as const satisfies { readonly [K in keyof DnsZoneCreateBulkPayload]?: FieldConstraints };

export const DNS_ZONE_CREATE_BULK_TEMPLATE_DEFAULTS = {
  dnssec_status: "disabled",
} satisfies Partial<DnsZoneCreateBulkTemplate>;

export const DNS_ZONE_CREATE_COMMAND_DEFAULTS = {
  command: "dns_zone_create",
  version: "v1",
} satisfies Partial<DnsZoneCreateCommand>;

export const DNS_ZONE_CREATE_PAYLOAD_DATA_DEFAULTS = {
  dnssec_status: "disabled",
} satisfies Partial<DnsZoneCreatePayloadData>;

export const DNS_ZONE_DTO_DEFAULTS = {
  dnssec_status: "disabled",
} satisfies Partial<DnsZoneDTO>;

export const DNS_ZONE_PATCH_RECORDS_BULK_COMMAND_DEFAULTS = {
  command: "dns_zone_patch_records_bulk",
  version: "v1",
} satisfies Partial<DnsZonePatchRecordsBulkCommand>;

export const DNS_ZONE_PATCH_RECORDS_BULK_INSTANCE_CONSTRAINTS = {
  ops: { minItems: 1, maxItems: 100 },
} as const satisfies { readonly [K in keyof DnsZonePatchRecordsBulkInstance]?: FieldConstraints };

export const DNS_ZONE_PATCH_RECORDS_BULK_PAYLOAD_CONSTRAINTS = {
  instances: { minItems: 1, maxItems: 1000 },
} as const satisfies { readonly [K in keyof DnsZonePatchRecordsBulkPayload]?: FieldConstraints };

export const DNS_ZONE_PATCH_RRSETS_BULK_COMMAND_DEFAULTS = {
  command: "dns_zone_patch_rrsets_bulk",
  version: "v1",
} satisfies Partial<DnsZonePatchRrsetsBulkCommand>;

export const DNS_ZONE_PATCH_RRSETS_BULK_INSTANCE_CONSTRAINTS = {
  ops: { minItems: 1, maxItems: 100 },
} as const satisfies { readonly [K in keyof DnsZonePatchRrsetsBulkInstance]?: FieldConstraints };

export const DNS_ZONE_PATCH_RRSETS_BULK_PAYLOAD_CONSTRAINTS = {
  instances: { minItems: 1, maxItems: 1000 },
} as const satisfies { readonly [K in keyof DnsZonePatchRrsetsBulkPayload]?: FieldConstraints };

export const DNS_ZONE_DEFAULTS = {
  dnssec_status: "disabled",
} satisfies Partial<DnsZone>;

export const DNS_ZONE_RESTAMP_VANITY_NS_BULK_COMMAND_DEFAULTS = {
  command: "dns_zone_restamp_vanity_ns_bulk",
  version: "v1",
} satisfies Partial<DnsZoneRestampVanityNsBulkCommand>;

export const DNS_ZONE_RESTAMP_VANITY_NS_BULK_PAYLOAD_CONSTRAINTS = {
  instances: { minItems: 1, maxItems: 1000 },
} as const satisfies { readonly [K in keyof DnsZoneRestampVanityNsBulkPayload]?: FieldConstraints };

export const DNS_ZONE_UPDATE_BULK_COMMAND_DEFAULTS = {
  command: "dns_zone_update_bulk",
  version: "v1",
} satisfies Partial<DnsZoneUpdateBulkCommand>;

export const DNS_ZONE_UPDATE_BULK_PAYLOAD_CONSTRAINTS = {
  instances: { minItems: 1, maxItems: 1000 },
} as const satisfies { readonly [K in keyof DnsZoneUpdateBulkPayload]?: FieldConstraints };

export const DNS_ZONE_UPDATE_COMMAND_DEFAULTS = {
  command: "dns_zone_update",
  version: "v1",
} satisfies Partial<DnsZoneUpdateCommand>;

export const DOMAIN_AVAILABILITY_REQUEST_CONSTRAINTS = {
  domains: { minItems: 1, maxItems: 1000 },
} as const satisfies { readonly [K in keyof DomainAvailabilityRequest]?: FieldConstraints };

export const DOMAIN_BESTELLSYSTEM_CREDENTIAL_CREATE_CONSTRAINTS = {
  name: { minLength: 1, maxLength: 255 },
} as const satisfies { readonly [K in keyof DomainBestellsystemCredentialCreate]?: FieldConstraints };

export const DOMAIN_CREATE_CONSTRAINTS = {
  auth_code: { minLength: 6, maxLength: 255 },
} as const satisfies { readonly [K in keyof DomainCreate]?: FieldConstraints };

export const DOMAIN_CREATE_DEFAULTS = {
  create_zone: false,
} satisfies Partial<DomainCreate>;

export const DOMAIN_CREATE_BULK_COMMAND_DEFAULTS = {
  command: "domain_create_bulk",
  version: "v1",
} satisfies Partial<DomainCreateBulkCommand>;

export const DOMAIN_CREATE_BULK_INSTANCE_CONSTRAINTS = {
  auth_code: { minLength: 6, maxLength: 255 },
} as const satisfies { readonly [K in keyof DomainCreateBulkInstance]?: FieldConstraints };

export const DOMAIN_CREATE_BULK_PAYLOAD_CONSTRAINTS = {
  instances: { minItems: 1, maxItems: 1000 },
} as const satisfies { readonly [K in keyof DomainCreateBulkPayload]?: FieldConstraints };

export const DOMAIN_CREATE_BULK_TEMPLATE_CONSTRAINTS = {
  auth_code: { minLength: 6, maxLength: 255 },
} as const satisfies { readonly [K in keyof DomainCreateBulkTemplate]?: FieldConstraints };

export const DOMAIN_CREATE_BULK_TEMPLATE_DEFAULTS = {
  create_zone: false,
} satisfies Partial<DomainCreateBulkTemplate>;

export const DOMAIN_CREATE_COMMAND_DEFAULTS = {
  command: "domain_create",
  version: "v1",
} satisfies Partial<DomainCreateCommand>;

export const DOMAIN_CREATE_PAYLOAD_DATA_CONSTRAINTS = {
  auth_code: { minLength: 6, maxLength: 255 },
} as const satisfies { readonly [K in keyof DomainCreatePayloadData]?: FieldConstraints };

export const DOMAIN_CREATE_PAYLOAD_DATA_DEFAULTS = {
  create_zone: false,
} satisfies Partial<DomainCreatePayloadData>;

export const DOMAIN_FORWARD_CREATE_BULK_COMMAND_DEFAULTS = {
  command: "domain_forward_create_bulk",
  version: "v1",
} satisfies Partial<DomainForwardCreateBulkCommand>;

export const DOMAIN_FORWARD_CREATE_BULK_PAYLOAD_CONSTRAINTS = {
  instances: { minItems: 1, maxItems: 1000 },
} as const satisfies { readonly [K in keyof DomainForwardCreateBulkPayload]?: FieldConstraints };

export const DOMAIN_FORWARD_CREATE_BULK_TEMPLATE_DEFAULTS = {
  auto_create_zone: false,
  enabled: false,
} satisfies Partial<DomainForwardCreateBulkTemplate>;

export const DOMAIN_FORWARD_CREATE_REQUEST_DEFAULTS = {
  enabled: false,
} satisfies Partial<DomainForwardCreateRequest>;

export const DOMAIN_FORWARD_DELETE_BULK_COMMAND_DEFAULTS = {
  command: "domain_forward_delete_bulk",
  version: "v1",
} satisfies Partial<DomainForwardDeleteBulkCommand>;

export const DOMAIN_FORWARD_DELETE_BULK_PAYLOAD_CONSTRAINTS = {
  instances: { minItems: 1, maxItems: 1000 },
} as const satisfies { readonly [K in keyof DomainForwardDeleteBulkPayload]?: FieldConstraints };

export const DOMAIN_FORWARD_DISABLE_BULK_COMMAND_DEFAULTS = {
  command: "domain_forward_disable_bulk",
  version: "v1",
} satisfies Partial<DomainForwardDisableBulkCommand>;

export const DOMAIN_FORWARD_DISABLE_BULK_PAYLOAD_CONSTRAINTS = {
  instances: { minItems: 1, maxItems: 1000 },
} as const satisfies { readonly [K in keyof DomainForwardDisableBulkPayload]?: FieldConstraints };

export const DOMAIN_FORWARD_ENABLE_BULK_COMMAND_DEFAULTS = {
  command: "domain_forward_enable_bulk",
  version: "v1",
} satisfies Partial<DomainForwardEnableBulkCommand>;

export const DOMAIN_FORWARD_ENABLE_BULK_PAYLOAD_CONSTRAINTS = {
  instances: { minItems: 1, maxItems: 1000 },
} as const satisfies { readonly [K in keyof DomainForwardEnableBulkPayload]?: FieldConstraints };

export const DOMAIN_FORWARD_UPDATE_BULK_COMMAND_DEFAULTS = {
  command: "domain_forward_update_bulk",
  version: "v1",
} satisfies Partial<DomainForwardUpdateBulkCommand>;

export const DOMAIN_FORWARD_UPDATE_BULK_PAYLOAD_CONSTRAINTS = {
  instances: { minItems: 1, maxItems: 1000 },
} as const satisfies { readonly [K in keyof DomainForwardUpdateBulkPayload]?: FieldConstraints };

export const DOMAIN_FORWARDS_CONTEXT_DEFAULTS = {
  kind: "domain_forwards",
} satisfies Partial<DomainForwardsContext>;

export const DOMAIN_FORWARDS_CONTEXT_CREATE_DEFAULTS = {
  kind: "domain_forwards",
} satisfies Partial<DomainForwardsContextCreate>;

export const DOMAIN_LIFECYCLE_BASE_CONSTRAINTS = {
  add_grace_period: { pattern: /^\-?P?(\d+Y)?(\d+M)?(\d+D)?T?(\d+H)?(\d+M)?(\d+S)?$/ },
  auto_renew_before_expiration: { pattern: /^\-?P?(\d+Y)?(\d+M)?(\d+D)?T?(\d+H)?(\d+M)?(\d+S)?$/ },
  delete_before_expiration: { pattern: /^\-?P?(\d+Y)?(\d+M)?(\d+D)?T?(\d+H)?(\d+M)?(\d+S)?$/ },
  grace_period: { pattern: /^\-?P?(\d+Y)?(\d+M)?(\d+D)?T?(\d+H)?(\d+M)?(\d+S)?$/ },
  pending_delete: { pattern: /^\-?P?(\d+Y)?(\d+M)?(\d+D)?T?(\d+H)?(\d+M)?(\d+S)?$/ },
  redemption_period: { pattern: /^\-?P?(\d+Y)?(\d+M)?(\d+D)?T?(\d+H)?(\d+M)?(\d+S)?$/ },
  transfer_grace_period: { pattern: /^\-?P?(\d+Y)?(\d+M)?(\d+D)?T?(\d+H)?(\d+M)?(\d+S)?$/ },
} as const satisfies { readonly [K in keyof DomainLifecycleBase]?: FieldConstraints };

export const DOMAIN_LIFECYCLE_BASE_DEFAULTS = {
  restore_triggers_renewal: true,
} satisfies Partial<DomainLifecycleBase>;

export const DOMAIN_MODIFICATION_DETAILS_DEFAULTS = {
  detail_type: "domain_modification",
} satisfies Partial<DomainModificationDetails>;

export const DOMAIN_PERIOD_CONSTRAINTS = {
  value: { exclusiveMinimum: 0 },
} as const satisfies { readonly [K in keyof DomainPeriod]?: FieldConstraints };

export const DOMAIN_PRE_REGISTRATION_ITEM_CREATE_CONSTRAINTS = {
  signed_mark: { maxLength: 65536 },
} as const satisfies { readonly [K in keyof DomainPreRegistrationItemCreate]?: FieldConstraints };

export const DOMAIN_PRE_REGISTRATION_ITEM_UPDATE_CONSTRAINTS = {
  signed_mark: { maxLength: 65536 },
} as const satisfies { readonly [K in keyof DomainPreRegistrationItemUpdate]?: FieldConstraints };

export const DOMAIN_PRE_REGISTRATION_REGISTRATION_DEFAULTS = {
  create_zone: false,
} satisfies Partial<DomainPreRegistrationRegistration>;

export const DOMAIN_RECOMMENDATIONS_CONTEXT_DEFAULTS = {
  kind: "domain_recommendations",
} satisfies Partial<DomainRecommendationsContext>;

export const DOMAIN_RECOMMENDATIONS_CONTEXT_CREATE_DEFAULTS = {
  kind: "domain_recommendations",
} satisfies Partial<DomainRecommendationsContextCreate>;

export const DOMAIN_REGISTRANT_CHANGE_BULK_COMMAND_DEFAULTS = {
  command: "domain_registrant_change_bulk",
  version: "v1",
} satisfies Partial<DomainRegistrantChangeBulkCommand>;

export const DOMAIN_REGISTRANT_CHANGE_BULK_PAYLOAD_CONSTRAINTS = {
  instances: { minItems: 1, maxItems: 1000 },
} as const satisfies { readonly [K in keyof DomainRegistrantChangeBulkPayload]?: FieldConstraints };

export const DOMAIN_REGISTRANT_CHANGE_BULK_TEMPLATE_DEFAULTS = {
  transfer_lock_opt_out: false,
} satisfies Partial<DomainRegistrantChangeBulkTemplate>;

export const DOMAIN_REGISTRANT_CHANGE_REQUEST_DEFAULTS = {
  transfer_lock_opt_out: false,
} satisfies Partial<DomainRegistrantChangeRequest>;

export const DOMAIN_RENEWAL_DETAILS_DEFAULTS = {
  detail_type: "domain_renewal",
} satisfies Partial<DomainRenewalDetails>;

export const DOMAIN_RENEWAL_PRICE_CONSTRAINTS = {
  price: { pattern: /^(?!^[-+.]*$)[+-]?0*\d*\.?\d*$/u },
} as const satisfies { readonly [K in keyof DomainRenewalPrice]?: FieldConstraints };

export const DOMAIN_CONSTRAINTS = {
  auth_code: { minLength: 1, maxLength: 255 },
  sld: { minLength: 1, maxLength: 255 },
  tld: { minLength: 1, maxLength: 255 },
} as const satisfies { readonly [K in keyof Domain]?: FieldConstraints };

export const DOMAIN_DEFAULTS = {
  is_premium: false,
  read_only: false,
  transfer_lock: false,
} satisfies Partial<Domain>;

export const DOMAIN_SEARCH_SUGGESTION_PRICE_DATA_CONSTRAINTS = {
  amount: { pattern: /^(?!^[-+.]*$)[+-]?0*\d*\.?\d*$/u },
} as const satisfies { readonly [K in keyof DomainSearchSuggestionPriceData]?: FieldConstraints };

export const DOMAIN_TRANSFER_BULK_COMMAND_DEFAULTS = {
  command: "domain_transfer_bulk",
  version: "v1",
} satisfies Partial<DomainTransferBulkCommand>;

export const DOMAIN_TRANSFER_BULK_INSTANCE_CONSTRAINTS = {
  auth_code: { minLength: 6, maxLength: 255 },
} as const satisfies { readonly [K in keyof DomainTransferBulkInstance]?: FieldConstraints };

export const DOMAIN_TRANSFER_BULK_PAYLOAD_CONSTRAINTS = {
  instances: { minItems: 1, maxItems: 1000 },
} as const satisfies { readonly [K in keyof DomainTransferBulkPayload]?: FieldConstraints };

export const DOMAIN_TRANSFER_BULK_TEMPLATE_DEFAULTS = {
  create_zone: false,
} satisfies Partial<DomainTransferBulkTemplate>;

export const DOMAIN_TRANSFER_COMMAND_DEFAULTS = {
  command: "domain_transfer",
  version: "v1",
} satisfies Partial<DomainTransferCommand>;

export const DOMAIN_TRANSFER_IN_CONSTRAINTS = {
  auth_code: { minLength: 6, maxLength: 255 },
} as const satisfies { readonly [K in keyof DomainTransferIn]?: FieldConstraints };

export const DOMAIN_TRANSFER_IN_DEFAULTS = {
  create_zone: false,
} satisfies Partial<DomainTransferIn>;

export const DOMAIN_TRANSFER_PAYLOAD_DATA_CONSTRAINTS = {
  auth_code: { minLength: 6, maxLength: 255 },
} as const satisfies { readonly [K in keyof DomainTransferPayloadData]?: FieldConstraints };

export const DOMAIN_TRANSFER_PAYLOAD_DATA_DEFAULTS = {
  create_zone: false,
} satisfies Partial<DomainTransferPayloadData>;

export const DOMAIN_UPDATE_CONSTRAINTS = {
  auth_code: { minLength: 1, maxLength: 255 },
} as const satisfies { readonly [K in keyof DomainUpdate]?: FieldConstraints };

export const DOMAIN_UPDATE_BULK_COMMAND_DEFAULTS = {
  command: "domain_update_bulk",
  version: "v1",
} satisfies Partial<DomainUpdateBulkCommand>;

export const DOMAIN_UPDATE_BULK_INSTANCE_CONSTRAINTS = {
  auth_code: { minLength: 1, maxLength: 255 },
} as const satisfies { readonly [K in keyof DomainUpdateBulkInstance]?: FieldConstraints };

export const DOMAIN_UPDATE_BULK_PAYLOAD_CONSTRAINTS = {
  instances: { minItems: 1, maxItems: 1000 },
} as const satisfies { readonly [K in keyof DomainUpdateBulkPayload]?: FieldConstraints };

export const DOMAIN_UPDATE_COMMAND_DEFAULTS = {
  command: "domain_update",
  version: "v1",
} satisfies Partial<DomainUpdateCommand>;

export const DOMAIN_UPDATE_PAYLOAD_DATA_CONSTRAINTS = {
  auth_code: { minLength: 1, maxLength: 255 },
} as const satisfies { readonly [K in keyof DomainUpdatePayloadData]?: FieldConstraints };

export const DOMAIN_VERIFICATION_DETAILS_DEFAULTS = {
  detail_type: "domain_verification",
} satisfies Partial<DomainVerificationDetails>;

export const DOMAINS_CONTEXT_DEFAULTS = {
  kind: "domains",
} satisfies Partial<DomainsContext>;

export const DOMAINS_CONTEXT_CREATE_DEFAULTS = {
  kind: "domains",
} satisfies Partial<DomainsContextCreate>;

export const EMAIL_FORWARD_ALIAS_CONSTRAINTS = {
  forward_to: { minItems: 1 },
} as const satisfies { readonly [K in keyof EmailForwardAlias]?: FieldConstraints };

export const EMAIL_FORWARD_ALIAS_CREATE_CONSTRAINTS = {
  forward_to: { minItems: 1 },
} as const satisfies { readonly [K in keyof EmailForwardAliasCreate]?: FieldConstraints };

export const EMAIL_FORWARD_ALIAS_UPDATE_CONSTRAINTS = {
  forward_to: { minItems: 1 },
} as const satisfies { readonly [K in keyof EmailForwardAliasUpdate]?: FieldConstraints };

export const EMAIL_FORWARD_CREATE_DEFAULTS = {
  aliases: [],
  enabled: false,
} satisfies Partial<EmailForwardCreate>;

export const EMAIL_FORWARD_CREATE_BULK_COMMAND_DEFAULTS = {
  command: "email_forward_create_bulk",
  version: "v1",
} satisfies Partial<EmailForwardCreateBulkCommand>;

export const EMAIL_FORWARD_CREATE_BULK_PAYLOAD_CONSTRAINTS = {
  instances: { minItems: 1, maxItems: 1000 },
} as const satisfies { readonly [K in keyof EmailForwardCreateBulkPayload]?: FieldConstraints };

export const EMAIL_FORWARD_CREATE_BULK_TEMPLATE_DEFAULTS = {
  auto_create_zone: false,
  enabled: false,
} satisfies Partial<EmailForwardCreateBulkTemplate>;

export const EMAIL_FORWARD_DELETE_BULK_COMMAND_DEFAULTS = {
  command: "email_forward_delete_bulk",
  version: "v1",
} satisfies Partial<EmailForwardDeleteBulkCommand>;

export const EMAIL_FORWARD_DELETE_BULK_PAYLOAD_CONSTRAINTS = {
  instances: { minItems: 1, maxItems: 1000 },
} as const satisfies { readonly [K in keyof EmailForwardDeleteBulkPayload]?: FieldConstraints };

export const EMAIL_FORWARD_DISABLE_BULK_COMMAND_DEFAULTS = {
  command: "email_forward_disable_bulk",
  version: "v1",
} satisfies Partial<EmailForwardDisableBulkCommand>;

export const EMAIL_FORWARD_DISABLE_BULK_PAYLOAD_CONSTRAINTS = {
  instances: { minItems: 1, maxItems: 1000 },
} as const satisfies { readonly [K in keyof EmailForwardDisableBulkPayload]?: FieldConstraints };

export const EMAIL_FORWARD_ENABLE_BULK_COMMAND_DEFAULTS = {
  command: "email_forward_enable_bulk",
  version: "v1",
} satisfies Partial<EmailForwardEnableBulkCommand>;

export const EMAIL_FORWARD_ENABLE_BULK_PAYLOAD_CONSTRAINTS = {
  instances: { minItems: 1, maxItems: 1000 },
} as const satisfies { readonly [K in keyof EmailForwardEnableBulkPayload]?: FieldConstraints };

export const EMAIL_FORWARD_UPDATE_BULK_COMMAND_DEFAULTS = {
  command: "email_forward_update_bulk",
  version: "v1",
} satisfies Partial<EmailForwardUpdateBulkCommand>;

export const EMAIL_FORWARD_UPDATE_BULK_PAYLOAD_CONSTRAINTS = {
  instances: { minItems: 1, maxItems: 1000 },
} as const satisfies { readonly [K in keyof EmailForwardUpdateBulkPayload]?: FieldConstraints };

export const EMAIL_FORWARDS_CONTEXT_DEFAULTS = {
  kind: "email_forwards",
} satisfies Partial<EmailForwardsContext>;

export const EMAIL_FORWARDS_CONTEXT_CREATE_DEFAULTS = {
  kind: "email_forwards",
} satisfies Partial<EmailForwardsContextCreate>;

export const EMAIL_VERIFICATION_POLICY_CONSTRAINTS = {
  suspension_delay: { pattern: /^\d+D$/u },
} as const satisfies { readonly [K in keyof EmailVerificationPolicy]?: FieldConstraints };

export const ENOM_CREDENTIAL_CREATE_CONSTRAINTS = {
  name: { minLength: 1, maxLength: 255 },
} as const satisfies { readonly [K in keyof EnomCredentialCreate]?: FieldConstraints };

export const EVENT_DATA_DEFAULTS = {
  version: "1.0",
} satisfies Partial<EventData>;

export const EVENT_RESPONSE_DEFAULTS = {
  object_type: "RAW",
} satisfies Partial<EventResponse>;

export const FOOTER_CONSTRAINTS = {
  legal_entity: { minLength: 1, maxLength: 255 },
  vat_id: { minLength: 1, maxLength: 255 },
} as const satisfies { readonly [K in keyof Footer]?: FieldConstraints };

export const HOST_CREATE_CONSTRAINTS = {
  ip_addresses: { minItems: 1 },
} as const satisfies { readonly [K in keyof HostCreate]?: FieldConstraints };

export const HOST_SCHEMA_CONSTRAINTS = {
  position: { minimum: 0, maximum: 255 },
} as const satisfies { readonly [K in keyof HostSchema]?: FieldConstraints };

export const HOST_SCHEMA_DEFAULTS = {
  status: "inactive",
} satisfies Partial<HostSchema>;

export const HOST_UPDATE_CONSTRAINTS = {
  ip_addresses: { minItems: 1 },
} as const satisfies { readonly [K in keyof HostUpdate]?: FieldConstraints };

export const HTTP_REDIRECT_LIST_DEFAULTS = {
  protected: false,
} satisfies Partial<HttpRedirectList>;

export const IDENTITY_VERIFICATION_POLICY_CONSTRAINTS = {
  required_claims: { minItems: 1 },
  suspension_delay: { pattern: /^\d+D$/u },
} as const satisfies { readonly [K in keyof IdentityVerificationPolicy]?: FieldConstraints };

export const INTERNET_X_CREDENTIAL_CREATE_CONSTRAINTS = {
  name: { minLength: 1, maxLength: 255 },
} as const satisfies { readonly [K in keyof InternetXCredentialCreate]?: FieldConstraints };

export const INTERNET_X_CREDENTIALS_DEFAULTS = {
  allow_whois_privacy_off: false,
  context: 4,
  include_sub_accounts: false,
} satisfies Partial<InternetXCredentials>;

export const INVOICE_CONSTRAINTS = {
  amount: { pattern: /^(?!^[-+.]*$)[+-]?0*\d*\.?\d*$/u },
  fees_amount: { pattern: /^(?!^[-+.]*$)[+-]?0*\d*\.?\d*$/u },
  taxes_amount: { pattern: /^(?!^[-+.]*$)[+-]?0*\d*\.?\d*$/u },
} as const satisfies { readonly [K in keyof Invoice]?: FieldConstraints };

export const JOB_BATCH_REQUEST_CONSTRAINTS = {
  commands: { maxItems: 50000 },
} as const satisfies { readonly [K in keyof JobBatchRequest]?: FieldConstraints };

export const JOB_BATCH_REQUEST_DEFAULTS = {
  paused: false,
} satisfies Partial<JobBatchRequest>;

export const JOB_BATCH_RETRY_DEFAULTS = {
  blocked_count: 0,
  queued_count: 0,
} satisfies Partial<JobBatchRetry>;

export const JOB_BATCH_STATUS_DEFAULTS = {
  blocked: 0,
  paused: 0,
} satisfies Partial<JobBatchStatus>;

export const JOB_COUNTS_BY_STATUS_DEFAULTS = {
  blocked: 0,
  canceled: 0,
  dead_letter: 0,
  failed: 0,
  paused: 0,
  queued: 0,
  running: 0,
  succeeded: 0,
} satisfies Partial<JobCountsByStatus>;

export const LAUNCH_PHASES_BASE_DEFAULTS = {
  phases: [],
} satisfies Partial<LaunchPhasesBase>;

export const LEGAL_REQUIREMENT_BASE_CONSTRAINTS = {
  url: { minLength: 1, maxLength: 2083 },
} as const satisfies { readonly [K in keyof LegalRequirementBase]?: FieldConstraints };

export const MAIL_TEMPLATE_DEFAULTS = {
  category: "unknown",
  label: "",
  version: "",
} satisfies Partial<MailTemplate>;

export const MAIL_TEMPLATE_BLOCK_DEFAULTS = {
  label: "",
  max_len: 0,
  multiline: false,
} satisfies Partial<MailTemplateBlock>;

export const MAIL_TEMPLATE_VARIABLE_DEFAULTS = {
  required: false,
  sample: "",
  type: "text",
} satisfies Partial<MailTemplateVariable>;

export const MARKETPLACE_DOMAIN_PURCHASE_ITEM_CREATE_DEFAULTS = {
  type: "marketplace_domain_purchase",
} satisfies Partial<MarketplaceDomainPurchaseItemCreate>;

export const MEMORY_FACT_CONSTRAINTS = {
  key: { maxLength: 200 },
} as const satisfies { readonly [K in keyof MemoryFact]?: FieldConstraints };

export const MEMORY_FACT_CREATE_REQUEST_CONSTRAINTS = {
  key: { minLength: 1, maxLength: 200 },
  ttl_seconds: { minimum: 1 },
} as const satisfies { readonly [K in keyof MemoryFactCreateRequest]?: FieldConstraints };

export const MEMORY_FACT_PATCH_REQUEST_CONSTRAINTS = {
  ttl_seconds: { minimum: 1 },
} as const satisfies { readonly [K in keyof MemoryFactPatchRequest]?: FieldConstraints };

export const MONIKER_CREDENTIAL_CREATE_CONSTRAINTS = {
  name: { minLength: 1, maxLength: 255 },
} as const satisfies { readonly [K in keyof MonikerCredentialCreate]?: FieldConstraints };

export const NIC_DIRECT_CREDENTIAL_CREATE_CONSTRAINTS = {
  name: { minLength: 1, maxLength: 255 },
} as const satisfies { readonly [K in keyof NicDirectCredentialCreate]?: FieldConstraints };

export const NIC_MANAGER_CREDENTIAL_CREATE_CONSTRAINTS = {
  name: { minLength: 1, maxLength: 255 },
} as const satisfies { readonly [K in keyof NicManagerCredentialCreate]?: FieldConstraints };

export const NOR_ID_DECLARATION_CONFIRM_REQUEST_CONSTRAINTS = {
  accept_name: { minLength: 1, maxLength: 255 },
} as const satisfies { readonly [K in keyof NorIdDeclarationConfirmRequest]?: FieldConstraints };

export const NOR_ID_DECLARATION_DEFAULTS = {
  purpose: "registration",
} satisfies Partial<NorIdDeclaration>;

export const NOR_ID_RESELLER_DECLARATION_REQUEST_CONSTRAINTS = {
  accept_name: { minLength: 1, maxLength: 255 },
} as const satisfies { readonly [K in keyof NorIdResellerDeclarationRequest]?: FieldConstraints };

export const OBJECT_CUSTOM_FIELD_CONSTRAINTS = {
  key: { maxLength: 64, pattern: /^[a-z][a-z0-9_]*$/u },
  label: { maxLength: 255 },
  priority: { minimum: -2147483648, maximum: 2147483647 },
} as const satisfies { readonly [K in keyof ObjectCustomField]?: FieldConstraints };

export const OBJECT_CUSTOM_FIELD_DEFAULTS = {
  priority: 0,
  required: false,
  visible: true,
} satisfies Partial<ObjectCustomField>;

export const OBJECT_TAG_CHANGES_CONSTRAINTS = {
  add: { maxItems: 1000 },
  remove: { maxItems: 1000 },
} as const satisfies { readonly [K in keyof ObjectTagChanges]?: FieldConstraints };

export const OPEN_SRS_CREDENTIAL_CREATE_CONSTRAINTS = {
  name: { minLength: 1, maxLength: 255 },
} as const satisfies { readonly [K in keyof OpenSrsCredentialCreate]?: FieldConstraints };

export const OPENPROVIDER_CREDENTIAL_CREATE_CONSTRAINTS = {
  name: { minLength: 1, maxLength: 255 },
} as const satisfies { readonly [K in keyof OpenproviderCredentialCreate]?: FieldConstraints };

export const OPUS_DNS_CREDENTIAL_CREATE_CONSTRAINTS = {
  name: { minLength: 1, maxLength: 255 },
} as const satisfies { readonly [K in keyof OpusDnsCredentialCreate]?: FieldConstraints };

export const ORDER_CREATE_CONSTRAINTS = {
  idempotency_key: { minLength: 1, maxLength: 255, pattern: /^[A-Za-z0-9._:-]+$/u },
  items: { minItems: 1, maxItems: 100 },
} as const satisfies { readonly [K in keyof OrderCreate]?: FieldConstraints };

export const ORGANIZATION_CONSTRAINTS = {
  address_1: { minLength: 1, maxLength: 255 },
  address_2: { minLength: 1, maxLength: 255 },
  business_number: { minLength: 1, maxLength: 100 },
  city: { minLength: 1, maxLength: 255 },
  country_code: { maxLength: 2, pattern: /^\w{2}$/u },
  name: { minLength: 1, maxLength: 255 },
  postal_code: { minLength: 1, maxLength: 20 },
  state: { minLength: 1, maxLength: 255 },
  tax_id: { minLength: 1, maxLength: 50 },
  tax_id_type: { minLength: 1, maxLength: 50 },
} as const satisfies { readonly [K in keyof Organization]?: FieldConstraints };

export const ORGANIZATION_DEFAULTS = {
  billing_mode: "consolidated",
  status: "active",
} satisfies Partial<Organization>;

export const ORGANIZATION_ACCESS_DEFAULTS = {
  own_organization: true,
} satisfies Partial<OrganizationAccess>;

export const ORGANIZATION_ATTRIBUTE_CONSTRAINTS = {
  key: { minLength: 1 },
} as const satisfies { readonly [K in keyof OrganizationAttribute]?: FieldConstraints };

export const ORGANIZATION_ATTRIBUTE_DEFAULTS = {
  private: false,
  protected: false,
} satisfies Partial<OrganizationAttribute>;

export const ORGANIZATION_ATTRIBUTE_CREATE_CONSTRAINTS = {
  key: { minLength: 1 },
} as const satisfies { readonly [K in keyof OrganizationAttributeCreate]?: FieldConstraints };

export const ORGANIZATION_ATTRIBUTE_CREATE_DEFAULTS = {
  private: false,
  protected: false,
} satisfies Partial<OrganizationAttributeCreate>;

export const ORGANIZATION_ATTRIBUTE_RESPONSE_CONSTRAINTS = {
  key: { minLength: 1 },
} as const satisfies { readonly [K in keyof OrganizationAttributeResponse]?: FieldConstraints };

export const ORGANIZATION_ATTRIBUTE_RESPONSE_DEFAULTS = {
  protected: false,
} satisfies Partial<OrganizationAttributeResponse>;

export const ORGANIZATION_ATTRIBUTE_UPDATE_CONSTRAINTS = {
  key: { minLength: 1 },
} as const satisfies { readonly [K in keyof OrganizationAttributeUpdate]?: FieldConstraints };

export const ORGANIZATION_ATTRIBUTE_UPDATE_DEFAULTS = {
  private: false,
  protected: false,
} satisfies Partial<OrganizationAttributeUpdate>;

export const ORGANIZATION_CREATE_CONSTRAINTS = {
  address_1: { minLength: 1, maxLength: 255 },
  address_2: { minLength: 1, maxLength: 255 },
  business_number: { minLength: 1, maxLength: 100 },
  city: { minLength: 1, maxLength: 255 },
  country_code: { maxLength: 2, pattern: /^\w{2}$/u },
  name: { minLength: 1, maxLength: 255 },
  postal_code: { minLength: 1, maxLength: 20 },
  state: { minLength: 1, maxLength: 255 },
  tax_id: { minLength: 1, maxLength: 50 },
  tax_id_type: { minLength: 1, maxLength: 50 },
} as const satisfies { readonly [K in keyof OrganizationCreate]?: FieldConstraints };

export const ORGANIZATION_CREATE_DEFAULTS = {
  billing_mode: "consolidated",
} satisfies Partial<OrganizationCreate>;

export const ORGANIZATION_TOKEN_DEFAULTS = {
  token_type: "Bearer",
} satisfies Partial<OrganizationToken>;

export const ORGANIZATION_UPDATE_CONSTRAINTS = {
  address_1: { minLength: 1, maxLength: 255 },
  address_2: { minLength: 1, maxLength: 255 },
  business_number: { minLength: 1, maxLength: 100 },
  city: { minLength: 1, maxLength: 255 },
  country_code: { minLength: 2, maxLength: 2, pattern: /^\w{2}$/u },
  name: { minLength: 1, maxLength: 255 },
  postal_code: { minLength: 1, maxLength: 255 },
  state: { minLength: 1, maxLength: 255 },
  tax_id: { minLength: 1, maxLength: 255 },
  tax_id_type: { minLength: 1, maxLength: 255 },
} as const satisfies { readonly [K in keyof OrganizationUpdate]?: FieldConstraints };

export const ORGANIZATION_WITH_BILLING_DATA_CONSTRAINTS = {
  account_balance: { pattern: /^(?!^[-+.]*$)[+-]?0*\d*\.?\d*$/u },
  address_1: { minLength: 1, maxLength: 255 },
  address_2: { minLength: 1, maxLength: 255 },
  business_number: { minLength: 1, maxLength: 100 },
  city: { minLength: 1, maxLength: 255 },
  country_code: { maxLength: 2, pattern: /^\w{2}$/u },
  name: { minLength: 1, maxLength: 255 },
  postal_code: { minLength: 1, maxLength: 20 },
  state: { minLength: 1, maxLength: 255 },
  tax_id: { minLength: 1, maxLength: 50 },
  tax_id_type: { minLength: 1, maxLength: 50 },
} as const satisfies { readonly [K in keyof OrganizationWithBillingData]?: FieldConstraints };

export const ORGANIZATION_WITH_BILLING_DATA_DEFAULTS = {
  billing_mode: "consolidated",
  status: "active",
} satisfies Partial<OrganizationWithBillingData>;

export const PALETTE_CONSTRAINTS = {
  accent: { pattern: /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/u },
  accent_foreground: { pattern: /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/u },
  background: { pattern: /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/u },
  body: { pattern: /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/u },
  body_foreground: { pattern: /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/u },
  border: { pattern: /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/u },
  card: { pattern: /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/u },
  card_foreground: { pattern: /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/u },
  danger: { pattern: /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/u },
  foreground: { pattern: /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/u },
  info: { pattern: /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/u },
  input: { pattern: /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/u },
  link: { pattern: /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/u },
  muted: { pattern: /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/u },
  muted_foreground: { pattern: /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/u },
  primary: { pattern: /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/u },
  primary_foreground: { pattern: /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/u },
  secondary: { pattern: /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/u },
  secondary_foreground: { pattern: /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/u },
  sidebar: { pattern: /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/u },
  sidebar_accent: { pattern: /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/u },
  sidebar_accent_foreground: { pattern: /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/u },
  sidebar_border: { pattern: /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/u },
  sidebar_foreground: { pattern: /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/u },
  success: { pattern: /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/u },
  table: { pattern: /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/u },
  table_header: { pattern: /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/u },
  table_row: { pattern: /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/u },
  table_row_interactive: { pattern: /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/u },
  warning: { pattern: /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/u },
} as const satisfies { readonly [K in keyof Palette]?: FieldConstraints };

export const PARKING_AGREEMENT_ACCEPTANCE_CONSTRAINTS = {
  url: { minLength: 1, maxLength: 2083 },
} as const satisfies { readonly [K in keyof ParkingAgreementAcceptance]?: FieldConstraints };

export const PARKING_CREATE_BULK_COMMAND_DEFAULTS = {
  command: "parking_create_bulk",
  version: "v1",
} satisfies Partial<ParkingCreateBulkCommand>;

export const PARKING_CREATE_BULK_PAYLOAD_CONSTRAINTS = {
  instances: { minItems: 1, maxItems: 1000 },
} as const satisfies { readonly [K in keyof ParkingCreateBulkPayload]?: FieldConstraints };

export const PARKING_CREATE_BULK_TEMPLATE_DEFAULTS = {
  enabled: false,
} satisfies Partial<ParkingCreateBulkTemplate>;

export const PARKING_CREATE_PAYLOAD_DATA_DEFAULTS = {
  enabled: false,
} satisfies Partial<ParkingCreatePayloadData>;

export const PARKING_DELETE_BULK_COMMAND_DEFAULTS = {
  command: "parking_delete_bulk",
  version: "v1",
} satisfies Partial<ParkingDeleteBulkCommand>;

export const PARKING_DELETE_BULK_PAYLOAD_CONSTRAINTS = {
  instances: { minItems: 1, maxItems: 1000 },
} as const satisfies { readonly [K in keyof ParkingDeleteBulkPayload]?: FieldConstraints };

export const PARKING_DISABLE_BULK_COMMAND_DEFAULTS = {
  command: "parking_disable_bulk",
  version: "v1",
} satisfies Partial<ParkingDisableBulkCommand>;

export const PARKING_DISABLE_BULK_PAYLOAD_CONSTRAINTS = {
  instances: { minItems: 1, maxItems: 1000 },
} as const satisfies { readonly [K in keyof ParkingDisableBulkPayload]?: FieldConstraints };

export const PARKING_ENABLE_BULK_COMMAND_DEFAULTS = {
  command: "parking_enable_bulk",
  version: "v1",
} satisfies Partial<ParkingEnableBulkCommand>;

export const PARKING_ENABLE_BULK_PAYLOAD_CONSTRAINTS = {
  instances: { minItems: 1, maxItems: 1000 },
} as const satisfies { readonly [K in keyof ParkingEnableBulkPayload]?: FieldConstraints };

export const PARKING_METRICS_CONSTRAINTS = {
  renewal_cost: { pattern: /^(?!^[-+.]*$)[+-]?0*\d*\.?\d*$/u },
  revenue_progress: { pattern: /^(?!^[-+.]*$)[+-]?0*\d*\.?\d*$/u },
} as const satisfies { readonly [K in keyof ParkingMetrics]?: FieldConstraints };

export const PARKING_STATISTICS_CONSTRAINTS = {
  revenue: { pattern: /^(?!^[-+.]*$)[+-]?0*\d*\.?\d*$/u },
  rpc: { pattern: /^(?!^[-+.]*$)[+-]?0*\d*\.?\d*$/u },
  rpm: { pattern: /^(?!^[-+.]*$)[+-]?0*\d*\.?\d*$/u },
} as const satisfies { readonly [K in keyof ParkingStatistics]?: FieldConstraints };

export const PERIOD_CONSTRAINTS = {
  value: { exclusiveMinimum: 0 },
} as const satisfies { readonly [K in keyof Period]?: FieldConstraints };

export const PREMIUM_PRICE_ENTRY_RES_CONSTRAINTS = {
  price: { pattern: /^(?!^[-+.]*$)[+-]?0*\d*\.?\d*$/u },
  quote_price: { pattern: /^(?!^[-+.]*$)[+-]?0*\d*\.?\d*$/u },
  registry_fee: { pattern: /^(?!^[-+.]*$)[+-]?0*\d*\.?\d*$/u },
} as const satisfies { readonly [K in keyof PremiumPriceEntryRes]?: FieldConstraints };

export const PREMIUM_PRICING_ACTION_CONSTRAINTS = {
  price: { pattern: /^(?!^[-+.]*$)[+-]?0*\d*\.?\d*$/u },
} as const satisfies { readonly [K in keyof PremiumPricingAction]?: FieldConstraints };

export const PRICING_PERIOD_CONSTRAINTS = {
  value: { exclusiveMinimum: 0 },
} as const satisfies { readonly [K in keyof PricingPeriod]?: FieldConstraints };

export const PUBLIC_ROLE_ASSIGNMENT_DEFAULTS = {
  managed_by_sso: false,
} satisfies Partial<PublicRoleAssignment>;

export const PUBLIC_ROLE_DEFINITION_DEFAULTS = {
  own_organization: true,
} satisfies Partial<PublicRoleDefinition>;

export const RDAP_BASE_CONSTRAINTS = {
  rdap_server: { minLength: 1, maxLength: 2083 },
} as const satisfies { readonly [K in keyof RdapBase]?: FieldConstraints };

export const REALTIME_REGISTER_CREDENTIAL_CREATE_CONSTRAINTS = {
  name: { minLength: 1, maxLength: 255 },
} as const satisfies { readonly [K in keyof RealtimeRegisterCredentialCreate]?: FieldConstraints };

export const REGISTRANT_CHANGE_DETAILS_DEFAULTS = {
  detail_type: "registrant_change",
  transfer_lock_opt_out: false,
} satisfies Partial<RegistrantChangeDetails>;

export const REGISTRANT_CHANGE_FIELD_DEFAULTS = {
  required: false,
} satisfies Partial<RegistrantChangeField>;

export const REGISTRANT_CHANGE_POLICY_BASE_CONSTRAINTS = {
  confirmation_window: { pattern: /^\-?P?(\d+Y)?(\d+M)?(\d+D)?T?(\d+H)?(\d+M)?(\d+S)?$/ },
  transfer_lock_after_change: { pattern: /^\-?P?(\d+Y)?(\d+M)?(\d+D)?T?(\d+H)?(\d+M)?(\d+S)?$/ },
} as const satisfies { readonly [K in keyof RegistrantChangePolicyBase]?: FieldConstraints };

export const REGISTRAR_DOMAIN_DEFAULTS = {
  contacts: {},
  contacts_dedup: [],
  nameservers: [],
} satisfies Partial<RegistrarDomain>;

export const REGISTRAR_NAMESERVER_DEFAULTS = {
  hostname: "",
  ip_addresses: [],
} satisfies Partial<RegistrarNameserver>;

export const REGISTRAR_RR_SET_DEFAULTS = {
  records: [],
} satisfies Partial<RegistrarRRSet>;

export const REGISTRAR_ZONE_DEFAULTS = {
  rrsets: [],
} satisfies Partial<RegistrarZone>;

export const RESERVED_DOMAINS_BASE_CONSTRAINTS = {
  url: { minLength: 1, maxLength: 2083 },
} as const satisfies { readonly [K in keyof ReservedDomainsBase]?: FieldConstraints };

export const RGP_OPERATIONS_DEFAULTS = {
  report: true,
  request: true,
} satisfies Partial<RgpOperations>;

export const SIGNUP_ORGANIZATION_CREATE_CONSTRAINTS = {
  address_1: { minLength: 1, maxLength: 255 },
  address_2: { minLength: 1, maxLength: 255 },
  business_number: { minLength: 1, maxLength: 100 },
  city: { minLength: 1, maxLength: 255 },
  country_code: { maxLength: 2, pattern: /^\w{2}$/u },
  name: { minLength: 1, maxLength: 255 },
  postal_code: { minLength: 1, maxLength: 20 },
  state: { minLength: 1, maxLength: 255 },
  tax_id: { minLength: 1, maxLength: 50 },
  tax_id_type: { minLength: 1, maxLength: 50 },
} as const satisfies { readonly [K in keyof SignupOrganizationCreate]?: FieldConstraints };

export const SIGNUP_ORGANIZATION_CREATE_DEFAULTS = {
  billing_mode: "consolidated",
} satisfies Partial<SignupOrganizationCreate>;

export const SLD_LENGTH_CONSTRAINTS = {
  max: { maximum: 63 },
  min: { minimum: 1 },
} as const satisfies { readonly [K in keyof SldLength]?: FieldConstraints };

export const STATUS_TAG_CONSTRAINTS = {
  label: { minLength: 1, maxLength: 255 },
} as const satisfies { readonly [K in keyof StatusTag]?: FieldConstraints };

export const SUB_ORGANIZATION_ACCESS_CONSTRAINTS = {
  organization_ids: { maxItems: 400 },
} as const satisfies { readonly [K in keyof SubOrganizationAccess]?: FieldConstraints };

export const SUPPORT_CONSTRAINTS = {
  email: { pattern: /^[^@\s]+@[^@\s]+\.[^@\s]+$/u },
} as const satisfies { readonly [K in keyof Support]?: FieldConstraints };

export const SUPPORT_TICKET_CONTEXT_DEFAULTS = {
  kind: "support_ticket",
} satisfies Partial<SupportTicketContext>;

export const SUPPORT_TICKET_CONTEXT_PAYLOAD_DEFAULTS = {
  category: "",
  content: "",
  outcome: "",
  replaces: "",
  schema: "",
  subject: "",
  summary: "",
} satisfies Partial<SupportTicketContextPayload>;

export const SYNC_STATUS_CONSTRAINTS = {
  failed: { minimum: 0 },
  progress_percentage: { minimum: 0, maximum: 100 },
  queued: { minimum: 0 },
  running: { minimum: 0 },
  succeeded: { minimum: 0 },
  total: { minimum: 0 },
} as const satisfies { readonly [K in keyof SyncStatus]?: FieldConstraints };

export const TAG_CREATE_CONSTRAINTS = {
  description: { maxLength: 1024 },
  label: { minLength: 1, maxLength: 50 },
} as const satisfies { readonly [K in keyof TagCreate]?: FieldConstraints };

export const TAG_CREATE_DEFAULTS = {
  color: "color-1",
} satisfies Partial<TagCreate>;

export const TAG_ENRICHED_CONSTRAINTS = {
  label: { minLength: 1, maxLength: 255 },
} as const satisfies { readonly [K in keyof TagEnriched]?: FieldConstraints };

export const TAG_CONSTRAINTS = {
  description: { maxLength: 1024 },
  label: { minLength: 1, maxLength: 255 },
} as const satisfies { readonly [K in keyof Tag]?: FieldConstraints };

export const TAG_DEFAULTS = {
  object_count: 0,
} satisfies Partial<Tag>;

export const TAG_UPDATE_CONSTRAINTS = {
  description: { maxLength: 1024 },
  label: { minLength: 1, maxLength: 50 },
} as const satisfies { readonly [K in keyof TagUpdate]?: FieldConstraints };

export const THEME_CONSTRAINTS = {
  font_family: { pattern: /^[0-9a-zA-Z, -]{1,128}$/u },
  radius: { pattern: /^[0-9a-zA-Z.% ]{1,32}$/u },
} as const satisfies { readonly [K in keyof Theme]?: FieldConstraints };

export const TLD_BASE_DEFAULTS = {
  third_level_structure: [],
} satisfies Partial<TldBase>;

export const TLD_SPECIFICATION_DEFAULTS = {
  parking_enabled: false,
} satisfies Partial<TldSpecification>;

export const TM_ADDR_CONSTRAINTS = {
  cc: { minLength: 2, maxLength: 2 },
  street: { minItems: 1, maxItems: 3 },
} as const satisfies { readonly [K in keyof TmAddr]?: FieldConstraints };

export const TM_CLAIM_CONSTRAINTS = {
  holders: { minItems: 1 },
} as const satisfies { readonly [K in keyof TmClaim]?: FieldConstraints };

export const TM_COURT_CONSTRAINTS = {
  cc: { minLength: 2, maxLength: 2 },
} as const satisfies { readonly [K in keyof TmCourt]?: FieldConstraints };

export const TM_JUR_DESC_CONSTRAINTS = {
  jur_cc: { minLength: 2, maxLength: 2 },
} as const satisfies { readonly [K in keyof TmJurDesc]?: FieldConstraints };

export const TM_NOT_EXACT_MATCH_DEFAULTS = {
  intro: "This domain name label has previously been found to be used or registered abusively against the following trademarks according to the referenced decisions:",
} satisfies Partial<TmNotExactMatch>;

export const TRANSFER_POLICIES_BASE_CONSTRAINTS = {
  authinfo_max_length: { minimum: 1 },
  authinfo_min_length: { minimum: 1 },
  authinfo_validity_period: { pattern: /^\-?P?(\d+Y)?(\d+M)?(\d+D)?T?(\d+H)?(\d+M)?(\d+S)?$/ },
  transfer_renewal_period: { pattern: /^\-?P?(\d+Y)?(\d+M)?(\d+D)?T?(\d+H)?(\d+M)?(\d+S)?$/ },
  transfer_time: { pattern: /^\-?P?(\d+Y)?(\d+M)?(\d+D)?T?(\d+H)?(\d+M)?(\d+S)?$/ },
} as const satisfies { readonly [K in keyof TransferPoliciesBase]?: FieldConstraints };

export const TRANSFER_POLICIES_BASE_DEFAULTS = {
  authinfo_set_by_registrar: true,
  contacts_in_transfer_command: false,
  supported: true,
} satisfies Partial<TransferPoliciesBase>;

export const USER_CONSTRAINTS = {
  first_name: { minLength: 1, maxLength: 255 },
  last_name: { minLength: 1, maxLength: 255 },
  username: { minLength: 3, maxLength: 128, pattern: /^[a-zA-Z0-9\-+_@.]+$/u },
} as const satisfies { readonly [K in keyof User]?: FieldConstraints };

export const USER_DEFAULTS = {
  provisioned_by: "local",
} satisfies Partial<User>;

export const USER_AGREEMENT_ACCEPTANCE_CONSTRAINTS = {
  url: { minLength: 1, maxLength: 2083 },
} as const satisfies { readonly [K in keyof UserAgreementAcceptance]?: FieldConstraints };

export const USER_ATTRIBUTE_BASE_CONSTRAINTS = {
  key: { minLength: 1 },
} as const satisfies { readonly [K in keyof UserAttributeBase]?: FieldConstraints };

export const USER_ATTRIBUTE_CONSTRAINTS = {
  key: { minLength: 1 },
} as const satisfies { readonly [K in keyof UserAttribute]?: FieldConstraints };

export const USER_CREATE_CONSTRAINTS = {
  first_name: { minLength: 1, maxLength: 255 },
  last_name: { minLength: 1, maxLength: 255 },
  username: { minLength: 3, maxLength: 128, pattern: /^[a-zA-Z0-9\-+_@.]+$/u },
} as const satisfies { readonly [K in keyof UserCreate]?: FieldConstraints };

export const USER_PROFILE_CONSTRAINTS = {
  first_name: { minLength: 1, maxLength: 255 },
  last_name: { minLength: 1, maxLength: 255 },
  username: { minLength: 3, maxLength: 128, pattern: /^[a-zA-Z0-9\-+_@.]+$/u },
} as const satisfies { readonly [K in keyof UserProfile]?: FieldConstraints };

export const USER_PUBLIC_CONSTRAINTS = {
  first_name: { minLength: 1, maxLength: 255 },
  last_name: { minLength: 1, maxLength: 255 },
  username: { minLength: 3, maxLength: 128, pattern: /^[a-zA-Z0-9\-+_@.]+$/u },
} as const satisfies { readonly [K in keyof UserPublic]?: FieldConstraints };

export const USER_PUBLIC_WITH_ATTRIBUTES_CONSTRAINTS = {
  first_name: { minLength: 1, maxLength: 255 },
  last_name: { minLength: 1, maxLength: 255 },
  username: { minLength: 3, maxLength: 128, pattern: /^[a-zA-Z0-9\-+_@.]+$/u },
} as const satisfies { readonly [K in keyof UserPublicWithAttributes]?: FieldConstraints };

export const USER_PUBLIC_WITH_ROLE_CONSTRAINTS = {
  first_name: { minLength: 1, maxLength: 255 },
  last_name: { minLength: 1, maxLength: 255 },
  username: { minLength: 3, maxLength: 128, pattern: /^[a-zA-Z0-9\-+_@.]+$/u },
} as const satisfies { readonly [K in keyof UserPublicWithRole]?: FieldConstraints };

export const USER_TOKEN_DEFAULTS = {
  token_type: "Bearer",
} satisfies Partial<UserToken>;

export const USER_UPDATE_CONSTRAINTS = {
  first_name: { minLength: 1, maxLength: 255 },
  last_name: { minLength: 1, maxLength: 255 },
  username: { minLength: 1, maxLength: 255 },
} as const satisfies { readonly [K in keyof UserUpdate]?: FieldConstraints };

export const VANITY_NAMESERVER_DTO_CONSTRAINTS = {
  position: { minimum: 0 },
} as const satisfies { readonly [K in keyof VanityNameserverDTO]?: FieldConstraints };

export const VANITY_NAMESERVER_SET_CREATE_CONSTRAINTS = {
  hostnames: { minItems: 1, maxItems: 4 },
  name: { minLength: 1, maxLength: 255 },
  soa_rname: { minLength: 1, maxLength: 255 },
} as const satisfies { readonly [K in keyof VanityNameserverSetCreate]?: FieldConstraints };

export const WAITLIST_APPLY_REQUEST_CONSTRAINTS = {
  note: { minLength: 1, maxLength: 1000 },
} as const satisfies { readonly [K in keyof WaitlistApplyRequest]?: FieldConstraints };

export const WHITELABEL_BASE_CREATE_CONSTRAINTS = {
  label: { minLength: 1, maxLength: 63 },
} as const satisfies { readonly [K in keyof WhitelabelBaseCreate]?: FieldConstraints };

export const WHITELABEL_BRANDING_PATCH_CONSTRAINTS = {
  label: { minLength: 1, maxLength: 63 },
} as const satisfies { readonly [K in keyof WhitelabelBrandingPatch]?: FieldConstraints };

export const WHITELABEL_BRANDING_RECHECK_CONSTRAINTS = {
  auth_subdomain: { minLength: 1, maxLength: 255 },
  dashboard_subdomain: { minLength: 1, maxLength: 255 },
  hostname: { minLength: 1, maxLength: 255 },
} as const satisfies { readonly [K in keyof WhitelabelBrandingRecheck]?: FieldConstraints };

export const WHITELABEL_BRANDING_CONSTRAINTS = {
  auth_hostname: { minLength: 1, maxLength: 255 },
  base_auth_hostname: { minLength: 1, maxLength: 255 },
  base_hostname: { minLength: 1, maxLength: 255 },
  base_label: { minLength: 1, maxLength: 255 },
  hostname: { minLength: 1, maxLength: 255 },
  keycloak_client_id: { minLength: 1, maxLength: 255 },
  verification_domain: { minLength: 1, maxLength: 255 },
} as const satisfies { readonly [K in keyof WhitelabelBranding]?: FieldConstraints };

export const WHITELABEL_BRANDING_DEFAULTS = {
  enabled: true,
} satisfies Partial<WhitelabelBranding>;

export const WHITELABEL_PLUS_CREATE_CONSTRAINTS = {
  auth_subdomain: { minLength: 1, maxLength: 255 },
  dashboard_subdomain: { minLength: 1, maxLength: 255 },
  hostname: { minLength: 1, maxLength: 255 },
  label: { minLength: 1, maxLength: 63 },
} as const satisfies { readonly [K in keyof WhitelabelPlusCreate]?: FieldConstraints };

export const WHITELABEL_PLUS_CREATE_DEFAULTS = {
  create_zone: false,
} satisfies Partial<WhitelabelPlusCreate>;

export const WHITELABEL_UPGRADE_TO_PLUS_CONSTRAINTS = {
  auth_subdomain: { minLength: 1, maxLength: 255 },
  dashboard_subdomain: { minLength: 1, maxLength: 255 },
  hostname: { minLength: 1, maxLength: 255 },
} as const satisfies { readonly [K in keyof WhitelabelUpgradeToPlus]?: FieldConstraints };

export const WHITELABEL_UPGRADE_TO_PLUS_DEFAULTS = {
  create_zone: false,
} satisfies Partial<WhitelabelUpgradeToPlus>;

export const ZONES_CONTEXT_DEFAULTS = {
  kind: "zones",
} satisfies Partial<ZonesContext>;

export const ZONES_CONTEXT_CREATE_DEFAULTS = {
  kind: "zones",
} satisfies Partial<ZonesContextCreate>;

export const DOMAIN_AVAILABILITY_CHECK_DEFAULTS = {
  is_premium: false,
} satisfies Partial<DomainAvailabilityCheck>;
