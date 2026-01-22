# Dynamic Compliance System Guide

## Overview

The Policy Radar application now includes a dynamic compliance checking system that allows users to edit extracted entities and see real-time updates to compliance results across all pages.

## Key Features

### 1. Editable Entities
Users can edit the following extracted entities:
- **Policy Package**: Form number, named insured, effective date, property deductible
- **Endorsements**: Named insured, effective date
- **SOV Locations**: Uniform deductible

### 2. Real-time Validation
When entities are edited, the system:
- Automatically runs compliance checks with updated values
- Updates comparison results immediately
- Refreshes audit results in real-time
- Updates final report with corrected issue counts

### 3. Dynamic Issue Resolution
The system can resolve issues by editing entities:
- **Form Number**: Change `CG 00 01 04 13` to `CG 00 01 12 19` → Resolves Critical issue
- **Effective Date**: Change endorsement date to match policy → Resolves Minor issue
- **Named Insured**: Match endorsement name to policy → Resolves Major issue
- **Deductible**: Align SOV deductible to policy → Resolves Major issue

## Technical Implementation

### Backend Components

1. **Dynamic Compliance API** (`/api/dynamic-compliance-check`)
   - Accepts edited entities from frontend
   - Calls Python compliance checker with updated values
   - Returns real-time compliance results

2. **Enhanced Python Script** (`lib/run_compliance_check.py`)
   - Already supports dynamic input via command line arguments
   - Compares current values against requirements
   - Returns findings based on actual vs required values

### Frontend Components

1. **Context Provider** (`contexts/EditedEntitiesContext.tsx`)
   - Manages edited entity state across the application
   - Persists changes to localStorage
   - Tracks modification status

2. **Dynamic Compliance Hook** (`hooks/useDynamicCompliance.ts`)
   - Provides real-time compliance checking functionality
   - Handles API calls and error management
   - Returns current compliance results

3. **Editable Entity Cards** (`components/editable-entity-card.tsx`)
   - Provides inline editing interface for entities
   - Supports different field types (text, number, date, select)
   - Triggers compliance updates on save

### Updated Pages

1. **Comparison Page**
   - Shows editable entities section
   - Updates comparison results dynamically
   - Displays real-time issue resolution

2. **Audit Results Page**
   - Automatically updates when entities change
   - Shows current issue counts
   - Reflects resolved issues immediately

3. **Report Export Page**
   - Uses dynamic issue counts
   - Updates report content based on current compliance status
   - Shows accurate summary statistics

## Usage Flow

1. **Initial Load**: System loads with default extracted entities
2. **Edit Entities**: User clicks "Edit Entities" button on comparison page
3. **Make Changes**: User edits specific entity values inline
4. **Real-time Update**: System automatically runs compliance check
5. **View Results**: All pages update to show resolved issues
6. **Export Report**: Final report reflects current compliance status

## Example Scenarios

### Scenario 1: Resolve Form Number Issue
- **Before**: 1 Critical, 3 Major, 1 Minor (5 total)
- **Action**: Change form number from `CG 00 01 04 13` to `CG 00 01 12 19`
- **After**: 0 Critical, 3 Major, 1 Minor (4 total)

### Scenario 2: Resolve All Issues
- **Before**: 1 Critical, 3 Major, 1 Minor (5 total)
- **Actions**: 
  - Update form number
  - Match endorsement dates
  - Align named insured
  - Sync deductibles
- **After**: 0 Critical, 1 Major, 0 Minor (1 total - only missing endorsements)

## Benefits

1. **Immediate Feedback**: Users see results instantly
2. **Issue Resolution**: Problems can be fixed in real-time
3. **Accurate Reporting**: Final reports reflect current status
4. **Better UX**: No need to re-upload documents
5. **Compliance Tracking**: Clear visibility into what needs to be fixed

## Future Enhancements

1. **Bulk Editing**: Edit multiple entities at once
2. **Undo/Redo**: Revert changes if needed
3. **Change History**: Track all modifications
4. **Validation Rules**: Prevent invalid entity values
5. **Auto-suggestions**: Recommend fixes based on compliance rules
