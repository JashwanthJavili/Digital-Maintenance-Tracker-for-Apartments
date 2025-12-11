# PowerShell script to kill process using port 3000
# Usage: .\kill-port.ps1 [port]

param(
    [int]$Port = 3000
)

Write-Host "Checking for processes using port $Port..." -ForegroundColor Yellow

$connections = Get-NetTCPConnection -LocalPort $Port -ErrorAction SilentlyContinue

if ($connections) {
    $processIds = $connections | Select-Object -ExpandProperty OwningProcess -Unique
    
    foreach ($pid in $processIds) {
        $process = Get-Process -Id $pid -ErrorAction SilentlyContinue
        if ($process) {
            Write-Host "Found process: $($process.ProcessName) (PID: $pid)" -ForegroundColor Red
            Write-Host "Killing process $pid..." -ForegroundColor Yellow
            taskkill /PID $pid /F | Out-Null
            Write-Host "Process $pid killed successfully!" -ForegroundColor Green
        }
    }
} else {
    Write-Host "No process found using port $Port" -ForegroundColor Green
}

Write-Host "Port $Port is now free!" -ForegroundColor Green

