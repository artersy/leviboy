# Start both the backend server and frontend development server

Write-Host "🎉 Starting Levi's Invitation Project..." -ForegroundColor Green
Write-Host ""

# Start the backend server in a new window
Write-Host "📡 Starting backend API server on http://localhost:3001..." -ForegroundColor Cyan
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PSScriptRoot\server'; npm run dev"

# Wait a moment for the backend to start
Start-Sleep -Seconds 2

# Start the frontend dev server in a new window
Write-Host "🌐 Starting frontend dev server..." -ForegroundColor Cyan
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PSScriptRoot'; npm run dev"

Write-Host ""
Write-Host "✅ Both servers are starting!" -ForegroundColor Green
Write-Host ""
Write-Host "Backend API: http://localhost:3001" -ForegroundColor Yellow
Write-Host "Frontend: http://localhost:5173" -ForegroundColor Yellow
Write-Host ""
Write-Host "Press Ctrl+C in each window to stop the servers." -ForegroundColor Gray
