# 🗑️ How to Delete a Specific Wish

## Problem
You want to delete ONE specific wish (like a test wish "Testing" from EA), not all of them.

---

## ✅ Solution: Edit Redis Data

Since wishes are stored in Upstash Redis as a JSON array, you need to:
1. Get the entire array
2. Remove the specific wish
3. Save it back

---

## 📋 Step-by-Step Guide

### Step 1: Access Upstash Console

1. Go to: https://console.upstash.com
2. Sign in
3. Click on your database
4. Go to **"CLI"** or **"Data Browser"** tab

---

### Step 2: Get All Wishes

In the CLI, run:
```redis
GET levi_wishes
```

You'll see output like this:
```json
[
  {
    "id": "wish-1733457694308",
    "senderName": "EA",
    "roleLabel": "Guest",
    "message": "Testing",
    "createdAt": "2026-12-05T08:01:34.308Z",
    "accentBg": "#CBE4F9"
  },
  {
    "id": "starter-1",
    "senderName": "The Llames Family",
    "roleLabel": "Family",
    "message": "Happy 1st Birthday & Christening...",
    "createdAt": "2026-11-29T15:06:28.406Z",
    "accentBg": "#CBE4F9"
  }
]
```

---

### Step 3: Copy and Edit

1. **Copy the entire JSON output** from Step 2
2. **Paste it into a text editor** (Notepad++, VS Code, or even Notepad)
3. **Find the wish you want to delete** (e.g., the "Testing" wish from EA)
4. **Delete that entire object** including the curly braces `{ }`
5. **Fix the commas** - make sure there's no comma before `]` or double commas `,,`

**Example - Before deletion:**
```json
[
  {
    "id": "wish-1733457694308",
    "senderName": "EA",
    "message": "Testing",
    ...
  },
  {
    "id": "starter-1",
    "senderName": "The Llames Family",
    ...
  }
]
```

**After deletion (removed EA's wish):**
```json
[
  {
    "id": "starter-1",
    "senderName": "The Llames Family",
    ...
  }
]
```

---

### Step 4: Save Back to Redis

1. **Copy your edited JSON** (the entire array)
2. In Upstash CLI, run:
   ```redis
   SET levi_wishes 'PASTE_YOUR_JSON_HERE'
   ```

**Important:** 
- Wrap your JSON in **single quotes** `'`
- Or escape all double quotes if using double quotes

**Example:**
```redis
SET levi_wishes '[{"id":"starter-1","senderName":"The Llames Family","roleLabel":"Family","message":"Happy 1st Birthday & Christening, our sweet Levi Amsthrven! May you always grow in wisdom, health, and God'\''s grace.","createdAt":"2026-11-29T15:06:28.406Z","accentBg":"#CBE4F9"}]'
```

---

### Step 5: Verify

1. **Refresh your website** (hard refresh: Ctrl+Shift+R)
2. The wish should be gone!
3. Check on another device to make sure it's deleted everywhere

---

## 🛠️ Alternative: Use an Online JSON Editor

If editing in Upstash CLI is difficult:

### Method A: JSON Editor Tool

1. Copy the JSON from Step 2
2. Go to: https://jsoneditoronline.org
3. Paste the JSON in the left panel
4. Use the tree view to find and delete the wish
5. Copy the result from the right panel
6. Go back to Upstash and use `SET levi_wishes 'your_edited_json'`

### Method B: Use VS Code

1. Copy the JSON from Upstash
2. Open VS Code (or any code editor)
3. Create new file: `wishes.json`
4. Paste the JSON
5. Format it: Right-click → Format Document
6. Find and delete the wish object
7. Copy the entire file content
8. Set it back in Upstash

---

## 📋 Quick Example

**Delete EA's "Testing" wish:**

1. Get wishes:
   ```redis
   GET levi_wishes
   ```

2. Output:
   ```json
   [{"id":"wish-123","senderName":"EA","message":"Testing"},{"id":"starter-1","senderName":"The Llames Family","message":"Happy Birthday"}]
   ```

3. Edit (remove EA's wish):
   ```json
   [{"id":"starter-1","senderName":"The Llames Family","message":"Happy Birthday"}]
   ```

4. Save back:
   ```redis
   SET levi_wishes '[{"id":"starter-1","senderName":"The Llames Family","message":"Happy Birthday"}]'
   ```

5. Done! EA's wish is deleted.

---

## ⚠️ Common Mistakes

### Mistake 1: Syntax Error
❌ Comma before closing bracket:
```json
[
  {"id":"1","message":"Hello"},
]  ← Extra comma!
```

✅ Correct:
```json
[
  {"id":"1","message":"Hello"}
]
```

### Mistake 2: Missing Quotes
❌ 
```redis
SET levi_wishes [{"id":"1"}]
```

✅ Wrap in single quotes:
```redis
SET levi_wishes '[{"id":"1"}]'
```

### Mistake 3: Deleting Wrong Object
- Double-check the `id` field
- Make sure you're deleting the right wish
- Keep a backup copy of the original JSON

---

## 🆘 If Something Goes Wrong

### Restore from Backup

If you accidentally broke the JSON:

1. Delete the broken data:
   ```redis
   DEL levi_wishes
   ```

2. The site will auto-create the 2 initial wishes again

3. Users can re-submit their wishes

### Or restore from your backup:
```redis
SET levi_wishes 'YOUR_BACKUP_JSON'
```

---

## 💡 Pro Tips

1. **Always backup before editing:**
   - Copy the GET output to a text file first
   - Name it: `wishes-backup-2026-12-05.json`

2. **Use a JSON validator:**
   - https://jsonlint.com
   - Paste your edited JSON
   - Click "Validate"
   - Fix any errors before setting it back

3. **For multiple deletions:**
   - Delete all wishes at once
   - Ask users to re-submit
   - Easier than editing each one

4. **Test first:**
   - Try editing with just 2-3 wishes
   - Once comfortable, do it with all wishes

---

## 📞 Quick Reference

| Task | Command |
|------|---------|
| Get all wishes | `GET levi_wishes` |
| Save wishes | `SET levi_wishes 'json_here'` |
| Delete all wishes | `DEL levi_wishes` |
| Check if exists | `EXISTS levi_wishes` |

---

Made with ❤️ for Levi's 1st Birthday & Christening
