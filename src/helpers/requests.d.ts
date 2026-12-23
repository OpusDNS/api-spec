import type { paths } from '../schema';
import type {
  Body_upload_whitelabel_asset_v1_whitelabel_branding_assets_post,
  BrandingDocument,
  BulkObjectCustomFieldChanges,
  BulkObjectTagChanges,
  ClaimsNoticesRequest,
  ContactAttestReq,
  ContactAttributeSetCreate,
  ContactAttributeSetUpdate,
  ContactCreate,
  ConversationCreateRequest,
  ConversationPatchRequest,
  CustomFieldCreate,
  CustomFieldUpdate,
  CustomRoleCreate,
  CustomRoleUpdate,
  DnsZoneCreate,
  DnsZoneRecordsPatchOps,
  DnsZoneRrsetsCreate,
  DnsZoneRrsetsPatchOps,
  DomainAvailabilityRequest,
  DomainCreate,
  DomainDnssecDataCreate,
  DomainForwardCreateRequest,
  DomainForwardPatchOps,
  DomainForwardSetCreateRequest,
  DomainForwardSetRequest,
  DomainPreRegistrationItemUpdate,
  DomainRegistrantChangeConfirmation,
  DomainRegistrantChangeRequest,
  DomainRenewRequest,
  DomainRestoreRequest,
  DomainTransferIn,
  DomainTransitRequest,
  DomainUpdate,
  DomainWithdrawRequest,
  EmailForwardAliasCreate,
  EmailForwardAliasUpdate,
  EmailForwardCreate,
  HostCreate,
  HostUpdate,
  IpRestrictionCreate,
  IpRestrictionUpdate,
  JobBatchRequest,
  MemoryFactCreateRequest,
  MemoryFactPatchRequest,
  MessageCreateRequest,
  NorIdDeclarationConfirmRequest,
  NorIdResellerDeclarationRequest,
  ObjectTagChanges,
  OrderCreate,
  OrganizationAttributeUpdate,
  OrganizationCreate,
  OrganizationUpdate,
  OutboundTransferRequest,
  OwnershipTransferRequest,
  ParkingSignupRequest,
  PreviewMailReq,
  PublicAuthRequestForm,
  PublicRoleAssignmentRequest,
  RegistrarCredentialSettingsUpdate,
  SetRenewalModeReq,
  SignupCreate,
  TagCreate,
  TagUpdate,
  UserCreate,
  UserUpdate,
  VanityNameserverSetCreate,
  VanityNsCheckPublicReq,
  WhitelabelBrandingPatch,
  WhitelabelUpgradeToPlus,
  ZoneVanitySetUpdate,
} from './schemas';

export type GET_AiConciergeContextsByContextId_Request = {
  parameters: paths['/v1/ai-concierge/contexts/{context_id}']['get']['parameters'];
};
export type GET_AiConciergeContextsByContextId_Request_Path = NonNullable<GET_AiConciergeContextsByContextId_Request['parameters']['path']>;

export type GET_AiConciergeConversations_Request = {
  parameters: paths['/v1/ai-concierge/conversations']['get']['parameters'];
};
export type GET_AiConciergeConversations_Request_Query = NonNullable<GET_AiConciergeConversations_Request['parameters']['query']>;

export type POST_AiConciergeConversations_Request = {
  requestBody: ConversationCreateRequest;
};
export type POST_AiConciergeConversations_Request_Body = POST_AiConciergeConversations_Request['requestBody'];

export type DELETE_AiConciergeConversationsByConversationId_Request = {
  parameters: paths['/v1/ai-concierge/conversations/{conversation_id}']['delete']['parameters'];
};
export type DELETE_AiConciergeConversationsByConversationId_Request_Path = NonNullable<DELETE_AiConciergeConversationsByConversationId_Request['parameters']['path']>;

export type GET_AiConciergeConversationsByConversationId_Request = {
  parameters: paths['/v1/ai-concierge/conversations/{conversation_id}']['get']['parameters'];
};
export type GET_AiConciergeConversationsByConversationId_Request_Path = NonNullable<GET_AiConciergeConversationsByConversationId_Request['parameters']['path']>;

export type PATCH_AiConciergeConversationsByConversationId_Request = {
  parameters: paths['/v1/ai-concierge/conversations/{conversation_id}']['patch']['parameters'];
  requestBody: ConversationPatchRequest;
};
export type PATCH_AiConciergeConversationsByConversationId_Request_Path = NonNullable<PATCH_AiConciergeConversationsByConversationId_Request['parameters']['path']>;
export type PATCH_AiConciergeConversationsByConversationId_Request_Body = PATCH_AiConciergeConversationsByConversationId_Request['requestBody'];

export type GET_AiConciergeConversationsByConversationIdContexts_Request = {
  parameters: paths['/v1/ai-concierge/conversations/{conversation_id}/contexts']['get']['parameters'];
};
export type GET_AiConciergeConversationsByConversationIdContexts_Request_Query = NonNullable<GET_AiConciergeConversationsByConversationIdContexts_Request['parameters']['query']>;
export type GET_AiConciergeConversationsByConversationIdContexts_Request_Path = NonNullable<GET_AiConciergeConversationsByConversationIdContexts_Request['parameters']['path']>;

export type POST_AiConciergeConversationsByConversationIdContexts_Request = {
  parameters: paths['/v1/ai-concierge/conversations/{conversation_id}/contexts']['post']['parameters'];
  requestBody: NonNullable<paths['/v1/ai-concierge/conversations/{conversation_id}/contexts']['post']['requestBody']>['content']['application/json'];
};
export type POST_AiConciergeConversationsByConversationIdContexts_Request_Path = NonNullable<POST_AiConciergeConversationsByConversationIdContexts_Request['parameters']['path']>;
export type POST_AiConciergeConversationsByConversationIdContexts_Request_Body = POST_AiConciergeConversationsByConversationIdContexts_Request['requestBody'];

export type GET_AiConciergeConversationsByConversationIdMessages_Request = {
  parameters: paths['/v1/ai-concierge/conversations/{conversation_id}/messages']['get']['parameters'];
};
export type GET_AiConciergeConversationsByConversationIdMessages_Request_Query = NonNullable<GET_AiConciergeConversationsByConversationIdMessages_Request['parameters']['query']>;
export type GET_AiConciergeConversationsByConversationIdMessages_Request_Path = NonNullable<GET_AiConciergeConversationsByConversationIdMessages_Request['parameters']['path']>;

export type POST_AiConciergeConversationsByConversationIdMessages_Request = {
  parameters: paths['/v1/ai-concierge/conversations/{conversation_id}/messages']['post']['parameters'];
  requestBody: MessageCreateRequest;
};
export type POST_AiConciergeConversationsByConversationIdMessages_Request_Path = NonNullable<POST_AiConciergeConversationsByConversationIdMessages_Request['parameters']['path']>;
export type POST_AiConciergeConversationsByConversationIdMessages_Request_Body = POST_AiConciergeConversationsByConversationIdMessages_Request['requestBody'];

export type GET_AiConciergeConversationsByConversationIdMessagesByMessageId_Request = {
  parameters: paths['/v1/ai-concierge/conversations/{conversation_id}/messages/{message_id}']['get']['parameters'];
};
export type GET_AiConciergeConversationsByConversationIdMessagesByMessageId_Request_Path = NonNullable<GET_AiConciergeConversationsByConversationIdMessagesByMessageId_Request['parameters']['path']>;

export type GET_AiConciergeMemoryFacts_Request = {
  parameters: paths['/v1/ai-concierge/memory/facts']['get']['parameters'];
};
export type GET_AiConciergeMemoryFacts_Request_Query = NonNullable<GET_AiConciergeMemoryFacts_Request['parameters']['query']>;

export type POST_AiConciergeMemoryFacts_Request = {
  requestBody: MemoryFactCreateRequest;
};
export type POST_AiConciergeMemoryFacts_Request_Body = POST_AiConciergeMemoryFacts_Request['requestBody'];

export type DELETE_AiConciergeMemoryFactsByFactId_Request = {
  parameters: paths['/v1/ai-concierge/memory/facts/{fact_id}']['delete']['parameters'];
};
export type DELETE_AiConciergeMemoryFactsByFactId_Request_Path = NonNullable<DELETE_AiConciergeMemoryFactsByFactId_Request['parameters']['path']>;

export type PATCH_AiConciergeMemoryFactsByFactId_Request = {
  parameters: paths['/v1/ai-concierge/memory/facts/{fact_id}']['patch']['parameters'];
  requestBody: MemoryFactPatchRequest;
};
export type PATCH_AiConciergeMemoryFactsByFactId_Request_Path = NonNullable<PATCH_AiConciergeMemoryFactsByFactId_Request['parameters']['path']>;
export type PATCH_AiConciergeMemoryFactsByFactId_Request_Body = PATCH_AiConciergeMemoryFactsByFactId_Request['requestBody'];

export type GET_ArchiveEmailForwardLogsAliasesByEmailForwardAliasId_Request = {
  parameters: paths['/v1/archive/email-forward-logs/aliases/{email_forward_alias_id}']['get']['parameters'];
};
export type GET_ArchiveEmailForwardLogsAliasesByEmailForwardAliasId_Request_Query = NonNullable<GET_ArchiveEmailForwardLogsAliasesByEmailForwardAliasId_Request['parameters']['query']>;
export type GET_ArchiveEmailForwardLogsAliasesByEmailForwardAliasId_Request_Path = NonNullable<GET_ArchiveEmailForwardLogsAliasesByEmailForwardAliasId_Request['parameters']['path']>;

export type GET_ArchiveEmailForwardLogsByEmailForwardId_Request = {
  parameters: paths['/v1/archive/email-forward-logs/{email_forward_id}']['get']['parameters'];
};
export type GET_ArchiveEmailForwardLogsByEmailForwardId_Request_Query = NonNullable<GET_ArchiveEmailForwardLogsByEmailForwardId_Request['parameters']['query']>;
export type GET_ArchiveEmailForwardLogsByEmailForwardId_Request_Path = NonNullable<GET_ArchiveEmailForwardLogsByEmailForwardId_Request['parameters']['path']>;

export type GET_ArchiveObjectLogs_Request = {
  parameters: paths['/v1/archive/object-logs']['get']['parameters'];
};
export type GET_ArchiveObjectLogs_Request_Query = NonNullable<GET_ArchiveObjectLogs_Request['parameters']['query']>;

export type GET_ArchiveObjectLogsByObjectId_Request = {
  parameters: paths['/v1/archive/object-logs/{object_id}']['get']['parameters'];
};
export type GET_ArchiveObjectLogsByObjectId_Request_Query = NonNullable<GET_ArchiveObjectLogsByObjectId_Request['parameters']['query']>;
export type GET_ArchiveObjectLogsByObjectId_Request_Path = NonNullable<GET_ArchiveObjectLogsByObjectId_Request['parameters']['path']>;

export type GET_ArchiveRequestHistory_Request = {
  parameters: paths['/v1/archive/request-history']['get']['parameters'];
};
export type GET_ArchiveRequestHistory_Request_Query = NonNullable<GET_ArchiveRequestHistory_Request['parameters']['query']>;

export type GET_AuthClientCredentialsIntrospect_Request = {
};

export type POST_AuthSignup_Request = {
  requestBody: SignupCreate;
};
export type POST_AuthSignup_Request_Body = POST_AuthSignup_Request['requestBody'];

export type POST_AuthToken_Request = {
  requestBody: PublicAuthRequestForm;
};
export type POST_AuthToken_Request_Body = POST_AuthToken_Request['requestBody'];

export type GET_Availability_Request = {
  parameters: paths['/v1/availability']['get']['parameters'];
};
export type GET_Availability_Request_Query = NonNullable<GET_Availability_Request['parameters']['query']>;

export type GET_AvailabilityStream_Request = {
  parameters: paths['/v1/availability/stream']['get']['parameters'];
};
export type GET_AvailabilityStream_Request_Query = NonNullable<GET_AvailabilityStream_Request['parameters']['query']>;

export type POST_AvailabilityStream_Request = {
  requestBody: DomainAvailabilityRequest;
};
export type POST_AvailabilityStream_Request_Body = POST_AvailabilityStream_Request['requestBody'];

export type GET_ConnectRegistrars_Request = {
  parameters: paths['/v1/connect/registrars']['get']['parameters'];
};
export type GET_ConnectRegistrars_Request_Query = NonNullable<GET_ConnectRegistrars_Request['parameters']['query']>;

export type POST_ConnectRegistrars_Request = {
  requestBody: NonNullable<paths['/v1/connect/registrars']['post']['requestBody']>['content']['application/json'];
};
export type POST_ConnectRegistrars_Request_Body = POST_ConnectRegistrars_Request['requestBody'];

export type DELETE_ConnectRegistrarsByRegistrarCredentialId_Request = {
  parameters: paths['/v1/connect/registrars/{registrar_credential_id}']['delete']['parameters'];
};
export type DELETE_ConnectRegistrarsByRegistrarCredentialId_Request_Path = NonNullable<DELETE_ConnectRegistrarsByRegistrarCredentialId_Request['parameters']['path']>;

export type GET_ConnectRegistrarsByRegistrarCredentialId_Request = {
  parameters: paths['/v1/connect/registrars/{registrar_credential_id}']['get']['parameters'];
};
export type GET_ConnectRegistrarsByRegistrarCredentialId_Request_Path = NonNullable<GET_ConnectRegistrarsByRegistrarCredentialId_Request['parameters']['path']>;

export type PATCH_ConnectRegistrarsByRegistrarCredentialId_Request = {
  parameters: paths['/v1/connect/registrars/{registrar_credential_id}']['patch']['parameters'];
  requestBody: RegistrarCredentialSettingsUpdate;
};
export type PATCH_ConnectRegistrarsByRegistrarCredentialId_Request_Path = NonNullable<PATCH_ConnectRegistrarsByRegistrarCredentialId_Request['parameters']['path']>;
export type PATCH_ConnectRegistrarsByRegistrarCredentialId_Request_Body = PATCH_ConnectRegistrarsByRegistrarCredentialId_Request['requestBody'];

export type PUT_ConnectRegistrarsByRegistrarCredentialId_Request = {
  parameters: paths['/v1/connect/registrars/{registrar_credential_id}']['put']['parameters'];
  requestBody: NonNullable<paths['/v1/connect/registrars/{registrar_credential_id}']['put']['requestBody']>['content']['application/json'];
};
export type PUT_ConnectRegistrarsByRegistrarCredentialId_Request_Path = NonNullable<PUT_ConnectRegistrarsByRegistrarCredentialId_Request['parameters']['path']>;
export type PUT_ConnectRegistrarsByRegistrarCredentialId_Request_Body = PUT_ConnectRegistrarsByRegistrarCredentialId_Request['requestBody'];

export type DELETE_ConnectRegistrarsByRegistrarCredentialIdSync_Request = {
  parameters: paths['/v1/connect/registrars/{registrar_credential_id}/sync']['delete']['parameters'];
};
export type DELETE_ConnectRegistrarsByRegistrarCredentialIdSync_Request_Path = NonNullable<DELETE_ConnectRegistrarsByRegistrarCredentialIdSync_Request['parameters']['path']>;

export type GET_ConnectRegistrarsByRegistrarCredentialIdSync_Request = {
  parameters: paths['/v1/connect/registrars/{registrar_credential_id}/sync']['get']['parameters'];
};
export type GET_ConnectRegistrarsByRegistrarCredentialIdSync_Request_Path = NonNullable<GET_ConnectRegistrarsByRegistrarCredentialIdSync_Request['parameters']['path']>;

export type POST_ConnectRegistrarsByRegistrarCredentialIdSync_Request = {
  parameters: paths['/v1/connect/registrars/{registrar_credential_id}/sync']['post']['parameters'];
};
export type POST_ConnectRegistrarsByRegistrarCredentialIdSync_Request_Path = NonNullable<POST_ConnectRegistrarsByRegistrarCredentialIdSync_Request['parameters']['path']>;

export type GET_ConnectRegistrarsByRegistrarCredentialIdSyncFailures_Request = {
  parameters: paths['/v1/connect/registrars/{registrar_credential_id}/sync/failures']['get']['parameters'];
};
export type GET_ConnectRegistrarsByRegistrarCredentialIdSyncFailures_Request_Query = NonNullable<GET_ConnectRegistrarsByRegistrarCredentialIdSyncFailures_Request['parameters']['query']>;
export type GET_ConnectRegistrarsByRegistrarCredentialIdSyncFailures_Request_Path = NonNullable<GET_ConnectRegistrarsByRegistrarCredentialIdSyncFailures_Request['parameters']['path']>;

export type GET_Contacts_Request = {
  parameters: paths['/v1/contacts']['get']['parameters'];
};
export type GET_Contacts_Request_Query = NonNullable<GET_Contacts_Request['parameters']['query']>;

export type POST_Contacts_Request = {
  requestBody: ContactCreate;
};
export type POST_Contacts_Request_Body = POST_Contacts_Request['requestBody'];

export type GET_ContactsAttributeSets_Request = {
  parameters: paths['/v1/contacts/attribute-sets']['get']['parameters'];
};
export type GET_ContactsAttributeSets_Request_Query = NonNullable<GET_ContactsAttributeSets_Request['parameters']['query']>;

export type POST_ContactsAttributeSets_Request = {
  requestBody: ContactAttributeSetCreate;
};
export type POST_ContactsAttributeSets_Request_Body = POST_ContactsAttributeSets_Request['requestBody'];

export type DELETE_ContactsAttributeSetsByContactAttributeSetId_Request = {
  parameters: paths['/v1/contacts/attribute-sets/{contact_attribute_set_id}']['delete']['parameters'];
};
export type DELETE_ContactsAttributeSetsByContactAttributeSetId_Request_Path = NonNullable<DELETE_ContactsAttributeSetsByContactAttributeSetId_Request['parameters']['path']>;

export type GET_ContactsAttributeSetsByContactAttributeSetId_Request = {
  parameters: paths['/v1/contacts/attribute-sets/{contact_attribute_set_id}']['get']['parameters'];
};
export type GET_ContactsAttributeSetsByContactAttributeSetId_Request_Path = NonNullable<GET_ContactsAttributeSetsByContactAttributeSetId_Request['parameters']['path']>;

export type PATCH_ContactsAttributeSetsByContactAttributeSetId_Request = {
  parameters: paths['/v1/contacts/attribute-sets/{contact_attribute_set_id}']['patch']['parameters'];
  requestBody: ContactAttributeSetUpdate;
};
export type PATCH_ContactsAttributeSetsByContactAttributeSetId_Request_Path = NonNullable<PATCH_ContactsAttributeSetsByContactAttributeSetId_Request['parameters']['path']>;
export type PATCH_ContactsAttributeSetsByContactAttributeSetId_Request_Body = PATCH_ContactsAttributeSetsByContactAttributeSetId_Request['requestBody'];

export type DELETE_ContactsByContactId_Request = {
  parameters: paths['/v1/contacts/{contact_id}']['delete']['parameters'];
};
export type DELETE_ContactsByContactId_Request_Path = NonNullable<DELETE_ContactsByContactId_Request['parameters']['path']>;

export type GET_ContactsByContactId_Request = {
  parameters: paths['/v1/contacts/{contact_id}']['get']['parameters'];
};
export type GET_ContactsByContactId_Request_Query = NonNullable<GET_ContactsByContactId_Request['parameters']['query']>;
export type GET_ContactsByContactId_Request_Path = NonNullable<GET_ContactsByContactId_Request['parameters']['path']>;

export type PATCH_ContactsByContactIdLinkByContactAttributeSetId_Request = {
  parameters: paths['/v1/contacts/{contact_id}/link/{contact_attribute_set_id}']['patch']['parameters'];
};
export type PATCH_ContactsByContactIdLinkByContactAttributeSetId_Request_Path = NonNullable<PATCH_ContactsByContactIdLinkByContactAttributeSetId_Request['parameters']['path']>;

export type DELETE_ContactsByContactIdVerification_Request = {
  parameters: paths['/v1/contacts/{contact_id}/verification']['delete']['parameters'];
};
export type DELETE_ContactsByContactIdVerification_Request_Path = NonNullable<DELETE_ContactsByContactIdVerification_Request['parameters']['path']>;

export type GET_ContactsByContactIdVerification_Request = {
  parameters: paths['/v1/contacts/{contact_id}/verification']['get']['parameters'];
};
export type GET_ContactsByContactIdVerification_Request_Path = NonNullable<GET_ContactsByContactIdVerification_Request['parameters']['path']>;

export type POST_ContactsByContactIdVerification_Request = {
  parameters: paths['/v1/contacts/{contact_id}/verification']['post']['parameters'];
};
export type POST_ContactsByContactIdVerification_Request_Query = NonNullable<POST_ContactsByContactIdVerification_Request['parameters']['query']>;
export type POST_ContactsByContactIdVerification_Request_Path = NonNullable<POST_ContactsByContactIdVerification_Request['parameters']['path']>;

export type PUT_ContactsByContactIdVerification_Request = {
  parameters: paths['/v1/contacts/{contact_id}/verification']['put']['parameters'];
};
export type PUT_ContactsByContactIdVerification_Request_Query = NonNullable<PUT_ContactsByContactIdVerification_Request['parameters']['query']>;
export type PUT_ContactsByContactIdVerification_Request_Path = NonNullable<PUT_ContactsByContactIdVerification_Request['parameters']['path']>;

export type GET_ContactsByContactIdVerificationCases_Request = {
  parameters: paths['/v1/contacts/{contact_id}/verification-cases']['get']['parameters'];
};
export type GET_ContactsByContactIdVerificationCases_Request_Query = NonNullable<GET_ContactsByContactIdVerificationCases_Request['parameters']['query']>;
export type GET_ContactsByContactIdVerificationCases_Request_Path = NonNullable<GET_ContactsByContactIdVerificationCases_Request['parameters']['path']>;

export type GET_ContactsByContactIdVerifications_Request = {
  parameters: paths['/v1/contacts/{contact_id}/verifications']['get']['parameters'];
};
export type GET_ContactsByContactIdVerifications_Request_Path = NonNullable<GET_ContactsByContactIdVerifications_Request['parameters']['path']>;

export type POST_ContactsByContactIdVerificationsAttest_Request = {
  parameters: paths['/v1/contacts/{contact_id}/verifications/attest']['post']['parameters'];
  requestBody: ContactAttestReq;
};
export type POST_ContactsByContactIdVerificationsAttest_Request_Path = NonNullable<POST_ContactsByContactIdVerificationsAttest_Request['parameters']['path']>;
export type POST_ContactsByContactIdVerificationsAttest_Request_Body = POST_ContactsByContactIdVerificationsAttest_Request['requestBody'];

export type GET_ContactsVerification_Request = {
  parameters: paths['/v1/contacts/verification']['get']['parameters'];
};
export type GET_ContactsVerification_Request_Query = NonNullable<GET_ContactsVerification_Request['parameters']['query']>;

export type PUT_ContactsVerification_Request = {
  parameters: paths['/v1/contacts/verification']['put']['parameters'];
};
export type PUT_ContactsVerification_Request_Query = NonNullable<PUT_ContactsVerification_Request['parameters']['query']>;

export type GET_ContactsVerify_Request = {
  parameters: paths['/v1/contacts/verify']['get']['parameters'];
};
export type GET_ContactsVerify_Request_Query = NonNullable<GET_ContactsVerify_Request['parameters']['query']>;

export type GET_CustomFields_Request = {
};

export type POST_CustomFields_Request = {
  requestBody: CustomFieldCreate;
};
export type POST_CustomFields_Request_Body = POST_CustomFields_Request['requestBody'];

export type DELETE_CustomFieldsByCustomFieldId_Request = {
  parameters: paths['/v1/custom-fields/{custom_field_id}']['delete']['parameters'];
};
export type DELETE_CustomFieldsByCustomFieldId_Request_Path = NonNullable<DELETE_CustomFieldsByCustomFieldId_Request['parameters']['path']>;

export type GET_CustomFieldsByCustomFieldId_Request = {
  parameters: paths['/v1/custom-fields/{custom_field_id}']['get']['parameters'];
};
export type GET_CustomFieldsByCustomFieldId_Request_Path = NonNullable<GET_CustomFieldsByCustomFieldId_Request['parameters']['path']>;

export type PATCH_CustomFieldsByCustomFieldId_Request = {
  parameters: paths['/v1/custom-fields/{custom_field_id}']['patch']['parameters'];
  requestBody: CustomFieldUpdate;
};
export type PATCH_CustomFieldsByCustomFieldId_Request_Path = NonNullable<PATCH_CustomFieldsByCustomFieldId_Request['parameters']['path']>;
export type PATCH_CustomFieldsByCustomFieldId_Request_Body = PATCH_CustomFieldsByCustomFieldId_Request['requestBody'];

export type POST_CustomFieldsObjects_Request = {
  requestBody: BulkObjectCustomFieldChanges;
};
export type POST_CustomFieldsObjects_Request_Body = POST_CustomFieldsObjects_Request['requestBody'];

export type GET_Dns_Request = {
  parameters: paths['/v1/dns']['get']['parameters'];
};
export type GET_Dns_Request_Query = NonNullable<GET_Dns_Request['parameters']['query']>;

export type POST_Dns_Request = {
  requestBody: DnsZoneCreate;
};
export type POST_Dns_Request_Body = POST_Dns_Request['requestBody'];

export type DELETE_DnsByZoneName_Request = {
  parameters: paths['/v1/dns/{zone_name}']['delete']['parameters'];
};
export type DELETE_DnsByZoneName_Request_Path = NonNullable<DELETE_DnsByZoneName_Request['parameters']['path']>;

export type GET_DnsByZoneName_Request = {
  parameters: paths['/v1/dns/{zone_name}']['get']['parameters'];
};
export type GET_DnsByZoneName_Request_Query = NonNullable<GET_DnsByZoneName_Request['parameters']['query']>;
export type GET_DnsByZoneName_Request_Path = NonNullable<GET_DnsByZoneName_Request['parameters']['path']>;

export type POST_DnsByZoneNameDnssecDisable_Request = {
  parameters: paths['/v1/dns/{zone_name}/dnssec/disable']['post']['parameters'];
};
export type POST_DnsByZoneNameDnssecDisable_Request_Path = NonNullable<POST_DnsByZoneNameDnssecDisable_Request['parameters']['path']>;

export type POST_DnsByZoneNameDnssecEnable_Request = {
  parameters: paths['/v1/dns/{zone_name}/dnssec/enable']['post']['parameters'];
};
export type POST_DnsByZoneNameDnssecEnable_Request_Path = NonNullable<POST_DnsByZoneNameDnssecEnable_Request['parameters']['path']>;

export type GET_DnsByZoneNameDomainForwards_Request = {
  parameters: paths['/v1/dns/{zone_name}/domain-forwards']['get']['parameters'];
};
export type GET_DnsByZoneNameDomainForwards_Request_Path = NonNullable<GET_DnsByZoneNameDomainForwards_Request['parameters']['path']>;

export type GET_DnsByZoneNameEmailForwards_Request = {
  parameters: paths['/v1/dns/{zone_name}/email-forwards']['get']['parameters'];
};
export type GET_DnsByZoneNameEmailForwards_Request_Path = NonNullable<GET_DnsByZoneNameEmailForwards_Request['parameters']['path']>;

export type PATCH_DnsByZoneNameRecords_Request = {
  parameters: paths['/v1/dns/{zone_name}/records']['patch']['parameters'];
  requestBody: DnsZoneRecordsPatchOps;
};
export type PATCH_DnsByZoneNameRecords_Request_Path = NonNullable<PATCH_DnsByZoneNameRecords_Request['parameters']['path']>;
export type PATCH_DnsByZoneNameRecords_Request_Body = PATCH_DnsByZoneNameRecords_Request['requestBody'];

export type PATCH_DnsByZoneNameRrsets_Request = {
  parameters: paths['/v1/dns/{zone_name}/rrsets']['patch']['parameters'];
  requestBody: DnsZoneRrsetsPatchOps;
};
export type PATCH_DnsByZoneNameRrsets_Request_Path = NonNullable<PATCH_DnsByZoneNameRrsets_Request['parameters']['path']>;
export type PATCH_DnsByZoneNameRrsets_Request_Body = PATCH_DnsByZoneNameRrsets_Request['requestBody'];

export type PUT_DnsByZoneNameRrsets_Request = {
  parameters: paths['/v1/dns/{zone_name}/rrsets']['put']['parameters'];
  requestBody: DnsZoneRrsetsCreate;
};
export type PUT_DnsByZoneNameRrsets_Request_Path = NonNullable<PUT_DnsByZoneNameRrsets_Request['parameters']['path']>;
export type PUT_DnsByZoneNameRrsets_Request_Body = PUT_DnsByZoneNameRrsets_Request['requestBody'];

export type GET_DnsByZoneNameStatistics_Request = {
  parameters: paths['/v1/dns/{zone_name}/statistics']['get']['parameters'];
};
export type GET_DnsByZoneNameStatistics_Request_Query = NonNullable<GET_DnsByZoneNameStatistics_Request['parameters']['query']>;
export type GET_DnsByZoneNameStatistics_Request_Path = NonNullable<GET_DnsByZoneNameStatistics_Request['parameters']['path']>;

export type GET_DnsByZoneNameStatisticsNxdomains_Request = {
  parameters: paths['/v1/dns/{zone_name}/statistics/nxdomains']['get']['parameters'];
};
export type GET_DnsByZoneNameStatisticsNxdomains_Request_Query = NonNullable<GET_DnsByZoneNameStatisticsNxdomains_Request['parameters']['query']>;
export type GET_DnsByZoneNameStatisticsNxdomains_Request_Path = NonNullable<GET_DnsByZoneNameStatisticsNxdomains_Request['parameters']['path']>;

export type PATCH_DnsByZoneNameVanitySet_Request = {
  parameters: paths['/v1/dns/{zone_name}/vanity-set']['patch']['parameters'];
  requestBody: ZoneVanitySetUpdate;
};
export type PATCH_DnsByZoneNameVanitySet_Request_Path = NonNullable<PATCH_DnsByZoneNameVanitySet_Request['parameters']['path']>;
export type PATCH_DnsByZoneNameVanitySet_Request_Body = PATCH_DnsByZoneNameVanitySet_Request['requestBody'];

export type GET_DnsDomainForwards_Request = {
  parameters: paths['/v1/dns/domain-forwards']['get']['parameters'];
};
export type GET_DnsDomainForwards_Request_Query = NonNullable<GET_DnsDomainForwards_Request['parameters']['query']>;

export type GET_DnsEmailForwards_Request = {
  parameters: paths['/v1/dns/email-forwards']['get']['parameters'];
};
export type GET_DnsEmailForwards_Request_Query = NonNullable<GET_DnsEmailForwards_Request['parameters']['query']>;

export type GET_DnsStatistics_Request = {
  parameters: paths['/v1/dns/statistics']['get']['parameters'];
};
export type GET_DnsStatistics_Request_Query = NonNullable<GET_DnsStatistics_Request['parameters']['query']>;

export type GET_DnsStatisticsInactiveZones_Request = {
  parameters: paths['/v1/dns/statistics/inactive-zones']['get']['parameters'];
};
export type GET_DnsStatisticsInactiveZones_Request_Query = NonNullable<GET_DnsStatisticsInactiveZones_Request['parameters']['query']>;

export type GET_DnsStatisticsMovers_Request = {
  parameters: paths['/v1/dns/statistics/movers']['get']['parameters'];
};
export type GET_DnsStatisticsMovers_Request_Query = NonNullable<GET_DnsStatisticsMovers_Request['parameters']['query']>;

export type GET_DnsStatisticsTopZones_Request = {
  parameters: paths['/v1/dns/statistics/top-zones']['get']['parameters'];
};
export type GET_DnsStatisticsTopZones_Request_Query = NonNullable<GET_DnsStatisticsTopZones_Request['parameters']['query']>;

export type GET_DnsSummary_Request = {
};

export type GET_DomainForwards_Request = {
  parameters: paths['/v1/domain-forwards']['get']['parameters'];
};
export type GET_DomainForwards_Request_Query = NonNullable<GET_DomainForwards_Request['parameters']['query']>;

export type PATCH_DomainForwards_Request = {
  requestBody: DomainForwardPatchOps;
};
export type PATCH_DomainForwards_Request_Body = PATCH_DomainForwards_Request['requestBody'];

export type POST_DomainForwards_Request = {
  requestBody: DomainForwardCreateRequest;
};
export type POST_DomainForwards_Request_Body = POST_DomainForwards_Request['requestBody'];

export type DELETE_DomainForwardsByHostname_Request = {
  parameters: paths['/v1/domain-forwards/{hostname}']['delete']['parameters'];
};
export type DELETE_DomainForwardsByHostname_Request_Path = NonNullable<DELETE_DomainForwardsByHostname_Request['parameters']['path']>;

export type GET_DomainForwardsByHostname_Request = {
  parameters: paths['/v1/domain-forwards/{hostname}']['get']['parameters'];
};
export type GET_DomainForwardsByHostname_Request_Path = NonNullable<GET_DomainForwardsByHostname_Request['parameters']['path']>;

export type POST_DomainForwardsByHostname_Request = {
  parameters: paths['/v1/domain-forwards/{hostname}']['post']['parameters'];
  requestBody: DomainForwardSetCreateRequest;
};
export type POST_DomainForwardsByHostname_Request_Path = NonNullable<POST_DomainForwardsByHostname_Request['parameters']['path']>;
export type POST_DomainForwardsByHostname_Request_Body = POST_DomainForwardsByHostname_Request['requestBody'];

export type DELETE_DomainForwardsByHostnameByProtocol_Request = {
  parameters: paths['/v1/domain-forwards/{hostname}/{protocol}']['delete']['parameters'];
};
export type DELETE_DomainForwardsByHostnameByProtocol_Request_Path = NonNullable<DELETE_DomainForwardsByHostnameByProtocol_Request['parameters']['path']>;

export type GET_DomainForwardsByHostnameByProtocol_Request = {
  parameters: paths['/v1/domain-forwards/{hostname}/{protocol}']['get']['parameters'];
};
export type GET_DomainForwardsByHostnameByProtocol_Request_Path = NonNullable<GET_DomainForwardsByHostnameByProtocol_Request['parameters']['path']>;

export type PUT_DomainForwardsByHostnameByProtocol_Request = {
  parameters: paths['/v1/domain-forwards/{hostname}/{protocol}']['put']['parameters'];
  requestBody: DomainForwardSetRequest;
};
export type PUT_DomainForwardsByHostnameByProtocol_Request_Path = NonNullable<PUT_DomainForwardsByHostnameByProtocol_Request['parameters']['path']>;
export type PUT_DomainForwardsByHostnameByProtocol_Request_Body = PUT_DomainForwardsByHostnameByProtocol_Request['requestBody'];

export type PATCH_DomainForwardsByHostnameDisable_Request = {
  parameters: paths['/v1/domain-forwards/{hostname}/disable']['patch']['parameters'];
};
export type PATCH_DomainForwardsByHostnameDisable_Request_Path = NonNullable<PATCH_DomainForwardsByHostnameDisable_Request['parameters']['path']>;

export type PATCH_DomainForwardsByHostnameEnable_Request = {
  parameters: paths['/v1/domain-forwards/{hostname}/enable']['patch']['parameters'];
};
export type PATCH_DomainForwardsByHostnameEnable_Request_Path = NonNullable<PATCH_DomainForwardsByHostnameEnable_Request['parameters']['path']>;

export type GET_DomainForwardsStatistics_Request = {
  parameters: paths['/v1/domain-forwards/statistics']['get']['parameters'];
};
export type GET_DomainForwardsStatistics_Request_Query = NonNullable<GET_DomainForwardsStatistics_Request['parameters']['query']>;

export type GET_DomainForwardsStatisticsMovers_Request = {
  parameters: paths['/v1/domain-forwards/statistics/movers']['get']['parameters'];
};
export type GET_DomainForwardsStatisticsMovers_Request_Query = NonNullable<GET_DomainForwardsStatisticsMovers_Request['parameters']['query']>;

export type GET_Domains_Request = {
  parameters: paths['/v1/domains']['get']['parameters'];
};
export type GET_Domains_Request_Query = NonNullable<GET_Domains_Request['parameters']['query']>;

export type POST_Domains_Request = {
  requestBody: DomainCreate;
};
export type POST_Domains_Request_Body = POST_Domains_Request['requestBody'];

export type DELETE_DomainsByDomainReference_Request = {
  parameters: paths['/v1/domains/{domain_reference}']['delete']['parameters'];
};
export type DELETE_DomainsByDomainReference_Request_Path = NonNullable<DELETE_DomainsByDomainReference_Request['parameters']['path']>;

export type GET_DomainsByDomainReference_Request = {
  parameters: paths['/v1/domains/{domain_reference}']['get']['parameters'];
};
export type GET_DomainsByDomainReference_Request_Query = NonNullable<GET_DomainsByDomainReference_Request['parameters']['query']>;
export type GET_DomainsByDomainReference_Request_Path = NonNullable<GET_DomainsByDomainReference_Request['parameters']['path']>;

export type PATCH_DomainsByDomainReference_Request = {
  parameters: paths['/v1/domains/{domain_reference}']['patch']['parameters'];
  requestBody: DomainUpdate;
};
export type PATCH_DomainsByDomainReference_Request_Path = NonNullable<PATCH_DomainsByDomainReference_Request['parameters']['path']>;
export type PATCH_DomainsByDomainReference_Request_Body = PATCH_DomainsByDomainReference_Request['requestBody'];

export type POST_DomainsByDomainReferenceAuthCode_Request = {
  parameters: paths['/v1/domains/{domain_reference}/auth-code']['post']['parameters'];
};
export type POST_DomainsByDomainReferenceAuthCode_Request_Path = NonNullable<POST_DomainsByDomainReferenceAuthCode_Request['parameters']['path']>;

export type DELETE_DomainsByDomainReferenceDnssec_Request = {
  parameters: paths['/v1/domains/{domain_reference}/dnssec']['delete']['parameters'];
};
export type DELETE_DomainsByDomainReferenceDnssec_Request_Path = NonNullable<DELETE_DomainsByDomainReferenceDnssec_Request['parameters']['path']>;

export type GET_DomainsByDomainReferenceDnssec_Request = {
  parameters: paths['/v1/domains/{domain_reference}/dnssec']['get']['parameters'];
};
export type GET_DomainsByDomainReferenceDnssec_Request_Path = NonNullable<GET_DomainsByDomainReferenceDnssec_Request['parameters']['path']>;

export type PUT_DomainsByDomainReferenceDnssec_Request = {
  parameters: paths['/v1/domains/{domain_reference}/dnssec']['put']['parameters'];
  requestBody: DomainDnssecDataCreate[];
};
export type PUT_DomainsByDomainReferenceDnssec_Request_Path = NonNullable<PUT_DomainsByDomainReferenceDnssec_Request['parameters']['path']>;
export type PUT_DomainsByDomainReferenceDnssec_Request_Body = PUT_DomainsByDomainReferenceDnssec_Request['requestBody'];

export type POST_DomainsByDomainReferenceDnssecDisable_Request = {
  parameters: paths['/v1/domains/{domain_reference}/dnssec/disable']['post']['parameters'];
};
export type POST_DomainsByDomainReferenceDnssecDisable_Request_Path = NonNullable<POST_DomainsByDomainReferenceDnssecDisable_Request['parameters']['path']>;

export type POST_DomainsByDomainReferenceDnssecEnable_Request = {
  parameters: paths['/v1/domains/{domain_reference}/dnssec/enable']['post']['parameters'];
};
export type POST_DomainsByDomainReferenceDnssecEnable_Request_Path = NonNullable<POST_DomainsByDomainReferenceDnssecEnable_Request['parameters']['path']>;

export type DELETE_DomainsByDomainReferenceRegistrantChange_Request = {
  parameters: paths['/v1/domains/{domain_reference}/registrant-change']['delete']['parameters'];
};
export type DELETE_DomainsByDomainReferenceRegistrantChange_Request_Path = NonNullable<DELETE_DomainsByDomainReferenceRegistrantChange_Request['parameters']['path']>;

export type GET_DomainsByDomainReferenceRegistrantChange_Request = {
  parameters: paths['/v1/domains/{domain_reference}/registrant-change']['get']['parameters'];
};
export type GET_DomainsByDomainReferenceRegistrantChange_Request_Path = NonNullable<GET_DomainsByDomainReferenceRegistrantChange_Request['parameters']['path']>;

export type POST_DomainsByDomainReferenceRegistrantChange_Request = {
  parameters: paths['/v1/domains/{domain_reference}/registrant-change']['post']['parameters'];
  requestBody: DomainRegistrantChangeRequest;
};
export type POST_DomainsByDomainReferenceRegistrantChange_Request_Path = NonNullable<POST_DomainsByDomainReferenceRegistrantChange_Request['parameters']['path']>;
export type POST_DomainsByDomainReferenceRegistrantChange_Request_Body = POST_DomainsByDomainReferenceRegistrantChange_Request['requestBody'];

export type POST_DomainsByDomainReferenceRegistrantChangeConfirm_Request = {
  parameters: paths['/v1/domains/{domain_reference}/registrant-change/confirm']['post']['parameters'];
  requestBody: DomainRegistrantChangeConfirmation;
};
export type POST_DomainsByDomainReferenceRegistrantChangeConfirm_Request_Path = NonNullable<POST_DomainsByDomainReferenceRegistrantChangeConfirm_Request['parameters']['path']>;
export type POST_DomainsByDomainReferenceRegistrantChangeConfirm_Request_Body = POST_DomainsByDomainReferenceRegistrantChangeConfirm_Request['requestBody'];

export type GET_DomainsByDomainReferenceRegistrantChanges_Request = {
  parameters: paths['/v1/domains/{domain_reference}/registrant-changes']['get']['parameters'];
};
export type GET_DomainsByDomainReferenceRegistrantChanges_Request_Query = NonNullable<GET_DomainsByDomainReferenceRegistrantChanges_Request['parameters']['query']>;
export type GET_DomainsByDomainReferenceRegistrantChanges_Request_Path = NonNullable<GET_DomainsByDomainReferenceRegistrantChanges_Request['parameters']['path']>;

export type POST_DomainsByDomainReferenceRenew_Request = {
  parameters: paths['/v1/domains/{domain_reference}/renew']['post']['parameters'];
  requestBody: DomainRenewRequest;
};
export type POST_DomainsByDomainReferenceRenew_Request_Path = NonNullable<POST_DomainsByDomainReferenceRenew_Request['parameters']['path']>;
export type POST_DomainsByDomainReferenceRenew_Request_Body = POST_DomainsByDomainReferenceRenew_Request['requestBody'];

export type POST_DomainsByDomainReferenceRestore_Request = {
  parameters: paths['/v1/domains/{domain_reference}/restore']['post']['parameters'];
  requestBody: DomainRestoreRequest;
};
export type POST_DomainsByDomainReferenceRestore_Request_Path = NonNullable<POST_DomainsByDomainReferenceRestore_Request['parameters']['path']>;
export type POST_DomainsByDomainReferenceRestore_Request_Body = POST_DomainsByDomainReferenceRestore_Request['requestBody'];

export type DELETE_DomainsByDomainReferenceTransfer_Request = {
  parameters: paths['/v1/domains/{domain_reference}/transfer']['delete']['parameters'];
};
export type DELETE_DomainsByDomainReferenceTransfer_Request_Path = NonNullable<DELETE_DomainsByDomainReferenceTransfer_Request['parameters']['path']>;

export type POST_DomainsByDomainReferenceTransferOutbound_Request = {
  parameters: paths['/v1/domains/{domain_reference}/transfer/outbound']['post']['parameters'];
  requestBody: OutboundTransferRequest;
};
export type POST_DomainsByDomainReferenceTransferOutbound_Request_Path = NonNullable<POST_DomainsByDomainReferenceTransferOutbound_Request['parameters']['path']>;
export type POST_DomainsByDomainReferenceTransferOutbound_Request_Body = POST_DomainsByDomainReferenceTransferOutbound_Request['requestBody'];

export type GET_DomainsByDomainReferenceVerifications_Request = {
  parameters: paths['/v1/domains/{domain_reference}/verifications']['get']['parameters'];
};
export type GET_DomainsByDomainReferenceVerifications_Request_Query = NonNullable<GET_DomainsByDomainReferenceVerifications_Request['parameters']['query']>;
export type GET_DomainsByDomainReferenceVerifications_Request_Path = NonNullable<GET_DomainsByDomainReferenceVerifications_Request['parameters']['path']>;

export type POST_DomainsByDomainReferenceVerificationsByVerificationIdResend_Request = {
  parameters: paths['/v1/domains/{domain_reference}/verifications/{verification_id}/resend']['post']['parameters'];
};
export type POST_DomainsByDomainReferenceVerificationsByVerificationIdResend_Request_Path = NonNullable<POST_DomainsByDomainReferenceVerificationsByVerificationIdResend_Request['parameters']['path']>;

export type GET_DomainsCheck_Request = {
  parameters: paths['/v1/domains/check']['get']['parameters'];
};
export type GET_DomainsCheck_Request_Query = NonNullable<GET_DomainsCheck_Request['parameters']['query']>;

export type POST_DomainsClaimsNotices_Request = {
  requestBody: ClaimsNoticesRequest;
};
export type POST_DomainsClaimsNotices_Request_Body = POST_DomainsClaimsNotices_Request['requestBody'];

export type GET_DomainSearchSuggest_Request = {
  parameters: paths['/v1/domain-search/suggest']['get']['parameters'];
};
export type GET_DomainSearchSuggest_Request_Query = NonNullable<GET_DomainSearchSuggest_Request['parameters']['query']>;

export type GET_DomainsStatistics_Request = {
  parameters: paths['/v1/domains/statistics']['get']['parameters'];
};
export type GET_DomainsStatistics_Request_Query = NonNullable<GET_DomainsStatistics_Request['parameters']['query']>;

export type GET_DomainsSummary_Request = {
  parameters: paths['/v1/domains/summary']['get']['parameters'];
};
export type GET_DomainsSummary_Request_Query = NonNullable<GET_DomainsSummary_Request['parameters']['query']>;

export type POST_DomainsTldSpecificAtByDomainReferenceWithdraw_Request = {
  parameters: paths['/v1/domains/tld-specific/at/{domain_reference}/withdraw']['post']['parameters'];
  requestBody: DomainWithdrawRequest;
};
export type POST_DomainsTldSpecificAtByDomainReferenceWithdraw_Request_Path = NonNullable<POST_DomainsTldSpecificAtByDomainReferenceWithdraw_Request['parameters']['path']>;
export type POST_DomainsTldSpecificAtByDomainReferenceWithdraw_Request_Body = POST_DomainsTldSpecificAtByDomainReferenceWithdraw_Request['requestBody'];

export type POST_DomainsTldSpecificBeByDomainReferenceAuthCodeRequest_Request = {
  parameters: paths['/v1/domains/tld-specific/be/{domain_reference}/auth_code/request']['post']['parameters'];
};
export type POST_DomainsTldSpecificBeByDomainReferenceAuthCodeRequest_Request_Path = NonNullable<POST_DomainsTldSpecificBeByDomainReferenceAuthCodeRequest_Request['parameters']['path']>;

export type POST_DomainsTldSpecificCymruByDomainReferenceAuthCodeRequest_Request = {
  parameters: paths['/v1/domains/tld-specific/cymru/{domain_reference}/auth_code/request']['post']['parameters'];
};
export type POST_DomainsTldSpecificCymruByDomainReferenceAuthCodeRequest_Request_Path = NonNullable<POST_DomainsTldSpecificCymruByDomainReferenceAuthCodeRequest_Request['parameters']['path']>;

export type POST_DomainsTldSpecificCzByDomainReferenceAuthCodeRequest_Request = {
  parameters: paths['/v1/domains/tld-specific/cz/{domain_reference}/auth_code/request']['post']['parameters'];
};
export type POST_DomainsTldSpecificCzByDomainReferenceAuthCodeRequest_Request_Path = NonNullable<POST_DomainsTldSpecificCzByDomainReferenceAuthCodeRequest_Request['parameters']['path']>;

export type POST_DomainsTldSpecificDeByDomainNameAuthinfo2_Request = {
  parameters: paths['/v1/domains/tld-specific/de/{domain_name}/authinfo2']['post']['parameters'];
};
export type POST_DomainsTldSpecificDeByDomainNameAuthinfo2_Request_Path = NonNullable<POST_DomainsTldSpecificDeByDomainNameAuthinfo2_Request['parameters']['path']>;

export type POST_DomainsTldSpecificDeByDomainReferenceTransit_Request = {
  parameters: paths['/v1/domains/tld-specific/de/{domain_reference}/transit']['post']['parameters'];
  requestBody: DomainTransitRequest;
};
export type POST_DomainsTldSpecificDeByDomainReferenceTransit_Request_Path = NonNullable<POST_DomainsTldSpecificDeByDomainReferenceTransit_Request['parameters']['path']>;
export type POST_DomainsTldSpecificDeByDomainReferenceTransit_Request_Body = POST_DomainsTldSpecificDeByDomainReferenceTransit_Request['requestBody'];

export type POST_DomainsTldSpecificDkByDomainReferenceAuthCodeRequest_Request = {
  parameters: paths['/v1/domains/tld-specific/dk/{domain_reference}/auth_code/request']['post']['parameters'];
};
export type POST_DomainsTldSpecificDkByDomainReferenceAuthCodeRequest_Request_Path = NonNullable<POST_DomainsTldSpecificDkByDomainReferenceAuthCodeRequest_Request['parameters']['path']>;

export type POST_DomainsTldSpecificEuByDomainReferenceAuthCodeRequest_Request = {
  parameters: paths['/v1/domains/tld-specific/eu/{domain_reference}/auth_code/request']['post']['parameters'];
};
export type POST_DomainsTldSpecificEuByDomainReferenceAuthCodeRequest_Request_Path = NonNullable<POST_DomainsTldSpecificEuByDomainReferenceAuthCodeRequest_Request['parameters']['path']>;

export type POST_DomainsTldSpecificLtByDomainReferenceAuthCodeRequest_Request = {
  parameters: paths['/v1/domains/tld-specific/lt/{domain_reference}/auth_code/request']['post']['parameters'];
};
export type POST_DomainsTldSpecificLtByDomainReferenceAuthCodeRequest_Request_Path = NonNullable<POST_DomainsTldSpecificLtByDomainReferenceAuthCodeRequest_Request['parameters']['path']>;

export type GET_DomainsTldSpecificNoApplicantDeclaration_Request = {
  parameters: paths['/v1/domains/tld-specific/no/applicant-declaration']['get']['parameters'];
};
export type GET_DomainsTldSpecificNoApplicantDeclaration_Request_Query = NonNullable<GET_DomainsTldSpecificNoApplicantDeclaration_Request['parameters']['query']>;

export type PUT_DomainsTldSpecificNoApplicantDeclaration_Request = {
  parameters: paths['/v1/domains/tld-specific/no/applicant-declaration']['put']['parameters'];
  requestBody: NorIdDeclarationConfirmRequest;
};
export type PUT_DomainsTldSpecificNoApplicantDeclaration_Request_Query = NonNullable<PUT_DomainsTldSpecificNoApplicantDeclaration_Request['parameters']['query']>;
export type PUT_DomainsTldSpecificNoApplicantDeclaration_Request_Body = PUT_DomainsTldSpecificNoApplicantDeclaration_Request['requestBody'];

export type POST_DomainsTldSpecificNoByDomainReferenceApplicantDeclaration_Request = {
  parameters: paths['/v1/domains/tld-specific/no/{domain_reference}/applicant-declaration']['post']['parameters'];
  requestBody: NorIdResellerDeclarationRequest;
};
export type POST_DomainsTldSpecificNoByDomainReferenceApplicantDeclaration_Request_Path = NonNullable<POST_DomainsTldSpecificNoByDomainReferenceApplicantDeclaration_Request['parameters']['path']>;
export type POST_DomainsTldSpecificNoByDomainReferenceApplicantDeclaration_Request_Body = POST_DomainsTldSpecificNoByDomainReferenceApplicantDeclaration_Request['requestBody'];

export type POST_DomainsTldSpecificNoByDomainReferenceResendDeclarationEmail_Request = {
  parameters: paths['/v1/domains/tld-specific/no/{domain_reference}/resend-declaration-email']['post']['parameters'];
};
export type POST_DomainsTldSpecificNoByDomainReferenceResendDeclarationEmail_Request_Path = NonNullable<POST_DomainsTldSpecificNoByDomainReferenceResendDeclarationEmail_Request['parameters']['path']>;

export type POST_DomainsTldSpecificNuByDomainReferenceAuthCodeRequest_Request = {
  parameters: paths['/v1/domains/tld-specific/nu/{domain_reference}/auth_code/request']['post']['parameters'];
};
export type POST_DomainsTldSpecificNuByDomainReferenceAuthCodeRequest_Request_Path = NonNullable<POST_DomainsTldSpecificNuByDomainReferenceAuthCodeRequest_Request['parameters']['path']>;

export type POST_DomainsTldSpecificSeByDomainReferenceAuthCodeRequest_Request = {
  parameters: paths['/v1/domains/tld-specific/se/{domain_reference}/auth_code/request']['post']['parameters'];
};
export type POST_DomainsTldSpecificSeByDomainReferenceAuthCodeRequest_Request_Path = NonNullable<POST_DomainsTldSpecificSeByDomainReferenceAuthCodeRequest_Request['parameters']['path']>;

export type POST_DomainsTldSpecificWalesByDomainReferenceAuthCodeRequest_Request = {
  parameters: paths['/v1/domains/tld-specific/wales/{domain_reference}/auth_code/request']['post']['parameters'];
};
export type POST_DomainsTldSpecificWalesByDomainReferenceAuthCodeRequest_Request_Path = NonNullable<POST_DomainsTldSpecificWalesByDomainReferenceAuthCodeRequest_Request['parameters']['path']>;

export type POST_DomainsTransfer_Request = {
  requestBody: DomainTransferIn;
};
export type POST_DomainsTransfer_Request_Body = POST_DomainsTransfer_Request['requestBody'];

export type GET_EmailForwards_Request = {
  parameters: paths['/v1/email-forwards']['get']['parameters'];
};
export type GET_EmailForwards_Request_Query = NonNullable<GET_EmailForwards_Request['parameters']['query']>;

export type POST_EmailForwards_Request = {
  requestBody: EmailForwardCreate;
};
export type POST_EmailForwards_Request_Body = POST_EmailForwards_Request['requestBody'];

export type DELETE_EmailForwardsByEmailForwardId_Request = {
  parameters: paths['/v1/email-forwards/{email_forward_id}']['delete']['parameters'];
};
export type DELETE_EmailForwardsByEmailForwardId_Request_Path = NonNullable<DELETE_EmailForwardsByEmailForwardId_Request['parameters']['path']>;

export type GET_EmailForwardsByEmailForwardId_Request = {
  parameters: paths['/v1/email-forwards/{email_forward_id}']['get']['parameters'];
};
export type GET_EmailForwardsByEmailForwardId_Request_Path = NonNullable<GET_EmailForwardsByEmailForwardId_Request['parameters']['path']>;

export type POST_EmailForwardsByEmailForwardIdAliases_Request = {
  parameters: paths['/v1/email-forwards/{email_forward_id}/aliases']['post']['parameters'];
  requestBody: EmailForwardAliasCreate;
};
export type POST_EmailForwardsByEmailForwardIdAliases_Request_Path = NonNullable<POST_EmailForwardsByEmailForwardIdAliases_Request['parameters']['path']>;
export type POST_EmailForwardsByEmailForwardIdAliases_Request_Body = POST_EmailForwardsByEmailForwardIdAliases_Request['requestBody'];

export type DELETE_EmailForwardsByEmailForwardIdAliasesByAliasId_Request = {
  parameters: paths['/v1/email-forwards/{email_forward_id}/aliases/{alias_id}']['delete']['parameters'];
};
export type DELETE_EmailForwardsByEmailForwardIdAliasesByAliasId_Request_Path = NonNullable<DELETE_EmailForwardsByEmailForwardIdAliasesByAliasId_Request['parameters']['path']>;

export type PUT_EmailForwardsByEmailForwardIdAliasesByAliasId_Request = {
  parameters: paths['/v1/email-forwards/{email_forward_id}/aliases/{alias_id}']['put']['parameters'];
  requestBody: EmailForwardAliasUpdate;
};
export type PUT_EmailForwardsByEmailForwardIdAliasesByAliasId_Request_Path = NonNullable<PUT_EmailForwardsByEmailForwardIdAliasesByAliasId_Request['parameters']['path']>;
export type PUT_EmailForwardsByEmailForwardIdAliasesByAliasId_Request_Body = PUT_EmailForwardsByEmailForwardIdAliasesByAliasId_Request['requestBody'];

export type PATCH_EmailForwardsByEmailForwardIdDisable_Request = {
  parameters: paths['/v1/email-forwards/{email_forward_id}/disable']['patch']['parameters'];
};
export type PATCH_EmailForwardsByEmailForwardIdDisable_Request_Path = NonNullable<PATCH_EmailForwardsByEmailForwardIdDisable_Request['parameters']['path']>;

export type PATCH_EmailForwardsByEmailForwardIdEnable_Request = {
  parameters: paths['/v1/email-forwards/{email_forward_id}/enable']['patch']['parameters'];
};
export type PATCH_EmailForwardsByEmailForwardIdEnable_Request_Path = NonNullable<PATCH_EmailForwardsByEmailForwardIdEnable_Request['parameters']['path']>;

export type GET_EmailForwardsByEmailForwardIdMetrics_Request = {
  parameters: paths['/v1/email-forwards/{email_forward_id}/metrics']['get']['parameters'];
};
export type GET_EmailForwardsByEmailForwardIdMetrics_Request_Query = NonNullable<GET_EmailForwardsByEmailForwardIdMetrics_Request['parameters']['query']>;
export type GET_EmailForwardsByEmailForwardIdMetrics_Request_Path = NonNullable<GET_EmailForwardsByEmailForwardIdMetrics_Request['parameters']['path']>;

export type GET_Events_Request = {
  parameters: paths['/v1/events']['get']['parameters'];
};
export type GET_Events_Request_Query = NonNullable<GET_Events_Request['parameters']['query']>;

export type GET_EventsByEventId_Request = {
  parameters: paths['/v1/events/{event_id}']['get']['parameters'];
};
export type GET_EventsByEventId_Request_Path = NonNullable<GET_EventsByEventId_Request['parameters']['path']>;

export type PATCH_EventsByEventId_Request = {
  parameters: paths['/v1/events/{event_id}']['patch']['parameters'];
};
export type PATCH_EventsByEventId_Request_Path = NonNullable<PATCH_EventsByEventId_Request['parameters']['path']>;

export type POST_Hosts_Request = {
  requestBody: HostCreate;
};
export type POST_Hosts_Request_Body = POST_Hosts_Request['requestBody'];

export type DELETE_HostsByHostReference_Request = {
  parameters: paths['/v1/hosts/{host_reference}']['delete']['parameters'];
};
export type DELETE_HostsByHostReference_Request_Path = NonNullable<DELETE_HostsByHostReference_Request['parameters']['path']>;

export type GET_HostsByHostReference_Request = {
  parameters: paths['/v1/hosts/{host_reference}']['get']['parameters'];
};
export type GET_HostsByHostReference_Request_Path = NonNullable<GET_HostsByHostReference_Request['parameters']['path']>;

export type PUT_HostsByHostReference_Request = {
  parameters: paths['/v1/hosts/{host_reference}']['put']['parameters'];
  requestBody: HostUpdate;
};
export type PUT_HostsByHostReference_Request_Path = NonNullable<PUT_HostsByHostReference_Request['parameters']['path']>;
export type PUT_HostsByHostReference_Request_Body = PUT_HostsByHostReference_Request['requestBody'];

export type DELETE_JobByJobId_Request = {
  parameters: paths['/v1/job/{job_id}']['delete']['parameters'];
};
export type DELETE_JobByJobId_Request_Path = NonNullable<DELETE_JobByJobId_Request['parameters']['path']>;

export type GET_JobByJobId_Request = {
  parameters: paths['/v1/job/{job_id}']['get']['parameters'];
};
export type GET_JobByJobId_Request_Path = NonNullable<GET_JobByJobId_Request['parameters']['path']>;

export type POST_JobByJobIdPause_Request = {
  parameters: paths['/v1/job/{job_id}/pause']['post']['parameters'];
};
export type POST_JobByJobIdPause_Request_Path = NonNullable<POST_JobByJobIdPause_Request['parameters']['path']>;

export type POST_JobByJobIdResume_Request = {
  parameters: paths['/v1/job/{job_id}/resume']['post']['parameters'];
};
export type POST_JobByJobIdResume_Request_Path = NonNullable<POST_JobByJobIdResume_Request['parameters']['path']>;

export type POST_JobByJobIdRetry_Request = {
  parameters: paths['/v1/job/{job_id}/retry']['post']['parameters'];
};
export type POST_JobByJobIdRetry_Request_Path = NonNullable<POST_JobByJobIdRetry_Request['parameters']['path']>;

export type GET_Jobs_Request = {
  parameters: paths['/v1/jobs']['get']['parameters'];
};
export type GET_Jobs_Request_Query = NonNullable<GET_Jobs_Request['parameters']['query']>;

export type POST_Jobs_Request = {
  requestBody: JobBatchRequest;
};
export type POST_Jobs_Request_Body = POST_Jobs_Request['requestBody'];

export type DELETE_JobsByBatchId_Request = {
  parameters: paths['/v1/jobs/{batch_id}']['delete']['parameters'];
};
export type DELETE_JobsByBatchId_Request_Path = NonNullable<DELETE_JobsByBatchId_Request['parameters']['path']>;

export type GET_JobsByBatchId_Request = {
  parameters: paths['/v1/jobs/{batch_id}']['get']['parameters'];
};
export type GET_JobsByBatchId_Request_Path = NonNullable<GET_JobsByBatchId_Request['parameters']['path']>;

export type GET_JobsByBatchIdJobs_Request = {
  parameters: paths['/v1/jobs/{batch_id}/jobs']['get']['parameters'];
};
export type GET_JobsByBatchIdJobs_Request_Query = NonNullable<GET_JobsByBatchIdJobs_Request['parameters']['query']>;
export type GET_JobsByBatchIdJobs_Request_Path = NonNullable<GET_JobsByBatchIdJobs_Request['parameters']['path']>;

export type POST_JobsByBatchIdPause_Request = {
  parameters: paths['/v1/jobs/{batch_id}/pause']['post']['parameters'];
};
export type POST_JobsByBatchIdPause_Request_Path = NonNullable<POST_JobsByBatchIdPause_Request['parameters']['path']>;

export type POST_JobsByBatchIdResume_Request = {
  parameters: paths['/v1/jobs/{batch_id}/resume']['post']['parameters'];
};
export type POST_JobsByBatchIdResume_Request_Path = NonNullable<POST_JobsByBatchIdResume_Request['parameters']['path']>;

export type POST_JobsByBatchIdRetry_Request = {
  parameters: paths['/v1/jobs/{batch_id}/retry']['post']['parameters'];
};
export type POST_JobsByBatchIdRetry_Request_Query = NonNullable<POST_JobsByBatchIdRetry_Request['parameters']['query']>;
export type POST_JobsByBatchIdRetry_Request_Path = NonNullable<POST_JobsByBatchIdRetry_Request['parameters']['path']>;

export type GET_Orders_Request = {
  parameters: paths['/v1/orders']['get']['parameters'];
};
export type GET_Orders_Request_Query = NonNullable<GET_Orders_Request['parameters']['query']>;

export type POST_Orders_Request = {
  requestBody: OrderCreate;
};
export type POST_Orders_Request_Body = POST_Orders_Request['requestBody'];

export type DELETE_OrdersByOrderId_Request = {
  parameters: paths['/v1/orders/{order_id}']['delete']['parameters'];
};
export type DELETE_OrdersByOrderId_Request_Path = NonNullable<DELETE_OrdersByOrderId_Request['parameters']['path']>;

export type GET_OrdersByOrderId_Request = {
  parameters: paths['/v1/orders/{order_id}']['get']['parameters'];
};
export type GET_OrdersByOrderId_Request_Path = NonNullable<GET_OrdersByOrderId_Request['parameters']['path']>;

export type DELETE_OrdersByOrderIdItemsByItemId_Request = {
  parameters: paths['/v1/orders/{order_id}/items/{item_id}']['delete']['parameters'];
};
export type DELETE_OrdersByOrderIdItemsByItemId_Request_Path = NonNullable<DELETE_OrdersByOrderIdItemsByItemId_Request['parameters']['path']>;

export type PATCH_OrdersByOrderIdItemsByItemId_Request = {
  parameters: paths['/v1/orders/{order_id}/items/{item_id}']['patch']['parameters'];
  requestBody: DomainPreRegistrationItemUpdate;
};
export type PATCH_OrdersByOrderIdItemsByItemId_Request_Path = NonNullable<PATCH_OrdersByOrderIdItemsByItemId_Request['parameters']['path']>;
export type PATCH_OrdersByOrderIdItemsByItemId_Request_Body = PATCH_OrdersByOrderIdItemsByItemId_Request['requestBody'];

export type GET_OrdersByOrderIdItemsByItemIdDelivery_Request = {
  parameters: paths['/v1/orders/{order_id}/items/{item_id}/delivery']['get']['parameters'];
};
export type GET_OrdersByOrderIdItemsByItemIdDelivery_Request_Path = NonNullable<GET_OrdersByOrderIdItemsByItemIdDelivery_Request['parameters']['path']>;

export type POST_OrdersByOrderIdItemsByItemIdRecheck_Request = {
  parameters: paths['/v1/orders/{order_id}/items/{item_id}/recheck']['post']['parameters'];
};
export type POST_OrdersByOrderIdItemsByItemIdRecheck_Request_Path = NonNullable<POST_OrdersByOrderIdItemsByItemIdRecheck_Request['parameters']['path']>;

export type POST_OrdersByOrderIdRecheck_Request = {
  parameters: paths['/v1/orders/{order_id}/recheck']['post']['parameters'];
};
export type POST_OrdersByOrderIdRecheck_Request_Path = NonNullable<POST_OrdersByOrderIdRecheck_Request['parameters']['path']>;

export type GET_OrdersPreRegistrationsPriorityAccess_Request = {
  parameters: paths['/v1/orders/pre-registrations/priority-access']['get']['parameters'];
};
export type GET_OrdersPreRegistrationsPriorityAccess_Request_Query = NonNullable<GET_OrdersPreRegistrationsPriorityAccess_Request['parameters']['query']>;

export type GET_OrdersPreRegistrationsPriorityAccessEligibility_Request = {
  parameters: paths['/v1/orders/pre-registrations/priority-access/eligibility']['get']['parameters'];
};
export type GET_OrdersPreRegistrationsPriorityAccessEligibility_Request_Query = NonNullable<GET_OrdersPreRegistrationsPriorityAccessEligibility_Request['parameters']['query']>;

export type GET_Organizations_Request = {
  parameters: paths['/v1/organizations']['get']['parameters'];
};
export type GET_Organizations_Request_Query = NonNullable<GET_Organizations_Request['parameters']['query']>;

export type POST_Organizations_Request = {
  requestBody: OrganizationCreate;
};
export type POST_Organizations_Request_Body = POST_Organizations_Request['requestBody'];

export type GET_OrganizationsAttributes_Request = {
  parameters: paths['/v1/organizations/attributes']['get']['parameters'];
};
export type GET_OrganizationsAttributes_Request_Query = NonNullable<GET_OrganizationsAttributes_Request['parameters']['query']>;

export type PATCH_OrganizationsAttributes_Request = {
  requestBody: OrganizationAttributeUpdate[];
};
export type PATCH_OrganizationsAttributes_Request_Body = PATCH_OrganizationsAttributes_Request['requestBody'];

export type DELETE_OrganizationsByOrganizationId_Request = {
  parameters: paths['/v1/organizations/{organization_id}']['delete']['parameters'];
};
export type DELETE_OrganizationsByOrganizationId_Request_Path = NonNullable<DELETE_OrganizationsByOrganizationId_Request['parameters']['path']>;

export type GET_OrganizationsByOrganizationId_Request = {
  parameters: paths['/v1/organizations/{organization_id}']['get']['parameters'];
};
export type GET_OrganizationsByOrganizationId_Request_Path = NonNullable<GET_OrganizationsByOrganizationId_Request['parameters']['path']>;

export type PATCH_OrganizationsByOrganizationId_Request = {
  parameters: paths['/v1/organizations/{organization_id}']['patch']['parameters'];
  requestBody: OrganizationUpdate;
};
export type PATCH_OrganizationsByOrganizationId_Request_Path = NonNullable<PATCH_OrganizationsByOrganizationId_Request['parameters']['path']>;
export type PATCH_OrganizationsByOrganizationId_Request_Body = PATCH_OrganizationsByOrganizationId_Request['requestBody'];

export type GET_OrganizationsByOrganizationIdAttributes_Request = {
  parameters: paths['/v1/organizations/{organization_id}/attributes']['get']['parameters'];
};
export type GET_OrganizationsByOrganizationIdAttributes_Request_Query = NonNullable<GET_OrganizationsByOrganizationIdAttributes_Request['parameters']['query']>;
export type GET_OrganizationsByOrganizationIdAttributes_Request_Path = NonNullable<GET_OrganizationsByOrganizationIdAttributes_Request['parameters']['path']>;

export type PATCH_OrganizationsByOrganizationIdAttributes_Request = {
  parameters: paths['/v1/organizations/{organization_id}/attributes']['patch']['parameters'];
  requestBody: OrganizationAttributeUpdate[];
};
export type PATCH_OrganizationsByOrganizationIdAttributes_Request_Path = NonNullable<PATCH_OrganizationsByOrganizationIdAttributes_Request['parameters']['path']>;
export type PATCH_OrganizationsByOrganizationIdAttributes_Request_Body = PATCH_OrganizationsByOrganizationIdAttributes_Request['requestBody'];

export type GET_OrganizationsByOrganizationIdBillingInvoices_Request = {
  parameters: paths['/v1/organizations/{organization_id}/billing/invoices']['get']['parameters'];
};
export type GET_OrganizationsByOrganizationIdBillingInvoices_Request_Query = NonNullable<GET_OrganizationsByOrganizationIdBillingInvoices_Request['parameters']['query']>;
export type GET_OrganizationsByOrganizationIdBillingInvoices_Request_Path = NonNullable<GET_OrganizationsByOrganizationIdBillingInvoices_Request['parameters']['path']>;

export type GET_OrganizationsByOrganizationIdBillingReceipts_Request = {
  parameters: paths['/v1/organizations/{organization_id}/billing/receipts']['get']['parameters'];
};
export type GET_OrganizationsByOrganizationIdBillingReceipts_Request_Query = NonNullable<GET_OrganizationsByOrganizationIdBillingReceipts_Request['parameters']['query']>;
export type GET_OrganizationsByOrganizationIdBillingReceipts_Request_Path = NonNullable<GET_OrganizationsByOrganizationIdBillingReceipts_Request['parameters']['path']>;

export type POST_OrganizationsByOrganizationIdOwnershipTransfer_Request = {
  parameters: paths['/v1/organizations/{organization_id}/ownership-transfer']['post']['parameters'];
  requestBody: OwnershipTransferRequest;
};
export type POST_OrganizationsByOrganizationIdOwnershipTransfer_Request_Path = NonNullable<POST_OrganizationsByOrganizationIdOwnershipTransfer_Request['parameters']['path']>;
export type POST_OrganizationsByOrganizationIdOwnershipTransfer_Request_Body = POST_OrganizationsByOrganizationIdOwnershipTransfer_Request['requestBody'];

export type GET_OrganizationsByOrganizationIdPricingProductTypeByProductType_Request = {
  parameters: paths['/v1/organizations/{organization_id}/pricing/product-type/{product_type}']['get']['parameters'];
};
export type GET_OrganizationsByOrganizationIdPricingProductTypeByProductType_Request_Query = NonNullable<GET_OrganizationsByOrganizationIdPricingProductTypeByProductType_Request['parameters']['query']>;
export type GET_OrganizationsByOrganizationIdPricingProductTypeByProductType_Request_Path = NonNullable<GET_OrganizationsByOrganizationIdPricingProductTypeByProductType_Request['parameters']['path']>;

export type GET_OrganizationsByOrganizationIdTransactions_Request = {
  parameters: paths['/v1/organizations/{organization_id}/transactions']['get']['parameters'];
};
export type GET_OrganizationsByOrganizationIdTransactions_Request_Query = NonNullable<GET_OrganizationsByOrganizationIdTransactions_Request['parameters']['query']>;
export type GET_OrganizationsByOrganizationIdTransactions_Request_Path = NonNullable<GET_OrganizationsByOrganizationIdTransactions_Request['parameters']['path']>;

export type GET_OrganizationsByOrganizationIdTransactionsByTransactionId_Request = {
  parameters: paths['/v1/organizations/{organization_id}/transactions/{transaction_id}']['get']['parameters'];
};
export type GET_OrganizationsByOrganizationIdTransactionsByTransactionId_Request_Path = NonNullable<GET_OrganizationsByOrganizationIdTransactionsByTransactionId_Request['parameters']['path']>;

export type GET_OrganizationsByOrganizationIdUsageByProduct_Request = {
  parameters: paths['/v1/organizations/{organization_id}/usage/{product}']['get']['parameters'];
};
export type GET_OrganizationsByOrganizationIdUsageByProduct_Request_Query = NonNullable<GET_OrganizationsByOrganizationIdUsageByProduct_Request['parameters']['query']>;
export type GET_OrganizationsByOrganizationIdUsageByProduct_Request_Path = NonNullable<GET_OrganizationsByOrganizationIdUsageByProduct_Request['parameters']['path']>;

export type GET_OrganizationsByOrganizationIdUsageByProductSummary_Request = {
  parameters: paths['/v1/organizations/{organization_id}/usage/{product}/summary']['get']['parameters'];
};
export type GET_OrganizationsByOrganizationIdUsageByProductSummary_Request_Query = NonNullable<GET_OrganizationsByOrganizationIdUsageByProductSummary_Request['parameters']['query']>;
export type GET_OrganizationsByOrganizationIdUsageByProductSummary_Request_Path = NonNullable<GET_OrganizationsByOrganizationIdUsageByProductSummary_Request['parameters']['path']>;

export type GET_OrganizationsIpRestrictions_Request = {
};

export type POST_OrganizationsIpRestrictions_Request = {
  requestBody: IpRestrictionCreate;
};
export type POST_OrganizationsIpRestrictions_Request_Body = POST_OrganizationsIpRestrictions_Request['requestBody'];

export type DELETE_OrganizationsIpRestrictionsByIpRestrictionId_Request = {
  parameters: paths['/v1/organizations/ip-restrictions/{ip_restriction_id}']['delete']['parameters'];
};
export type DELETE_OrganizationsIpRestrictionsByIpRestrictionId_Request_Path = NonNullable<DELETE_OrganizationsIpRestrictionsByIpRestrictionId_Request['parameters']['path']>;

export type GET_OrganizationsIpRestrictionsByIpRestrictionId_Request = {
  parameters: paths['/v1/organizations/ip-restrictions/{ip_restriction_id}']['get']['parameters'];
};
export type GET_OrganizationsIpRestrictionsByIpRestrictionId_Request_Path = NonNullable<GET_OrganizationsIpRestrictionsByIpRestrictionId_Request['parameters']['path']>;

export type PATCH_OrganizationsIpRestrictionsByIpRestrictionId_Request = {
  parameters: paths['/v1/organizations/ip-restrictions/{ip_restriction_id}']['patch']['parameters'];
  requestBody: IpRestrictionUpdate;
};
export type PATCH_OrganizationsIpRestrictionsByIpRestrictionId_Request_Path = NonNullable<PATCH_OrganizationsIpRestrictionsByIpRestrictionId_Request['parameters']['path']>;
export type PATCH_OrganizationsIpRestrictionsByIpRestrictionId_Request_Body = PATCH_OrganizationsIpRestrictionsByIpRestrictionId_Request['requestBody'];

export type GET_OrganizationsProductWaitlist_Request = {
};

export type POST_OrganizationsProductWaitlistByProductApply_Request = {
  parameters: paths['/v1/organizations/product-waitlist/{product}/apply']['post']['parameters'];
  requestBody: NonNullable<paths['/v1/organizations/product-waitlist/{product}/apply']['post']['requestBody']>['content']['application/json'];
};
export type POST_OrganizationsProductWaitlistByProductApply_Request_Path = NonNullable<POST_OrganizationsProductWaitlistByProductApply_Request['parameters']['path']>;
export type POST_OrganizationsProductWaitlistByProductApply_Request_Body = POST_OrganizationsProductWaitlistByProductApply_Request['requestBody'];

export type GET_OrganizationsRolePermissions_Request = {
};

export type GET_OrganizationsRoles_Request = {
};

export type POST_OrganizationsRoles_Request = {
  requestBody: CustomRoleCreate;
};
export type POST_OrganizationsRoles_Request_Body = POST_OrganizationsRoles_Request['requestBody'];

export type DELETE_OrganizationsRolesByLabel_Request = {
  parameters: paths['/v1/organizations/roles/{label}']['delete']['parameters'];
};
export type DELETE_OrganizationsRolesByLabel_Request_Path = NonNullable<DELETE_OrganizationsRolesByLabel_Request['parameters']['path']>;

export type GET_OrganizationsRolesByLabel_Request = {
  parameters: paths['/v1/organizations/roles/{label}']['get']['parameters'];
};
export type GET_OrganizationsRolesByLabel_Request_Path = NonNullable<GET_OrganizationsRolesByLabel_Request['parameters']['path']>;

export type PATCH_OrganizationsRolesByLabel_Request = {
  parameters: paths['/v1/organizations/roles/{label}']['patch']['parameters'];
  requestBody: CustomRoleUpdate;
};
export type PATCH_OrganizationsRolesByLabel_Request_Path = NonNullable<PATCH_OrganizationsRolesByLabel_Request['parameters']['path']>;
export type PATCH_OrganizationsRolesByLabel_Request_Body = PATCH_OrganizationsRolesByLabel_Request['requestBody'];

export type GET_OrganizationsUsers_Request = {
  parameters: paths['/v1/organizations/users']['get']['parameters'];
};
export type GET_OrganizationsUsers_Request_Query = NonNullable<GET_OrganizationsUsers_Request['parameters']['query']>;

export type GET_Parking_Request = {
  parameters: paths['/v1/parking']['get']['parameters'];
};
export type GET_Parking_Request_Query = NonNullable<GET_Parking_Request['parameters']['query']>;

export type GET_ParkingByParkingReferenceMetrics_Request = {
  parameters: paths['/v1/parking/{parking_reference}/metrics']['get']['parameters'];
};
export type GET_ParkingByParkingReferenceMetrics_Request_Query = NonNullable<GET_ParkingByParkingReferenceMetrics_Request['parameters']['query']>;
export type GET_ParkingByParkingReferenceMetrics_Request_Path = NonNullable<GET_ParkingByParkingReferenceMetrics_Request['parameters']['path']>;

export type GET_ParkingMetrics_Request = {
  parameters: paths['/v1/parking/metrics']['get']['parameters'];
};
export type GET_ParkingMetrics_Request_Query = NonNullable<GET_ParkingMetrics_Request['parameters']['query']>;

export type POST_ParkingSignup_Request = {
  requestBody: ParkingSignupRequest;
};
export type POST_ParkingSignup_Request_Body = POST_ParkingSignup_Request['requestBody'];

export type GET_ParkingSignupStatus_Request = {
};

export type GET_Reports_Request = {
  parameters: paths['/v1/reports']['get']['parameters'];
};
export type GET_Reports_Request_Query = NonNullable<GET_Reports_Request['parameters']['query']>;

export type POST_Reports_Request = {
  requestBody: NonNullable<paths['/v1/reports']['post']['requestBody']>['content']['application/json'];
};
export type POST_Reports_Request_Body = POST_Reports_Request['requestBody'];

export type GET_ReportsByReportId_Request = {
  parameters: paths['/v1/reports/{report_id}']['get']['parameters'];
};
export type GET_ReportsByReportId_Request_Path = NonNullable<GET_ReportsByReportId_Request['parameters']['path']>;

export type GET_ReportsByReportIdDownload_Request = {
  parameters: paths['/v1/reports/{report_id}/download']['get']['parameters'];
};
export type GET_ReportsByReportIdDownload_Request_Path = NonNullable<GET_ReportsByReportIdDownload_Request['parameters']['path']>;

export type GET_Tags_Request = {
  parameters: paths['/v1/tags']['get']['parameters'];
};
export type GET_Tags_Request_Query = NonNullable<GET_Tags_Request['parameters']['query']>;

export type POST_Tags_Request = {
  requestBody: TagCreate;
};
export type POST_Tags_Request_Body = POST_Tags_Request['requestBody'];

export type DELETE_TagsByTagId_Request = {
  parameters: paths['/v1/tags/{tag_id}']['delete']['parameters'];
};
export type DELETE_TagsByTagId_Request_Path = NonNullable<DELETE_TagsByTagId_Request['parameters']['path']>;

export type GET_TagsByTagId_Request = {
  parameters: paths['/v1/tags/{tag_id}']['get']['parameters'];
};
export type GET_TagsByTagId_Request_Path = NonNullable<GET_TagsByTagId_Request['parameters']['path']>;

export type PATCH_TagsByTagId_Request = {
  parameters: paths['/v1/tags/{tag_id}']['patch']['parameters'];
  requestBody: TagUpdate;
};
export type PATCH_TagsByTagId_Request_Path = NonNullable<PATCH_TagsByTagId_Request['parameters']['path']>;
export type PATCH_TagsByTagId_Request_Body = PATCH_TagsByTagId_Request['requestBody'];

export type POST_TagsByTagIdObjects_Request = {
  parameters: paths['/v1/tags/{tag_id}/objects']['post']['parameters'];
  requestBody: ObjectTagChanges;
};
export type POST_TagsByTagIdObjects_Request_Path = NonNullable<POST_TagsByTagIdObjects_Request['parameters']['path']>;
export type POST_TagsByTagIdObjects_Request_Body = POST_TagsByTagIdObjects_Request['requestBody'];

export type POST_TagsObjects_Request = {
  requestBody: BulkObjectTagChanges;
};
export type POST_TagsObjects_Request_Body = POST_TagsObjects_Request['requestBody'];

export type GET_Tlds_Request = {
  parameters: paths['/v1/tlds/']['get']['parameters'];
};
export type GET_Tlds_Request_Query = NonNullable<GET_Tlds_Request['parameters']['query']>;

export type GET_TldsByTld_Request = {
  parameters: paths['/v1/tlds/{tld}']['get']['parameters'];
};
export type GET_TldsByTld_Request_Query = NonNullable<GET_TldsByTld_Request['parameters']['query']>;
export type GET_TldsByTld_Request_Path = NonNullable<GET_TldsByTld_Request['parameters']['path']>;

export type GET_TldsPortfolio_Request = {
};

export type POST_Users_Request = {
  requestBody: UserCreate;
};
export type POST_Users_Request_Body = POST_Users_Request['requestBody'];

export type DELETE_UsersByUserId_Request = {
  parameters: paths['/v1/users/{user_id}']['delete']['parameters'];
};
export type DELETE_UsersByUserId_Request_Path = NonNullable<DELETE_UsersByUserId_Request['parameters']['path']>;

export type GET_UsersByUserId_Request = {
  parameters: paths['/v1/users/{user_id}']['get']['parameters'];
};
export type GET_UsersByUserId_Request_Query = NonNullable<GET_UsersByUserId_Request['parameters']['query']>;
export type GET_UsersByUserId_Request_Path = NonNullable<GET_UsersByUserId_Request['parameters']['path']>;

export type PATCH_UsersByUserId_Request = {
  parameters: paths['/v1/users/{user_id}']['patch']['parameters'];
  requestBody: UserUpdate;
};
export type PATCH_UsersByUserId_Request_Path = NonNullable<PATCH_UsersByUserId_Request['parameters']['path']>;
export type PATCH_UsersByUserId_Request_Body = PATCH_UsersByUserId_Request['requestBody'];

export type GET_UsersByUserIdPermissions_Request = {
  parameters: paths['/v1/users/{user_id}/permissions']['get']['parameters'];
};
export type GET_UsersByUserIdPermissions_Request_Path = NonNullable<GET_UsersByUserIdPermissions_Request['parameters']['path']>;

export type GET_UsersByUserIdRole_Request = {
  parameters: paths['/v1/users/{user_id}/role']['get']['parameters'];
};
export type GET_UsersByUserIdRole_Request_Path = NonNullable<GET_UsersByUserIdRole_Request['parameters']['path']>;

export type PUT_UsersByUserIdRole_Request = {
  parameters: paths['/v1/users/{user_id}/role']['put']['parameters'];
  requestBody: PublicRoleAssignmentRequest;
};
export type PUT_UsersByUserIdRole_Request_Path = NonNullable<PUT_UsersByUserIdRole_Request['parameters']['path']>;
export type PUT_UsersByUserIdRole_Request_Body = PUT_UsersByUserIdRole_Request['requestBody'];

export type GET_UsersMe_Request = {
  parameters: paths['/v1/users/me']['get']['parameters'];
};
export type GET_UsersMe_Request_Query = NonNullable<GET_UsersMe_Request['parameters']['query']>;

export type GET_VanityNameserverSets_Request = {
  parameters: paths['/v1/vanity-nameserver-sets']['get']['parameters'];
};
export type GET_VanityNameserverSets_Request_Query = NonNullable<GET_VanityNameserverSets_Request['parameters']['query']>;

export type POST_VanityNameserverSets_Request = {
  requestBody: VanityNameserverSetCreate;
};
export type POST_VanityNameserverSets_Request_Body = POST_VanityNameserverSets_Request['requestBody'];

export type DELETE_VanityNameserverSetsBySetId_Request = {
  parameters: paths['/v1/vanity-nameserver-sets/{set_id}']['delete']['parameters'];
};
export type DELETE_VanityNameserverSetsBySetId_Request_Path = NonNullable<DELETE_VanityNameserverSetsBySetId_Request['parameters']['path']>;

export type GET_VanityNameserverSetsBySetId_Request = {
  parameters: paths['/v1/vanity-nameserver-sets/{set_id}']['get']['parameters'];
};
export type GET_VanityNameserverSetsBySetId_Request_Path = NonNullable<GET_VanityNameserverSetsBySetId_Request['parameters']['path']>;

export type PATCH_VanityNameserverSetsBySetId_Request = {
  parameters: paths['/v1/vanity-nameserver-sets/{set_id}']['patch']['parameters'];
  requestBody: SetRenewalModeReq;
};
export type PATCH_VanityNameserverSetsBySetId_Request_Path = NonNullable<PATCH_VanityNameserverSetsBySetId_Request['parameters']['path']>;
export type PATCH_VanityNameserverSetsBySetId_Request_Body = PATCH_VanityNameserverSetsBySetId_Request['requestBody'];

export type PATCH_VanityNameserverSetsBySetIdDefault_Request = {
  parameters: paths['/v1/vanity-nameserver-sets/{set_id}/default']['patch']['parameters'];
};
export type PATCH_VanityNameserverSetsBySetIdDefault_Request_Path = NonNullable<PATCH_VanityNameserverSetsBySetIdDefault_Request['parameters']['path']>;

export type POST_VanityNameserverSetsBySetIdRestore_Request = {
  parameters: paths['/v1/vanity-nameserver-sets/{set_id}/restore']['post']['parameters'];
};
export type POST_VanityNameserverSetsBySetIdRestore_Request_Path = NonNullable<POST_VanityNameserverSetsBySetIdRestore_Request['parameters']['path']>;

export type POST_VanityNameserverSetsBySetIdRetry_Request = {
  parameters: paths['/v1/vanity-nameserver-sets/{set_id}/retry']['post']['parameters'];
};
export type POST_VanityNameserverSetsBySetIdRetry_Request_Path = NonNullable<POST_VanityNameserverSetsBySetIdRetry_Request['parameters']['path']>;

export type GET_VanityNameserverSetsBySetIdZones_Request = {
  parameters: paths['/v1/vanity-nameserver-sets/{set_id}/zones']['get']['parameters'];
};
export type GET_VanityNameserverSetsBySetIdZones_Request_Query = NonNullable<GET_VanityNameserverSetsBySetIdZones_Request['parameters']['query']>;
export type GET_VanityNameserverSetsBySetIdZones_Request_Path = NonNullable<GET_VanityNameserverSetsBySetIdZones_Request['parameters']['path']>;

export type POST_VanityNameserverSetsCheck_Request = {
  requestBody: VanityNsCheckPublicReq;
};
export type POST_VanityNameserverSetsCheck_Request_Body = POST_VanityNameserverSetsCheck_Request['requestBody'];

export type DELETE_VanityNameserverSetsDefault_Request = {
};

export type GET_WhitelabelBranding_Request = {
};

export type PATCH_WhitelabelBranding_Request = {
  requestBody: WhitelabelBrandingPatch;
};
export type PATCH_WhitelabelBranding_Request_Body = PATCH_WhitelabelBranding_Request['requestBody'];

export type POST_WhitelabelBranding_Request = {
  requestBody: NonNullable<paths['/v1/whitelabel-branding']['post']['requestBody']>['content']['application/json'];
};
export type POST_WhitelabelBranding_Request_Body = POST_WhitelabelBranding_Request['requestBody'];

export type GET_WhitelabelBrandingAssets_Request = {
};

export type POST_WhitelabelBrandingAssets_Request = {
  requestBody: Body_upload_whitelabel_asset_v1_whitelabel_branding_assets_post;
};
export type POST_WhitelabelBrandingAssets_Request_Body = POST_WhitelabelBrandingAssets_Request['requestBody'];

export type DELETE_WhitelabelBrandingAssetsByAssetId_Request = {
  parameters: paths['/v1/whitelabel-branding/assets/{asset_id}']['delete']['parameters'];
};
export type DELETE_WhitelabelBrandingAssetsByAssetId_Request_Path = NonNullable<DELETE_WhitelabelBrandingAssetsByAssetId_Request['parameters']['path']>;

export type GET_WhitelabelBrandingDocument_Request = {
};

export type POST_WhitelabelBrandingDocument_Request = {
  requestBody: BrandingDocument;
};
export type POST_WhitelabelBrandingDocument_Request_Body = POST_WhitelabelBrandingDocument_Request['requestBody'];

export type PUT_WhitelabelBrandingDocument_Request = {
  requestBody: BrandingDocument;
};
export type PUT_WhitelabelBrandingDocument_Request_Body = PUT_WhitelabelBrandingDocument_Request['requestBody'];

export type POST_WhitelabelBrandingEmailPreview_Request = {
  requestBody: PreviewMailReq;
};
export type POST_WhitelabelBrandingEmailPreview_Request_Body = POST_WhitelabelBrandingEmailPreview_Request['requestBody'];

export type GET_WhitelabelBrandingEmailTemplates_Request = {
};

export type POST_WhitelabelBrandingRecheck_Request = {
  requestBody: NonNullable<paths['/v1/whitelabel-branding/recheck']['post']['requestBody']>['content']['application/json'];
};
export type POST_WhitelabelBrandingRecheck_Request_Body = POST_WhitelabelBrandingRecheck_Request['requestBody'];

export type POST_WhitelabelBrandingRestore_Request = {
};

export type POST_WhitelabelBrandingTier_Request = {
  requestBody: WhitelabelUpgradeToPlus;
};
export type POST_WhitelabelBrandingTier_Request_Body = POST_WhitelabelBrandingTier_Request['requestBody'];
