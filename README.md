
$files = @(
    "README.md",
    "docs/brand-guidelines.md",
    "docs/design-guidelines.md",
    "docs/architecture.md",
    "docs/tech-stack.md",
    "docs/development-roadmap.md",
    "docs/coding-standards.md"
)

foreach ($file in $files) {
    if (-not (Test-Path $file)) {
        New-Item -ItemType File -Path $file | Out-Null
    }
}
