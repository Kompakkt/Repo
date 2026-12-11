# src/app/pages/home/home.component.html
k_home-hero-subtitle = 'cause the world is multidimensional.
k_home-hero-iiif-tagline = An open source 3D viewer working towards IIIF compliance
k_home-features-formats = Wide format variety
k_home-features-formats-text = We support a comprehensive range of formats including 3D models, point clouds, and Gaussian splatting models.
k_home-features-explore = Explore, Annotate, Collaborate
k_home-features-explore-text = Explore and annotate objects in 3D, create your own collections and collaborate within your community.
k_home-features-open-source = Open source
k_home-features-open-source-text = Kompakkt is free and open source. Everyone is invited to contribute and help us build the future of 3D viewing.
k_home-news = Latest updates and blog posts
k_home-news-add = Add news
k_home-news-unpublished-hide = Hide unpublished news
k_home-news-unpublished-show = Show unpublished news
k_home-news-no-news = No news yet

# src/app/pages/explore/explore.component.html
k_explore-heading = Explore
k_explore-filters-active = You have activated filters, modifying the search results
k_explore-loading-hint = Loading results. This can sometimes take a moment
k_explore-no-results = No results found
k_explore-clear-filters-hint = Try clearing some filters or changing the search text to find more results.
k_explore-paginator = Page { $currentPage } of { $totalPages }
k_explore-paginator-results = Results { $fromItem } - { $toItem } of { $totalItems } results

# src/app/pages/explore/shared-types.ts
k_explore-filter-option-sort-by-newest = Most recent
k_explore-filter-option-sort-by-most-popular = Most popular
k_explore-filter-option-sort-by-most-annotations = Most annotations
k_explore-filter-option-sort-by-alphabetical-ascending = Alphabetical (A-Z)
k_explore-filter-option-sort-by-alphabetical-descending = Alphabetical (Z-A)
k_explore-filter-option-media-type-model = 3D models
k_explore-filter-option-media-type-cloud = Point clouds
k_explore-filter-option-media-type-splat = 3D Gaussian splats
k_explore-filter-option-media-type-image = Images
k_explore-filter-option-media-type-video = Videos
k_explore-filter-option-media-type-audio = Audio
k_explore-filter-option-annotation-with = With annotations
k_explore-filter-option-annotation-without = Without annotations
k_explore-filter-option-access-owner = Owner
k_explore-filter-option-access-editor = Editor
k_explore-filter-option-access-viewer = Viewer
k_explore-filter-option-misc-downloadable = Downloadable
k_explore-filter-option-licence-cc0 = CC0
k_explore-filter-option-licence-pdm = PDM 1.0
k_explore-filter-option-licence-by = CC BY 4.0
k_explore-filter-option-licence-by-sa = CC BY-SA 4.0
k_explore-filter-option-licence-by-nd = CC BY-ND 4.0
k_explore-filter-option-licence-by-nc = CC BY-NC 4.0
k_explore-filter-option-licence-by-nc-sa = CC BY-NC-SA 4.0
k_explore-filter-option-licence-by-nc-nd = CC BY-NC-ND 4.0
k_explore-filter-option-licence-all-rights-reserved = All rights reserved

# src/app/components/navigation/footer/footer.component.html
k_footer-user-documentation-link = User Documentation
k_footer-github-landing-alt = Kompakkt on Github - Landing Page
k_footer-about-link = About
k_footer-imprint-link = Imprint
k_footer-privacy-policy-link = Privacy Policy
k_footer-terms-of-use-link = Terms of Use
k_footer-consortium-link = Consortium

# src/app/dialogs/confirmation-dialog/confirmation-dialog.component.html
k_confirmation-dialog-no-button = No
k_confirmation-dialog-yes-button = Yes

# src/app/dialogs/forgot-username-dialog/forgot-username-dialog.component.html
k_forgot-username-dialog-title = Forgot your username?
k_forgot-username-dialog-hint = You can request your username using your e-mail address!
k_forgot-username-dialog-submit = Send e-mail

# src/app/dialogs/forgot-password-dialog/forgot-password-dialog.component.html
k_forgot-password-dialog-title = Forgot your password?
k_forgot-password-dialog-hint = You can request your password using your username and will receive a mail!
k_forgot-password-dialog-username-label = Enter your username
k_forgot-password-dialog-submit = Submit password request

# src/app/dialogs/reset-password-dialog/reset-password-dialog.component.html
k_reset-password-dialog-title = Choose a new password
k_reset-password-dialog-submit = Change your password

# Button texts used by multiple buttons throughout
k_button-explore = Explore
k_button-open = Open
k_button-add = Add
k_button-add-to-collection = Add to collection
k_button-annotate = Annotate
k_button-visibility-and-access = Visibility and access
k_button-transfer-ownership = Transfer ownership
k_button-delete = Delete
k_button-cancel = Cancel
k_button-save = Save
k_button-change-object-order = Change object order
k_button-next = Next
k_button-back = Back
k_button-ok = Ok
k_button-login = Login
k_button-register = Register
k_button-logout = Logout
k_button-new-object = New object

# src/app/pages/notfound/notfound.component.html
k_notfound-message-missing-resource = The resource you requested does not exist.

# src/app/components/grid-element/grid-element.component.html
k_grid-element-tooltip-view-object = Click to view object
k_grid-element-tooltip-view-collection = Click to view collection
k_grid-element-badge-private = Private

# src/app/components/uploaded-by/uploaded-by.component.html
k_uploaded-by-heading = Published by
k_uploaded-by-timestamp = Published at { $date }

# Alt text of profile and agent pictures, used by multiple components
k_profile-image-alt = Profile picture of { $name }

# Logo alt texts used by the navigation bar and the home page
k_logo-custom-alt = Custom Kompakkt Logo
k_logo-alt = Kompakkt Logo

# src/app/components/search-bar/search-bar.component.html
k_search-bar-placeholder = Search

# src/app/components/news-card/news-card.component.html
k_news-card-badge-unpublished = Unpublished
k_news-card-tooltip-edit = Edit
k_news-card-tooltip-delete = Delete
k_news-card-preview-title = Preview title
k_news-card-preview-content = Preview content text...

# src/app/dialogs/remove-from-compilation/remove-from-compilation.component.html
k_remove-from-compilation-dialog-title = Remove objects from collection
k_remove-from-compilation-dialog-hint = Select the objects you want to remove from this collection.
k_change-object-order-dialog-title = Change order of objects in collection
k_change-object-order-dialog-hint = Drag the objects to change their order in this collection. Press Save to apply the new order.
k_remove-from-compilation-dialog-submit = Remove selected

# src/app/components/selection/selection-tab/selection-tab.component.html
k_selection-tab-count-selected = { $count } selected
k_selection-tab-button-multi-select = Multi-select

# src/app/pages/explore/explore-filter-sidenav/explore-filter-sidenav.component.html
k_explore-filter-sidenav-sort-by-label = Sort by
k_explore-filter-sidenav-media-types-label = Media types
k_explore-filter-sidenav-annotations-label = Annotations
k_explore-filter-sidenav-access-label = Access
k_explore-filter-sidenav-licences-label = Licences
k_explore-filter-sidenav-misc-label = Other
k_explore-filter-sidenav-show-results-button = Show results
k_explore-filter-sidenav-clear-all-button = Clear all

# src/app/pages/explore/explore-filter-sidenav/explore-filter-sidenav.component.ts
k_explore-filter-sidenav-title = Filter and sort

# src/app/components/navigation/sidenav-list/sidenav-list.component.html
k_home-heading = Home
k_contact-heading = Contact
k_admin-heading = Admin

# src/app/components/navigation/sidenav-list/sidenav-list.component.ts
k_sidenav-list-title = Navigation

# src/app/dialogs/register-dialog/register-dialog.component.html
k_register-dialog-title = Register
k_register-dialog-mail-label = E-Mail address
k_register-dialog-prename-label = First name
k_register-dialog-surname-label = Last name
k_register-dialog-username-label = Username
k_register-dialog-password-label = Password
k_register-dialog-password-repeat-label = Repeat password
k_register-dialog-submit = Create new account
k_register-dialog-has-account-hint = Already have an account?
k_register-dialog-login-link = Login

k_onboarding-dialog-title = Complete your account
k_onboarding-dialog-explanation = Your chosen authentication method did not provide some of the required fields for our service. Please enter them below to finish setting up your account.
k_onboarding-dialog-prename-label = First name
k_onboarding-dialog-surname-label = Last name
k_onboarding-dialog-prename-required = Please enter your first name
k_onboarding-dialog-surname-required = Please enter your last name
k_onboarding-dialog-confirm-label = I understand that these details cannot be changed at a later point
k_onboarding-dialog-submit = Complete setup
k_onboarding-dialog-error-submit = Failed to complete onboarding. Please try again.
k_onboarding-dialog-success-text = Your account has been set up successfully. Welcome to Kompakkt!
k_onboarding-dialog-close = Close

# src/app/dialogs/profile-page-edit/profile-page-edit.component.html
k_profile-page-edit-title-profile = Edit profile
k_profile-page-edit-title-organization = Edit organizational profile
k_profile-page-edit-change-picture = Change profile picture
k_profile-page-edit-name-label = Name
k_profile-page-edit-organization-name-placeholder = Enter the name of your organization
k_profile-page-edit-display-name-label = Display name
k_profile-page-edit-display-name-placeholder = Enter the name you want displayed on your profile page
k_profile-page-edit-location-label = Location
k_profile-page-edit-location-placeholder = Enter your location
k_profile-page-edit-website-label = Website
k_profile-page-edit-website-placeholder = Enter your website
k_profile-page-edit-description-label = Description
k_profile-page-edit-description-placeholder = Add a short description
k_profile-page-edit-member-label = Member
k_profile-page-edit-add-person-placeholder = Add persons
k_profile-page-edit-members-loading = Fetching accounts...
k_profile-page-edit-members-load-failed = Members could not be loaded.
k_profile-page-edit-member-role-admin = Admin
k_profile-page-edit-member-role-member = Member

# src/app/components/metadata/entity/entity.component.html
k_entity-tab-general = General information
k_entity-tab-licence = Licence
k_entity-tab-related-agents = Related persons and institutions
k_entity-tab-creation = Creation
k_entity-tab-identifiers = External Identifiers
k_entity-tab-links = External Links
k_entity-tab-biblio-refs = Bibliographic references
k_entity-tab-metadata-files = Metadata files
k_entity-tab-reference-object = Reference object
k_entity-optional-metadata-heading = Optional metadata:
k_entity-tooltip-required-fields = Section contains required fields

# src/app/metadata/index.ts
k_entity-validation-title-required = Title is required
k_entity-validation-description-required = Description is required
k_entity-validation-licence-required = Licence is required
k_entity-validation-licence-attribution-required = This licence requires an attribution
k_entity-validation-agents-required = At least one agent is required
k_entity-validation-rights-owner-required = At least one rights owner is required
k_entity-validation-contact-person-required = At least one contact person is required
k_entity-validation-place-name-required = Place requires at least a name

# src/app/components/metadata/agents/agents.component.html
k_agents-related-heading = Related persons and institutions
k_agents-person-tab = Person
k_agents-institution-tab = Institution
k_agents-prename-label = Prename
k_agents-name-label = Name
k_agents-mail-label = E-Mail address
k_agents-phone-label = Phone number
k_agents-department-label = Department
k_agents-country-label = Country
k_agents-postal-code-label = Postal Code
k_agents-city-label = City
k_agents-street-label = Street
k_agents-number-label = Number
k_agents-building-label = Building
k_agents-profile-label = Associated profile
k_agents-autocomplete-you-hint = (you)
k_agents-autocomplete-already-added-hint = (already added, see below to edit)
k_agents-role-selection-heading = Assigned role(s)
k_agents-custom-role-placeholder = Custom role
k_agents-clear-button = Clear
k_agents-update-button = Update
k_agents-add-button = Add

# src/app/components/metadata/agents/shared.ts
k_agents-role-default-rights-owner = Rightsowner
k_agents-role-default-contact-person = Contact person

# src/app/components/metadata/address/address.component.html
k_address-country-label = Country
k_address-country-placeholder = Enter a country
k_address-postal-code-label = Postal Code
k_address-postal-code-placeholder = Enter a postal code
k_address-city-label = City
k_address-city-placeholder = Enter a city
k_address-street-label = Street
k_address-street-placeholder = Enter a street
k_address-number-label = Number
k_address-number-placeholder = Enter a number
k_address-building-label = Building
k_address-building-placeholder = Enter a building

# src/app/components/metadata/optional/dimension/dimension.component.html
k_dimension-heading = Dimension
k_dimension-unit-description-label = Unit description (e.g. Width of base)
k_dimension-unit-description-placeholder = Enter a description
k_dimension-unit-value-label = Unit value
k_dimension-unit-value-placeholder = Enter a value
k_dimension-unit-type-label = Unit type
k_dimension-unit-type-placeholder = Enter a type

# src/app/components/metadata/optional/phys-obj/phys-obj.component.html
k_phys-obj-reference-object-heading = Reference Object
k_phys-obj-place-heading = Place
k_phys-obj-place-name-label = Name
k_phys-obj-place-name-placeholder = Enter a name
k_phys-obj-place-geopolitical-area-label = Geopolitical area
k_phys-obj-place-geopolitical-area-placeholder = Enter a geopolitical area

# src/app/components/metadata/optional/phys-obj/phys-obj.component.ts
k_phys-obj-place-name-required = Place name is required

# src/app/components/metadata/optional/creation/creation.component.html
k_creation-heading = Creation
k_creation-technique-label = Add technique (e.g. Laserscan or Modelling)
k_creation-software-label = Add program
k_creation-equipment-label = Add equipment
k_creation-date-range-label = Add creation date range

# src/app/components/metadata/optional/links/links.component.html
k_links-heading = External links
k_links-description-label = Description
k_links-description-placeholder = Enter a description
k_links-url-label = URL
k_links-url-placeholder = Enter an URL

# src/app/components/metadata/optional/metadata-files/metadata-files.component.html
k_metadata-files-heading = Metadata files
k_metadata-files-hint = Add external meta data files. These files will be available for download.

# src/app/components/metadata/optional/biblio-ref/biblio-ref.component.html
k_biblio-ref-heading = Bibliographic references
k_biblio-ref-description-label = Description
k_biblio-ref-description-placeholder = Enter a description
k_biblio-ref-reference-label = Reference (e.g. Title, Author, Year)
k_biblio-ref-reference-placeholder = Enter value
k_biblio-ref-clear-button = Clear
k_biblio-ref-update-button = Update

# src/app/components/metadata/optional/external-ids/external-ids.component.html
k_external-ids-heading = External identifiers
k_external-ids-type-label = Type (e.g. DOI)
k_external-ids-type-placeholder = Enter a type
k_external-ids-value-label = Value
k_external-ids-value-placeholder = Enter a value

# src/app/components/metadata/licence/licence.component.html
k_licence-heading = License
k_licence-attribution-label = Attribution*
k_licence-attribution-placeholder = Enter a creator
k_licence-info-heading = INFO
k_licence-info-message = Copyrighted as well as Creative-Commons-licensed content requires attribution of the original author unless otherwise specified by the license.
k_licence-info-more-information-link = More information

# src/app/dialogs/entity-download-dialog/entity-download-dialog.component.html
k_entity-download-dialog-licence-heading = Licensing information
k_entity-download-dialog-licence-learn-more = Learn more
k_entity-download-dialog-downloads-heading = Available downloads
k_entity-download-dialog-raw-files-heading = Raw files
k_entity-download-dialog-processed-files-heading = Processed files
k_entity-download-dialog-size-uncompressed = Uncompressed size
k_entity-download-dialog-size-compressed = Compressed size
k_entity-download-dialog-size-not-compressed = Not compressed yet
k_entity-download-dialog-file-types = File types
k_entity-download-dialog-download-archive-button = Download archive
k_entity-download-dialog-prepare-archive-button = Prepare archive
k_entity-download-dialog-preparing-archive-button = Preparing archive

# src/app/components/pagination/pagination.component.html
k_pagination-page = Page { $currentPage } of { $totalPages }
k_pagination-results = Results { $fromItem } - { $toItem } of { $totalItems } results

# src/app/pages/annotate/annotate.component.html
k_annotate-heading = Annotate
k_annotate-help-what-heading = What are annotations?
k_annotate-help-what-text = Annotations are multimedia containers that allow you to attach descriptions or references to points in space from a chosen camera perspective on 3D objects in Kompakkt. Through the selection of different perspectives on consecutive annotations you can generate a walk-through. Annotations can contain text, images, AV media, URLs and more. You can annotate your own objects with default annotations visible to everyone else. You can also create your own private annotations or annotate other people’s objects by creating a collection and then annotating the objects you curate into this collection.
k_annotate-help-how-heading = How to annotate objects in Kompakkt?
k_annotate-help-how-text = You can start annotating objects when you switch to Annotate mode via the Edit menu within your own objects or when you access Annotate mode from the Collection’s page Edit menu.
k_annotate-help-demo-button = Interactive demo
k_annotate-annotations-heading = Your annotations
k_annotate-annotations-message = You have created annotations within the following objects and/or collections:
k_annotate-annotations-loading = Loading your objects and collections...
k_annotate-annotations-empty = You don’t have any annotations yet. Start creating annotations by accessing your existing objects and collections, or creating new ones:
k_annotate-manage-profile-button = Manage profile
k_annotate-account-loading = Loading your account...
k_annotate-login-required-message = You must be logged in to see your annotations.

# src/app/pages/static-pages/privacy/privacy.component.html
k_privacy-heading = Privacy Policy

# src/app/pages/detail-page/detail-page.component.html
k_detail-page-last-edited-label = Last edited
k_detail-page-appears-in-heading = Appears in
k_detail-page-appears-in-view-all = View all ({ $count })
k_detail-page-no-permission-message = You don’t have permission to view this object. Contact the owner to request access.

# src/app/components/metadata/general/general.component.html
k_general-heading = General Information
k_general-title-label = Title *
k_general-title-placeholder = Enter a title
k_general-description-label = Description *
k_general-description-placeholder = Enter a description
k_general-collection-label = Collection
k_general-collection-placeholder = Enter a collection
k_general-tags-label = Tags (e.g. object type, discipline,...)
k_general-tags-placeholder = Add new or existing tag
k_general-tags-hint = Separate many tags by pressing comma or enter/return

# src/app/pages/profile-page/profile-page.component.html
k_profile-page-loading-message = Loading profile data...
k_profile-page-filters-active-tooltip = You have activated filters, modifying the search results

# src/app/pages/profile-page/profile-page.component.ts
k_profile-page-tab-objects = Objects
k_profile-page-tab-drafts = Drafts
k_profile-page-tab-collections = Collections

# src/app/components/profile-card/profile-card.component.ts
k_profile-card-component-click-hint = Click to open profile in new tab

# src/app/pages/profile-page/compilations/compilations.component.html
k_profile-compilations-remove-objects-button = Remove objects
k_profile-compilations-empty-no-match = No collections found matching your filter criteria
k_profile-compilations-empty-none = You do not have any collections and are not participating in any collections by others

# src/app/pages/profile-page/entities/entities.component.html
k_profile-entities-empty-no-match = No objects found matching your filter criteria
k_profile-entities-empty-none = You have no objects yet
k_profile-entities-continue-upload-button = Continue upload
k_profile-entities-edit-viewer-settings-button = Edit 3D settings
k_profile-entities-edit-metadata-button = Edit metadata

# src/app/pages/profile-page/profile-page-header/profile-page-header.component.html
k_profile-page-header-edit-button = Edit

# src/app/pages/profile-page/public-view/profile-public-view.component.html
k_profile-public-view-tab-objects = Objects
k_profile-public-view-tab-collections = Collections
k_profile-public-view-filters-active = You have activated filters, modifying the search results
k_profile-public-view-objects-empty = No published objects yet
k_profile-public-view-collections-empty = No published collections yet

# src/app/components/navigation/navbar/navbar.component.html
k_navbar-history-tooltip = View your history.
k_navbar-history-view-object-tooltip = View object.
k_navbar-history-view-collection-tooltip = View compilation.
k_navbar-profile-image-alt = Profile image
k_navbar-profile-type-user = User Profile
k_navbar-profile-type-organization = Organizational Profile
k_navbar-profile-view-button = View profile
k_navbar-other-profiles-heading = Your other profiles
k_navbar-create-organization-button = Create organizational profile

# src/app/pages/admin-page/admin-page.component.html
k_admin-page-title = User administration
k_admin-page-description = This page allows you to manage users. You can see all users, change their roles and see their objects and collections.
k_admin-page-search-hint = Use the search below to filter by a users full name, username or mail.
k_admin-page-filter-users-placeholder = Filter users
k_admin-page-role-filter-all = All roles
k_admin-page-role-filter-admin = Admin
k_admin-page-role-filter-user = User
k_admin-page-role-filter-upload-requested = Upload requested
k_admin-page-role-filter-uploader = Uploader
k_admin-page-column-full-name = Full name
k_admin-page-column-full-name-sort = Sort by full name
k_admin-page-column-username = Username
k_admin-page-column-username-sort = Sort by username
k_admin-page-column-mail = Mail
k_admin-page-column-mail-sort = Sort by mail
k_admin-page-column-role = Role
k_admin-page-column-role-sort = Sort by role
k_admin-page-column-created-at = Created at
k_admin-page-column-created-at-sort = Sort by created at
k_admin-page-column-actions = Actions
k_admin-page-show-details-button = Show details
k_admin-page-user-heading = Showing information about { $name }
k_admin-page-full-name-value = Full name: { $value }
k_admin-page-username-value = Username: { $value }
k_admin-page-mail-value = Mail: { $value }
k_admin-page-id-value = ID: { $value }
k_admin-page-role-value = Role: { $value }
k_admin-page-role-option-user = User
k_admin-page-role-option-uploader = Uploader
k_admin-page-change-role-button = Change user role
k_admin-page-tab-objects = Objects
k_admin-page-tab-collections = Collections
k_admin-page-tab-tags = Tags
k_admin-page-tab-persons = Persons
k_admin-page-tab-institutions = Institutions
k_admin-page-tab-annotations = Annotations
k_admin-page-tab-metadata = Metadata
k_admin-page-objects-count = Showing { $count } objects
k_admin-page-collections-count = Showing { $count } collections
k_admin-page-tags-count = Showing { $count } tags
k_admin-page-persons-count = Showing { $count } persons
k_admin-page-institutions-count = Showing { $count } institutions
k_admin-page-annotations-count = Showing { $count } annotations
k_admin-page-metadata-count = Showing { $count } metadata entries
k_admin-page-title-value = Title: { $value }
k_admin-page-type-value = Type: { $value }
k_admin-page-finished-yes = Finished: Yes
k_admin-page-finished-no = Finished: No
k_admin-page-online-yes = Online: Yes
k_admin-page-online-no = Online: No
k_admin-page-description-value = Description: { $value }
k_admin-page-compilation-entity-count = # of objects: { $count }
k_admin-page-compilation-annotation-count = # of annotations: { $count }
k_admin-page-tag-value = Value: { $value }
k_admin-page-person-name-value = Name: { $prename } { $name }
k_admin-page-name-value = Name: { $value }
k_admin-page-university-value = University: { $value }
k_admin-page-target-object-value = Target object: { $value }
k_admin-page-target-collection-value = Target collection: { $value }
k_admin-page-validated-yes = Validated: Yes
k_admin-page-validated-no = Validated: No
k_admin-page-ranking-value = Ranking: { $value }
k_admin-page-digest-heading = Digest
k_admin-page-digest-hint = Hint: First objects were uploaded starting from August 2019
k_admin-page-digest-year-label = Year
k_admin-page-digest-month-label = Month
k_admin-page-digest-only-finished = Only show finished
k_admin-page-digest-only-offline = Only show offline
k_admin-page-digest-no-creator = No creator info
k_admin-page-digest-empty = No entities

# src/app/dialogs/news-dialog/news-dialog.component.html
k_news-dialog-title-edit = Edit news item
k_news-dialog-title-create = Create news item
k_news-dialog-form-title-label = Title
k_news-dialog-form-title-placeholder = News title
k_news-dialog-form-content-label = Content
k_news-dialog-form-content-placeholder = News content (max { $maxLength } characters)
k_news-dialog-form-link-label = Link
k_news-dialog-form-image-label = Image
k_news-dialog-form-image-placeholder = Image URL or upload a file
k_news-dialog-form-image-clear-tooltip = Clear image
k_news-dialog-form-date-label = Date
k_news-dialog-form-date-placeholder = News date
k_news-dialog-form-published-label = Published
k_news-dialog-preview-heading = Live preview

# src/app/dialogs/auth-dialog/auth-dialog.component.html
k_auth-dialog-username-label = Username
k_auth-dialog-password-label = Password
k_auth-dialog-forgot-username-link = Forgot username?
k_auth-dialog-forgot-password-link = Forgot password?
k_auth-dialog-no-account-hint = Don’t have an account?
k_auth-dialog-or-label = or
k_auth-dialog-username-required = Username is required
k_auth-dialog-password-required = Password is required
k_auth-dialog-error-invalid-credentials = Invalid username or password
k_auth-dialog-verify-login-button = Verify login

# src/app/dialogs/manage-ownership/manage-ownership.component.html
k_manage-ownership-title = Ownership
k_manage-ownership-multi-objects-count = { $count } objects
k_manage-ownership-multi-collections-count = { $count } collections
k_manage-ownership-warning-heading = Warning
k_manage-ownership-warning-message = If you transfer the ownership to another profile, you lose all ownership rights like deletion and changing the owner.
k_manage-ownership-transfer-heading = Transfer ownership to:
k_manage-ownership-profile-search-label = Search for a profile
k_manage-ownership-profiles-loading = Search for a profile...
k_manage-ownership-empty = No data available
k_manage-ownership-no-description = No description
k_manage-ownership-transfer-button = Transfer

# src/app/dialogs/manage-ownership/manage-ownership.component.ts
k_manage-ownership-profile-type-user = User profile
k_manage-ownership-profile-type-organization = Organization
k_manage-ownership-profile-option-user = { $name } (User profile)
k_manage-ownership-profile-option-organization = { $name } (Organization)
k_manage-ownership-validate-login-message = Validate login before transferring ownership

# src/app/dialogs/visibility-and-access-dialog/visibility-and-access-dialog.component.ts
k_visibility-and-access-validate-login-message = Validate login before saving

# src/app/pages/admin-page/admin-page.component.ts
k_admin-page-validate-login-message = Validate login before receiving admin data

# src/app/pages/profile-page/compilations/compilations.component.ts
k_profile-compilations-validate-login-delete-message = Validate login before deleting: { $name }
k_profile-compilations-validate-login-delete-many-message = Validate login before deleting.

# src/app/pages/profile-page/entities/entities.component.ts
k_profile-entities-validate-login-delete-message = Validate login before deleting { $name }
k_profile-entities-validate-login-delete-many-message = Validate login before deleting.

# src/app/dialogs/create-new-compilation/create-or-edit-compilation.component.html
k_create-or-edit-compilation-title-edit = Edit collection
k_create-or-edit-compilation-title-create = Create new collection
k_create-or-edit-compilation-name-label = Name
k_create-or-edit-compilation-name-placeholder = Collection of ...
k_create-or-edit-compilation-description-label = Description
k_create-or-edit-compilation-description-placeholder = This collection …

# src/app/dialogs/create-new-entity/create-new-entity.component.html
k_create-new-entity-title-edit = Edit metadata
k_create-new-entity-title-create = New object
k_create-new-entity-step-upload = Upload
k_create-new-entity-step-settings = Settings
k_create-new-entity-step-metadata = Metadata
k_create-new-entity-step-visibility = Visibility and access
k_create-new-entity-tab-upload = Upload file(s) or folder
k_create-new-entity-tab-external = External server
k_create-new-entity-tab-sketchfab = Import from Sketchfab (Beta)
k_create-new-entity-upload-reset-button = Reset upload
k_create-new-entity-upload-begin-button = Begin upload
k_create-new-entity-external-intro-message = If the model you want to use is already hosted on a different server, and you wish to keep the actual file there, you can set up an external URL here.
k_create-new-entity-external-unavailable-message = Please note that if the model, for whatever reason, is temporarily or permanently not available at the specified URL, you will not be able to open it in our viewer.
k_create-new-entity-external-file-types-message = For compatibility reasons, external models are limited to the following file types:
k_create-new-entity-url-label = URL
k_create-new-entity-external-continue-button = Continue using external file
k_create-new-entity-sketchfab-token-hint = You can find your token on the Sketchfab settings page:
k_create-new-entity-sketchfab-token-label = Token
k_create-new-entity-sketchfab-preview-label = Detail preview
k_create-new-entity-sketchfab-thumbnail-alt = Thumbnail of Sketchfab model
k_create-new-entity-sketchfab-licence-heading = Licence
k_create-new-entity-sketchfab-licence-unknown = No equivalent licence in Kompakkt
k_create-new-entity-sketchfab-licence-missing = No licence provided
k_create-new-entity-sketchfab-downloadable-heading = Downloadable
k_create-new-entity-sketchfab-downloadable-yes = Yes
k_create-new-entity-sketchfab-downloadable-no = No
k_create-new-entity-sketchfab-downloadable-hint = To import this model you have to modify its download settings on Sketchfab, it might take up to 24 hours for the changes to take effect.
k_create-new-entity-sketchfab-preview-empty = Enter a valid Sketchfab model URL and your token.
k_create-new-entity-sketchfab-import-button = Import selected Sketchfab model
k_create-new-entity-metadata-errors-tooltip-show = Click to show errors
k_create-new-entity-metadata-errors-count = { $count ->
    [one] { $count } error detected
   *[other] { $count } errors detected
}
k_create-new-entity-metadata-errors-tooltip-jump = Click to jump to relevant section
k_create-new-entity-login-required-message = Only available for logged in Kompakkt users.

# src/app/dialogs/create-new-entity/create-new-entity.component.ts
k_create-new-entity-external-url-protocol = Source must start with https://
k_create-new-entity-external-url-extension = File extension is not supported. URL needs clean file extension, e.g.: https://example.com/public/model.glb
k_create-new-entity-sketchfab-token-required = Token is required
k_create-new-entity-sketchfab-token-length = Token should be 32 hex characters
k_create-new-entity-sketchfab-url-required = Model URL is required
k_create-new-entity-sketchfab-url-protocol = Model URL must start with https://
k_create-new-entity-sketchfab-url-pattern = Model URL must be from Sketchfab: https://sketchfab.com/...
k_create-new-entity-metadata-plugin-error-kind = Plugin Error
k_create-new-entity-metadata-plugin-error-message = Metadata form is modified by a plugin, and the plugin marked current metadata as invalid. Please check all tabs manually.
k_create-new-entity-confirm-close-title-upload = Close upload
k_create-new-entity-confirm-close-title-metadata = Close metadata editor
k_create-new-entity-confirm-close-message-upload = Do you want to close the upload?
k_create-new-entity-confirm-close-message-metadata = Do you want to close the metadata editor?

# src/app/dialogs/embed-object-dialog/embed-object-dialog.component.html
k_embed-object-dialog-title = Embed this object
k_embed-object-dialog-copy-embed-button = Copy
k_embed-object-dialog-copy-link-button = Copy model link

# src/app/components/compilation-detail/compilation-detail.component.html
k_compilation-detail-info-heading = Collection information
k_compilation-detail-types-message = Contains { $count } objects across the following types:
k_compilation-detail-type-image-tooltip = Images
k_compilation-detail-type-model-tooltip = 3D Models
k_compilation-detail-type-audio-tooltip = Audio files
k_compilation-detail-type-video-tooltip = Video files
k_compilation-detail-annotations-label = Total annotations
k_compilation-detail-objects-heading = Collection objects
k_compilation-detail-objects-label = Objects in this collection:

# src/app/dialogs/visibility-and-access-dialog/visibility-and-access-dialog.component.html
k_visibility-and-access-title = Visibility and access
k_visibility-and-access-count-objects = { $count } objects
k_visibility-and-access-count-collections = { $count } collections
k_visibility-and-access-publish-label = Publish on Kompakkt
k_visibility-and-access-download-label = Allow download
k_visibility-and-access-empty-collection-message = This collection is empty and will not be visible to other users until it contains at least one object.
k_visibility-and-access-access-heading = User access
k_visibility-and-access-add-person-placeholder = Add persons
k_visibility-and-access-accounts-loading = Fetching accounts...
k_visibility-and-access-member-role-owner = Owner
k_visibility-and-access-member-role-mixed = Mixed roles

# src/app/dialogs/visibility-and-access-dialog/visibility-and-access-dialog.component.ts
k_visibility-and-access-member-role-editor = Editor
k_visibility-and-access-member-role-viewer = Viewer

# src/app/components/entity-detail/detail-entity/detail-entity.component.html
k_detail-entity-reference-object-heading = Reference object
k_detail-entity-dimensions-heading = Dimensions
k_detail-entity-location-heading = Location
k_detail-entity-persons-institutions-heading = Persons and Institutions
k_detail-entity-external-identifiers-heading = External identifiers
k_detail-entity-external-links-heading = External links
k_detail-entity-biblio-refs-heading = Bibliographic references
k_detail-entity-attached-files-heading = Attached files
k_detail-entity-licence-heading = License
k_detail-entity-attribution-label = Attributor: { $name }
k_detail-entity-related-persons-institutions-heading = Related Persons and Institutions
k_detail-entity-creation-heading = Creation
k_detail-entity-creation-technique-label = Technique
k_detail-entity-creation-program-label = Program
k_detail-entity-creation-equipment-label = Equipment
k_detail-entity-creation-date-label = Date
# src/app/components/actionbar/actionbar.component.html
k_actionbar-publish-tooltip-published = Published. Click to unpublish!
k_actionbar-publish-tooltip-unpublished = Not public. Click to publish!
k_actionbar-publish-button-updating = Updating...
k_actionbar-publish-button-unpublish = Unpublish
k_actionbar-publish-button-publish = Publish!
k_actionbar-switch-button-show-object = Show object
k_actionbar-switch-button-show-collection = Show collection
k_actionbar-annotate-tooltip-not-allowed = You are not allowed to annotate right now.
k_actionbar-edit-tooltip-entity = Adjust the viewer settings, metadata or visibility of this object.
k_actionbar-edit-tooltip-compilation = Adjust the visibility of this collection.
k_actionbar-remove-objects-tooltip-allowed = Remove objects from collection
k_actionbar-remove-objects-tooltip-denied = You do not have permission to remove objects from this collection
k_actionbar-quick-add-tooltip = Use this object in a collection
k_actionbar-used-in-collections-tooltip-empty = This object is not used in any collection.
k_actionbar-used-in-collections-tooltip-explore = Explore collections containing this object.
k_actionbar-download-tooltip-unavailable = Download not available
k_actionbar-download-model-button = Download model
k_actionbar-download-metadata-button = Download metadata
k_actionbar-embed-model-button = Embed model
k_actionbar-embed-collection-button = Embed collection
k_actionbar-cite-tooltip-coming-soon = Coming soon
k_actionbar-cite-button = Cite
k_actionbar-used-in-collections-view-tooltip = View collection
k_actionbar-used-in-collections-annotated-recently-tooltip = The current object has been recently annotated in this collection
k_actionbar-used-in-collections-annotated-tooltip = The current object is annotated in this collection
k_actionbar-edit-menu-viewer-settings-button = Edit 3D settings
k_actionbar-edit-menu-metadata-button = Edit metadata
k_actionbar-info-object-count = { $count } objects
k_actionbar-info-creator-label = Creator: { $name }

# src/app/dialogs/add-to-compilation/add-to-compilation.component.html
k_add-to-compilation-changelog-added-new = { $count ->
    [one] { $count } object added to new collection { $name }
   *[other] { $count } objects added to new collection { $name }
}
k_add-to-compilation-changelog-added = { $count ->
    [one] { $count } object added to { $name }
   *[other] { $count } objects added to { $name }
}
k_add-to-compilation-changelog-no-changes = No changes made to { $name }
k_add-to-compilation-collections-heading = Your collections
k_add-to-compilation-search-placeholder = Search for collections
k_add-to-compilation-collections-empty = You don't have any collections yet.
k_add-to-compilation-collections-no-match = No collections found.
k_add-to-compilation-new-collection-button = New collection

# src/app/dialogs/add-to-compilation/is-any-entity-in-compilation.pipe.ts
k_add-to-compilation-tooltip-all-in-collection = All selected objects are already in this collection
k_add-to-compilation-tooltip-some-in-collection = Some selected objects are already in this collection. Selecting this will add the remaining objects
k_add-to-compilation-tooltip-none-in-collection = No selected objects are in this collection. Selecting this will add all selected objects
k_add-to-compilation-tooltip-no-objects-selected = No objects selected
k_add-to-compilation-tooltip-object-in-collection = This object is already in this collection
k_add-to-compilation-tooltip-object-not-in-collection = This object is not in this collection. Selecting this will add it

# src/app/components/upload/upload.component.html
k_upload-compatibility-directories-hint = Note: your browser does not support uploading directories
k_upload-compatibility-technologies-hint = Kompakkt (and the content you want to upload) works best on the latest web technologies
k_upload-compatibility-browser-hint = Please consider switching to a different browser!
k_upload-hints-recommended-types-heading = Recommended file types
k_upload-hints-also-supported-label = Also supported:
k_upload-hints-file-too-large-hint = Is your file too large?
k_upload-hints-guide-link = Visit our guide on optimizing models
k_upload-format-objects-label = 3D objects
k_upload-format-splat-tooltip = 3D Gaussian Splatting
k_upload-format-splat-label = 3DGS
k_upload-format-cloud-label = Pointcloud
k_upload-format-images-label = Images
k_upload-format-audio-label = Audio
k_upload-format-video-label = Video
k_upload-limit-max-file-size-label = Maximum file size:
k_upload-limit-per-file-label = { $size } GB per file
k_upload-queue-heading = Queued files
k_upload-queue-processing-cloud = Your point cloud is being calculated to an optimized octree.
k_upload-queue-processing-model = Your meshes are being compressed to a web-optimized format.
k_upload-queue-processing-generic = Your media is being processed.
k_upload-errors-filesize-heading = Maximum file size exceeded
k_upload-errors-filesize-message = Some files exceed the maximum allowed file size.
k_upload-errors-guide-hint = To prevent this:
k_upload-errors-guide-message = If the steps outlined in our guide are not a viable option, please contact us directly.
k_upload-errors-unknown-message = Some files caused an unknown error.
k_upload-file-input-heading = Upload file(s) or folder
k_upload-dropzone-hint = Drag and drop file(s) or folder here
k_upload-dropzone-or-label = or
k_upload-select-files-tooltip = Select one or multiple files
k_upload-select-files-button = Select file(s)
k_upload-select-folder-tooltip = If your 3D object includes folders, choose this option
k_upload-select-folder-button = Select folder
