# Makes the owner's Android upload key. Run it once, on this computer.
# It makes a random password, and saves the key and the password outside the repo's history (both are in .gitignore).
$ErrorActionPreference = 'Stop'
$root = $PSScriptRoot
$store = Join-Path $root 'android\ngmy-upload.jks'
$props = Join-Path $root 'android\key.properties'
if ((Test-Path $store) -or (Test-Path $props)) { Write-Host 'The upload key already exists. Nothing was changed.'; exit 0 }
$keytool = 'C:\Program Files\Android\Android Studio\jbr\bin\keytool.exe'
if (-not (Test-Path $keytool)) { throw 'Android Studio was not found.' }
$bytes = New-Object byte[] 24
$rng = [System.Security.Cryptography.RandomNumberGenerator]::Create()
$rng.GetBytes($bytes)
$pass = ([BitConverter]::ToString($bytes) -replace '-', '').ToLower()
$env:NGMY_KEY_PASS = $pass
$ErrorActionPreference = 'Continue'
& $keytool -genkeypair -keystore $store -storetype PKCS12 -alias upload -keyalg RSA -keysize 2048 -validity 10000 -dname 'CN=NGMY, O=NGMY' -storepass:env NGMY_KEY_PASS -keypass:env NGMY_KEY_PASS
$code = $LASTEXITCODE
$env:NGMY_KEY_PASS = $null
if ($code -ne 0 -or -not (Test-Path $store)) { Write-Host 'The key could not be made.'; exit 1 }
$text = "storeFile=" + ($store -replace '\\', '/') + "`nstorePassword=$pass`nkeyAlias=upload`nkeyPassword=$pass`n"
[System.IO.File]::WriteAllText($props, $text)
Write-Host 'Done. Your upload key is ready.'
Write-Host 'IMPORTANT: copy these two files to a safe place (a USB stick or your private drive). Never send them to anyone:'
Write-Host "  $store"
Write-Host "  $props"
