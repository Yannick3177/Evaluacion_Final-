param(
    [string]$BaseUrl = 'http://localhost:8080/api',
    [string]$Email = "qa.$([guid]::NewGuid().ToString('N').Substring(0, 10))@example.com"
)

$ErrorActionPreference = 'Stop'
$Password = 'PruebaLocal-2026'

Write-Host "Probando API en $BaseUrl con $Email"
$credentials = @{ correo = $Email; password = $Password } | ConvertTo-Json

function Assert-Unauthorized([scriptblock]$Request, [string]$Label) {
    try {
        & $Request
        throw "$Label debería haber respondido HTTP 401."
    } catch {
        if (-not $_.Exception.Response -or [int]$_.Exception.Response.StatusCode -ne 401) { throw }
        Write-Host "Correcto: $Label fue rechazado con HTTP 401."
    }
}

Assert-Unauthorized { Invoke-RestMethod -Method Get -Uri "$BaseUrl/students" } 'Una solicitud sin token'
$wrongCredentials = @{ correo = $Email; password = 'Contraseña-incorrecta-2026' } | ConvertTo-Json
Assert-Unauthorized { Invoke-RestMethod -Method Post -Uri "$BaseUrl/auth/login" -ContentType 'application/json' -Body $wrongCredentials } 'Una contraseña incorrecta'

$registration = Invoke-RestMethod -Method Post -Uri "$BaseUrl/auth/register" `
    -ContentType 'application/json' -Body $credentials
if (-not $registration.token) { throw 'El registro no devolvió un JWT.' }

$login = Invoke-RestMethod -Method Post -Uri "$BaseUrl/auth/login" `
    -ContentType 'application/json' -Body $credentials
if (-not $login.token) { throw 'El inicio de sesión no devolvió un JWT.' }

$headers = @{ Authorization = "Bearer $($login.token)" }
$student = @{
    codigo = "QA-$([guid]::NewGuid().ToString('N').Substring(0, 8))"
    dni = [string](Get-Random -Minimum 10000000 -Maximum 99999999)
    nombres = 'Lucía'
    apellidos = 'Prueba API'
    correoElectronico = "estudiante.$([guid]::NewGuid().ToString('N').Substring(0, 8))@example.com"
    carreraProfesional = 'Ingeniería de Sistemas'
} | ConvertTo-Json

$created = Invoke-RestMethod -Method Post -Uri "$BaseUrl/students" `
    -Headers $headers -ContentType 'application/json' -Body $student
if (-not $created.id) { throw 'El alta no devolvió el identificador del estudiante.' }

$listed = Invoke-RestMethod -Method Get -Uri "$BaseUrl/students" -Headers $headers
if (-not ($listed | Where-Object id -eq $created.id)) { throw 'El estudiante no apareció en el listado.' }

$updatedPayload = ($student | ConvertFrom-Json)
$updatedPayload.nombres = 'Lucía Editada'
$updated = Invoke-RestMethod -Method Put -Uri "$BaseUrl/students/$($created.id)" `
    -Headers $headers -ContentType 'application/json' -Body ($updatedPayload | ConvertTo-Json)
if ($updated.nombres -ne 'Lucía Editada') { throw 'La actualización no se reflejó.' }

Invoke-RestMethod -Method Delete -Uri "$BaseUrl/students/$($created.id)" -Headers $headers | Out-Null
$afterDelete = Invoke-RestMethod -Method Get -Uri "$BaseUrl/students" -Headers $headers
if ($afterDelete | Where-Object id -eq $created.id) { throw 'El estudiante siguió en el listado tras eliminarlo.' }

Write-Host 'Correcto: register, login y CRUD completo respondieron como se esperaba.' -ForegroundColor Green
