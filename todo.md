# Referral Flyer Generator - TODO

## Backend
- [x] Install axios, @azure/msal-node packages for Microsoft Graph API
- [x] Add Microsoft OAuth routes (login redirect, callback, token refresh)
- [x] Add tRPC procedure: listPhotos(folderName) - list photos from SharePoint
- [x] Add tRPC procedure: getPhotoUrl(folderName, fileName) - proxy photo from SharePoint
- [x] Add tRPC procedure: uploadPhoto(folderName, file) - upload photo to SharePoint
- [x] Add tRPC procedure: getAuthStatus() - check if user is authenticated with MS
- [x] Store MS OAuth tokens in DB (per user session) - using env secret + in-memory cache
- [x] Token refresh logic for expired access tokens

## Frontend
- [x] Add Google Fonts: Bebas Neue, Caveat, Montserrat, Open Sans
- [x] Build property selector dropdown with all 43 properties grouped by region
- [x] Auto-fill phone number when property is selected
- [x] Build pixel-perfect 8.5x11 flyer preview matching Walnut Hill sample
  - [x] Navy blob badge top-left with property name
  - [x] Full-width hero photo
  - [x] Bebas Neue headline "REFER A FRIEND / GET REWARDED!"
  - [x] Green banner "OUR RESIDENT REFERRAL PROGRAM"
  - [x] People silhouettes SVG
  - [x] $200 teal badge
  - [x] "IT'S EASY" dark navy steps box
  - [x] Fine print box
  - [x] Caveat handwriting tagline
  - [x] Footer: megaphone badge, property name, phone, EHO logo
  - [x] Navy bottom bar
- [x] Photo thumbnail gallery showing SharePoint photos for selected building
- [x] Click thumbnail to set as flyer hero image
- [x] Upload photo button - uploads to SharePoint folder
- [x] Upload progress/success/error feedback
- [x] Print / Save as PDF button with correct 8.5x11 print CSS
- [x] Microsoft OAuth sign-in button - using server-side token (no user sign-in needed)
- [x] Auth state indicator (Connected to OneDrive badge)

## Integration
- [x] Wire AZURE_CLIENT_ID, AZURE_CLIENT_SECRET, AZURE_TENANT_ID secrets
- [x] Wire SHAREPOINT_DRIVE_ID, SHAREPOINT_ROOT_ITEM_ID secrets
- [x] Test photo listing for a building
- [x] Test photo upload to SharePoint
- [x] Test print/PDF output

## Quality
- [x] Write vitest tests for tRPC procedures - all passing
- [x] Verify flyer matches Walnut Hill sample visually
- [ ] Save checkpoint and deliver
