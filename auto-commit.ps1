$watcher = [System.IO.FileSystemWatcher]::new("E:\my-web\codex-blog")
$watcher.IncludeSubdirectories = $true
$watcher.EnableRaisingEvents = $false

$excludePatterns = @("\.git", "\\node_modules", "\\dist", "\\\.astro", "\\\.agents", "\\auto-commit\.ps1")
$global:lastChange = Get-Date
$debounceSeconds = 5

$action = {
    $path = $Event.SourceEventArgs.FullPath
    foreach ($p in $excludePatterns) {
        if ($path -match $p) { return }
    }
    $global:lastChange = Get-Date
}

$handlers = @()
foreach ($evt in @("Changed", "Created", "Deleted", "Renamed")) {
    $h = Register-ObjectEvent $watcher $evt -Action $action
    $handlers += $h
}

$watcher.EnableRaisingEvents = $true

Write-Output "Auto-commit watcher started"
Write-Output "Watching: E:\my-web\codex-blog"
Write-Output "Debounce: $debounceSeconds s"

while ($true) {
    Start-Sleep -Seconds 1
    if ($global:lastChange -and ((Get-Date) - $global:lastChange).TotalSeconds -ge $debounceSeconds) {
        $global:lastChange = $null
        $status = git -C "E:\my-web\codex-blog" status --porcelain
        if ($status) {
            git -C "E:\my-web\codex-blog" add -A 2>&1 | Out-Null
            $msg = "auto: $(Get-Date -Format 'yyyy-MM-dd HH:mm:ss')"
            git -C "E:\my-web\codex-blog" commit -m $msg 2>&1
            Write-Output "[$(Get-Date -Format 'HH:mm:ss')] Auto-committed"
        }
    }
}
