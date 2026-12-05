# Script to prepare Google credentials for Vercel deployment
# This converts the JSON file to a single-line format for environment variables

Write-Host "🔧 Preparing Google Sheets credentials for Vercel..." -ForegroundColor Cyan
Write-Host ""

$credentialsPath = "server\google-credentials.json"

if (-not (Test-Path $credentialsPath)) {
    Write-Host "❌ Error: $credentialsPath not found!" -ForegroundColor Red
    Write-Host "   Make sure you have the Google credentials file in the server folder." -ForegroundColor Yellow
    exit 1
}

try {
    # Read and compress JSON to single line
    $json = Get-Content $credentialsPath -Raw | ConvertFrom-Json | ConvertTo-Json -Compress
    
    Write-Host "✅ Credentials prepared successfully!" -ForegroundColor Green
    Write-Host ""
    Write-Host "📋 Copy this value for Vercel environment variable:" -ForegroundColor Cyan
    Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor DarkGray
    Write-Host ""
    Write-Host $json -ForegroundColor White
    Write-Host ""
    Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor DarkGray
    Write-Host ""
    Write-Host "📝 Next steps:" -ForegroundColor Cyan
    Write-Host "   1. Copy the text above (the long line)" -ForegroundColor White
    Write-Host "   2. Go to Vercel → Your Project → Settings → Environment Variables" -ForegroundColor White
    Write-Host "   3. Add variable:" -ForegroundColor White
    Write-Host "      Name: GOOGLE_SHEETS_CREDENTIALS" -ForegroundColor Yellow
    Write-Host "      Value: (paste the copied text)" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "   4. Also add:" -ForegroundColor White
    Write-Host "      Name: GOOGLE_SHEET_ID" -ForegroundColor Yellow
    Write-Host "      Value: 1kISbyhNMd4eeEkE9nvOo3ZMyX6_gS_N4yHndotPNsKk" -ForegroundColor Yellow
    Write-Host ""
    
    # Copy to clipboard if possible
    try {
        $json | Set-Clipboard
        Write-Host "✨ Credentials copied to clipboard!" -ForegroundColor Green
        Write-Host "   Just paste in Vercel environment variables." -ForegroundColor White
    } catch {
        Write-Host "⚠️  Could not copy to clipboard automatically." -ForegroundColor Yellow
        Write-Host "   Please copy the text manually from above." -ForegroundColor White
    }
    
} catch {
    Write-Host "❌ Error processing credentials: $_" -ForegroundColor Red
    exit 1
}

Write-Host ""
Write-Host "🎉 Ready to deploy!" -ForegroundColor Green
