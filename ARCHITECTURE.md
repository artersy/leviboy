# 🏗️ System Architecture - Google Sheets Integration

## 📊 Data Flow Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                        USER INTERACTIONS                         │
└─────────────────────────────────────────────────────────────────┘
                                 │
                    ┌────────────┴────────────┐
                    │                         │
            ┌───────▼────────┐       ┌───────▼────────┐
            │  Submit Wish   │       │  Admin Panel   │
            │  (Frontend)    │       │  (Frontend)    │
            └───────┬────────┘       └───────┬────────┘
                    │                         │
                    │ POST /api/wishes        │ POST /api/sync-to-sheets
                    │                         │ POST /api/import-from-sheets
                    │                         │
            ┌───────▼─────────────────────────▼────────┐
            │        Express Server (Node.js)          │
            │               index.js                    │
            └───────┬─────────────────────────┬────────┘
                    │                         │
            ┌───────▼────────┐       ┌───────▼────────┐
            │  wishes.json   │◄──────┤ sheetsService  │
            │  (Local DB)    │───────┤   .js          │
            └────────────────┘       └───────┬────────┘
                                             │
                                             │ Google Sheets API
                                             │
                                     ┌───────▼────────┐
                                     │ Google Sheets  │
                                     │  (Cloud DB)    │
                                     └────────────────┘
```

## 🔄 Synchronization Flow

### 1. New Wish Submitted
```
User fills form → Frontend sends POST → Server receives wish
                                            ↓
                                    Save to wishes.json
                                            ↓
                              ┌─────────────┴─────────────┐
                              │                           │
                         If Sheets      If Sheets     Return
                         Enabled        Disabled      success
                              │                           │
                     Sync to Google Sheets ──────────────→│
                              │                           │
                         Return success ←─────────────────┘
```

### 2. Manual Sync to Sheets
```
Admin clicks "Sync to Sheets"
            ↓
POST /api/sync-to-sheets
            ↓
Read all wishes from wishes.json
            ↓
Clear Google Sheets (keep headers)
            ↓
Write all wishes to Google Sheets
            ↓
Return success message
```

### 3. Import from Sheets
```
Admin clicks "Import from Sheets"
            ↓
POST /api/import-from-sheets
            ↓
Read wishes from Google Sheets
            ↓
Read wishes from wishes.json
            ↓
Merge (avoid duplicates by ID)
            ↓
Write merged wishes to wishes.json
            ↓
Return import statistics
```

## 📁 File Structure

```
leviboy/
├── 📄 SETUP_SUMMARY.md              # Quick overview
├── 📄 README_SHEETS_INTEGRATION.md  # Detailed guide
├── 📄 ARCHITECTURE.md               # This file
│
├── server/
│   ├── 📄 index.js                  # Main server
│   ├── 📄 sheetsService.js          # Google Sheets logic
│   ├── 📄 test-sheets.js            # Test script
│   ├── 📄 GOOGLE_SHEETS_SETUP.md    # Setup guide
│   ├── 📄 wishes.json               # Local database
│   ├── 📄 .env                      # Configuration (create this)
│   ├── 📄 .env.example              # Template
│   ├── 📄 .gitignore                # Security
│   ├── 🔐 google-credentials.json   # Service account (download)
│   └── 📄 package.json              # Dependencies
│
├── pages/
│   ├── 📄 landing.tsx
│   ├── 📄 envelope.tsx
│   ├── 📄 invitation.tsx
│   └── 📄 admin.tsx                 # NEW: Admin panel
│
└── src/
    └── 📄 App.tsx                   # MODIFIED: Added admin route
```

## 🔌 API Endpoints

### GET /api/wishes
- **Purpose**: Fetch all wishes
- **Returns**: Array of wish objects
- **Sheets**: Not affected

### POST /api/wishes
- **Purpose**: Create a new wish
- **Body**: `{ senderName, roleLabel, message, accentBg }`
- **Sheets**: Auto-syncs if enabled
- **Returns**: Created wish object

### POST /api/sync-to-sheets
- **Purpose**: Push all wishes to Google Sheets
- **Body**: None
- **Sheets**: Replaces all data in sheet
- **Returns**: `{ message, count }`

### POST /api/import-from-sheets
- **Purpose**: Pull wishes from Google Sheets
- **Body**: None
- **Sheets**: Reads all data from sheet
- **Returns**: `{ message, imported, total }`

## 🗄️ Database Schema

### Local (wishes.json)
```typescript
interface Wish {
  id: string;           // "wish-1234567890123"
  senderName: string;   // "John Doe"
  roleLabel: string;    // "Friend" | "Family" | "Guest"
  message: string;      // "Happy Birthday!"
  createdAt: string;    // ISO 8601 timestamp
  accentBg: string;     // Hex color "#CBE4F9"
}

type Database = Wish[];
```

### Google Sheets
```
Row 1 (Headers):
| ID | Sender Name | Role | Message | Created At | Accent Color |

Row 2+:
| wish-123... | John Doe | Friend | Happy Birthday! | 2024-... | #CBE4F9 |
```

## 🔐 Authentication Flow

```
Server starts
     ↓
Load .env variables
     ↓
Check for google-credentials.json
     ↓
     ├─→ NOT FOUND → Disable Google Sheets
     │                (App works normally)
     │
     └─→ FOUND → Parse JSON credentials
                      ↓
                 Create GoogleAuth client
                      ↓
                 Test connection to spreadsheet
                      ↓
                      ├─→ SUCCESS → Enable Google Sheets
                      │
                      └─→ FAIL → Disable Google Sheets
                                  (Log error)
```

## 🎨 Component Architecture

### Frontend
```
App.tsx (Router)
    │
    ├─→ LandingPage
    ├─→ EnvelopePage
    ├─→ InvitationPage
    └─→ AdminPage (NEW)
            │
            ├─→ Sync to Sheets Button
            │       └─→ POST /api/sync-to-sheets
            │
            └─→ Import from Sheets Button
                    └─→ POST /api/import-from-sheets
```

### Backend Services
```
index.js (Express App)
    │
    ├─→ Route Handlers
    │      ├─→ GET /api/wishes
    │      ├─→ POST /api/wishes
    │      ├─→ POST /api/sync-to-sheets
    │      └─→ POST /api/import-from-sheets
    │
    └─→ sheetsService.js
            ├─→ initialize()
            ├─→ syncWishToSheet(wish)
            ├─→ syncAllWishesToSheet(wishes)
            ├─→ getWishesFromSheet()
            ├─→ ensureSheetExists()
            ├─→ ensureHeaders()
            └─→ isEnabled()
```

## 🔄 State Management

### Server State
```javascript
{
  wishes: Wish[],           // In-memory cache (not used, reads from file)
  sheetsEnabled: boolean,   // Google Sheets availability
  sheetsClient: GoogleAuth  // Authentication client
}
```

### Frontend State (Admin Panel)
```typescript
{
  loading: boolean,   // Sync in progress
  message: string,    // Success message
  error: string       // Error message
}
```

## 🛡️ Security Layers

1. **Credentials Protection**
   - `.gitignore` prevents commits
   - Service account isolation
   - JSON key file encryption

2. **API Security**
   - CORS enabled for specific origins
   - Input validation on POST requests
   - Error messages don't leak sensitive data

3. **Google Sheets Access**
   - Service account has limited scope
   - Only Editor permission needed
   - Spreadsheet not publicly accessible

## 📊 Performance Considerations

### Optimization Strategies
1. **Auto-sync**: Async operation, doesn't block response
2. **Batch sync**: Single API call for multiple wishes
3. **Error handling**: Graceful degradation
4. **Local-first**: Always save to JSON first

### Scalability
- **Local DB**: Fast, no external dependencies
- **Google Sheets**: Rate limits (60 requests/min)
- **Hybrid approach**: Best of both worlds

## 🧪 Testing Strategy

### Manual Testing
```bash
# Test sheets integration
npm run test-sheets

# Test API endpoints
curl http://localhost:3001/api/wishes
curl -X POST http://localhost:3001/api/sync-to-sheets
```

### Integration Points
1. ✅ Server starts without sheets → Works
2. ✅ Server starts with sheets → Syncs
3. ✅ New wish created → Auto-syncs
4. ✅ Manual sync → Updates sheet
5. ✅ Import → Merges correctly

## 🚀 Deployment Checklist

### Environment Setup
- [ ] `GOOGLE_SHEET_ID` configured
- [ ] `google-credentials.json` uploaded
- [ ] `GOOGLE_CREDENTIALS_PATH` set
- [ ] Sheet shared with service account

### Verification
- [ ] `npm run test-sheets` passes
- [ ] Server logs show "Google Sheets: Enabled"
- [ ] Admin panel accessible
- [ ] Sync buttons work

## 📈 Future Enhancements

Potential additions:
- Real-time sync with webhooks
- Multiple sheet support
- Export to other formats (CSV, Excel)
- Analytics dashboard
- Batch operations (delete, update)
- Conflict resolution UI

---

This architecture provides:
- ✅ Reliability (local-first)
- ✅ Scalability (cloud backup)
- ✅ Flexibility (manual control)
- ✅ Security (service account)
- ✅ Usability (admin panel)
