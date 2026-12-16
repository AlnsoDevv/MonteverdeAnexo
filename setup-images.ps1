# Copia el escudo oficial HD y las 3 imágenes editoriales generadas a public/images
$dest = Join-Path $PSScriptRoot "public\images"
New-Item -ItemType Directory -Path $dest -Force | Out-Null

$files = @{
  "C:\Users\aequi\.gemini\antigravity\brain\ab79a0df-da74-4eb8-a20a-c8cf55395776\colegio_monteverde_escudo_hd_1797458029049.jpg" = "escudo-monteverde.jpg"
  "C:\Users\aequi\.gemini\antigravity\brain\ab79a0df-da74-4eb8-a20a-c8cf55395776\hero_campus_1797454223303.jpg" = "hero-campus.jpg"
  "C:\Users\aequi\.gemini\antigravity\brain\ab79a0df-da74-4eb8-a20a-c8cf55395776\comunidad_aula_1797454233497.jpg" = "comunidad-aula.jpg"
  "C:\Users\aequi\.gemini\antigravity\brain\ab79a0df-da74-4eb8-a20a-c8cf55395776\sede_deportes_1797454245842.jpg" = "sede-deportes.jpg"
}

foreach ($src in $files.Keys) {
  if (Test-Path $src) {
    Copy-Item -Path $src -Destination (Join-Path $dest $files[$src]) -Force
    Write-Host "Copiada: $($files[$src])" -ForegroundColor Green
  } else {
    Write-Host "No encontrada: $src" -ForegroundColor Yellow
  }
}
