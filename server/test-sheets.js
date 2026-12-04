/**
 * Test script for Google Sheets integration
 * Run this after setting up your .env and credentials
 */

import sheetsService from './sheetsService.js';

async function testIntegration() {
  console.log('🧪 Testing Google Sheets Integration\n');

  // Initialize
  console.log('1️⃣ Initializing Google Sheets service...');
  const initialized = await sheetsService.initialize();
  
  if (!initialized) {
    console.log('\n❌ Google Sheets not configured.');
    console.log('\nTo set up Google Sheets:');
    console.log('1. Create google-credentials.json (see GOOGLE_SHEETS_SETUP.md)');
    console.log('2. Add GOOGLE_SHEET_ID to .env file');
    console.log('3. Run this test again\n');
    process.exit(0);
  }

  console.log('✅ Google Sheets initialized!\n');

  // Test syncing a sample wish
  console.log('2️⃣ Testing sync to Google Sheets...');
  const testWish = {
    id: `test-${Date.now()}`,
    senderName: 'Test User',
    roleLabel: 'Tester',
    message: 'This is a test wish from the integration script!',
    createdAt: new Date().toISOString(),
    accentBg: '#FFE5B4'
  };

  await sheetsService.syncWishToSheet(testWish);
  console.log('✅ Test wish synced!\n');

  // Test reading from sheets
  console.log('3️⃣ Reading wishes from Google Sheets...');
  const wishes = await sheetsService.getWishesFromSheet();
  console.log(`✅ Found ${wishes.length} wishes in Google Sheets\n`);

  if (wishes.length > 0) {
    console.log('📋 Sample wish from sheet:');
    console.log(JSON.stringify(wishes[0], null, 2));
  }

  console.log('\n✅ All tests passed! Google Sheets integration is working.\n');
}

testIntegration().catch(error => {
  console.error('\n❌ Test failed:', error.message);
  process.exit(1);
});
