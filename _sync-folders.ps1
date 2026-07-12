$base = 'C:\Users\Ereskine Manuel\.verdent\workspace'
if (Test-Path "$base\original") { Remove-Item "$base\original" -Recurse -Force }
Copy-Item "$base\loja-ao-unzipped" "$base\original" -Recurse -Force
if (Test-Path "$base\teste") { Remove-Item "$base\teste" -Recurse -Force }
Copy-Item "$base\loja-ao-unzipped" "$base\teste" -Recurse -Force
Write-Host done
