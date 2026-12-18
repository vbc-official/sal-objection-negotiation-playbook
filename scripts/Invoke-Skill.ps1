<#
.SYNOPSIS
PowerShell runner for standalone skill repository sal-objection-negotiation-playbook.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/sal-objection-negotiation-playbook'
)

$ErrorActionPreference = 'Stop'
$SkillId = '357'
$SkillSlug = 'sal-objection-negotiation-playbook'
$RepoUrl = 'https://github.com/vbc-official/sal-objection-negotiation-playbook.git'

$RequiredInputs = @(
    @{ Field = 'Pricing & Discount Guardrails'; Detail = 'List price, approval tiers, minimum floor price, and allowed non-price levers.' },
    @{ Field = 'Verified Value & ROI Case'; Detail = 'Quantified business impact and Cost of Inaction already agreed by the buyer.' },
    @{ Field = 'Competitor Battlecards'; Detail = 'Verified TCO comparisons, hidden competitor fees, and architectural differentiators.' },
    @{ Field = 'Common Objection Log'; Detail = 'Top 10 recurring price, competitor, and timing objections from recent call recordings.' }
)
$Checklist = @(
    'Objection-handling playbook covering Price, Competitor, and Timing responses.',
    'Approved Give-Get trade matrix and discount approval thresholds.',
    'Apples-to-apples competitor TCO comparison sheet.',
    'CRM objection tracking tags for quarterly win/loss and ASP analysis.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Handling Price, Competitor, and Timing Objections Without Discounting'
            Category = 'Sales, CRM & Customer Success'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
