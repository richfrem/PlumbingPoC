# GitHub Advanced Security - Manual Setup Steps

This document outlines the manual steps required to complete TASK-0067 after the automated configuration files have been created.

## Automated Setup (✅ Complete)

The following files have been created and are ready to use:

1. **`.github/dependabot.yml`** - Dependency vulnerability scanning configuration
2. **`.github/workflows/codeql.yml`** - CodeQL security analysis workflow
3. **`docs/ci-cd/README.md`** - Updated with comprehensive security scanning guidance
4. **`adrs/040_security_scanning_strategy.md`** - Security scanning strategy ADR

## Manual Steps Required

### Step 1: Push Configuration to GitHub

```bash
# Stage the new files
git add .github/dependabot.yml
git add .github/workflows/codeql.yml
git add docs/ci-cd/README.md
git add TASKS/in-progress/008_configure_github_security.md

# Commit the changes
git commit -m "feat: Configure GitHub Advanced Security (Dependabot, CodeQL)

- Add Dependabot configuration for npm and GitHub Actions
- Add CodeQL workflow for security analysis
- Update CI/CD documentation with security scanning guide
- Move TASK-0067 to in-progress

Refs: TASK-0067, ADR-040"

# Push to GitHub
git push origin main
```

### Step 2: Enable Secret Scanning (Requires Admin Access)

1. Navigate to your GitHub repository
2. Click **Settings** → **Code security and analysis**
3. Under **Secret scanning**:
   - Click **Enable** for "Secret scanning"
   - (Optional but recommended) Click **Enable** for "Push protection"
4. Verify the settings are enabled

**Note:** Secret scanning may require GitHub Advanced Security license for private repositories.

### Step 3: Verify Dependabot is Running

After pushing the configuration:

1. Go to **Security** tab → **Dependabot**
2. You should see "Dependabot is checking for vulnerabilities"
3. Within a few minutes, Dependabot will:
   - Scan your dependencies
   - Open PRs for any outdated or vulnerable packages
   - Display alerts in the Security tab

**Expected behavior:**
- PRs will be labeled with `dependencies` and `security`
- Minor/patch updates will be grouped to reduce noise
- Updates will be scheduled for Mondays at 9 AM

### Step 4: Verify CodeQL Workflow

After pushing the workflow file:

1. Go to **Actions** tab
2. You should see "CodeQL Security Analysis" workflow
3. The workflow will run automatically on:
   - Pushes to `main`
   - Pull requests to `main`
   - Weekly schedule (Mondays at 6 AM UTC)

**First run verification:**
1. Create a test PR or push to `main`
2. Check the **Actions** tab for the CodeQL run
3. Verify it completes successfully (green checkmark)
4. Go to **Security** tab → **Code scanning**
5. Verify CodeQL results appear (may be empty if no issues found)

### Step 5: Test Security Scanning (Optional)

To verify the security tools are working correctly:

#### Test Dependabot:
```bash
# Check current dependency status
npm audit

# Dependabot will automatically detect and create PRs for vulnerabilities
# No manual action needed - just wait for PRs to appear
```

#### Test CodeQL:
Create a test file with a known vulnerability pattern:

```javascript
// test-security-issue.js (DO NOT COMMIT TO MAIN)
const userInput = req.query.filename;
const filePath = path.join(__dirname, userInput); // Path traversal vulnerability
fs.readFile(filePath, 'utf8', callback);
```

1. Create a branch with this file
2. Open a PR
3. CodeQL should flag the path traversal vulnerability
4. Delete the test branch after verification

#### Test Secret Scanning:
**⚠️ WARNING: Only do this in a test branch, never in main!**

```bash
# Create a test branch
git checkout -b test-secret-scanning

# Add a fake secret to a test file
echo "GITHUB_TOKEN=<REDACTED>" > test-secret.txt

# Try to commit (should be blocked if push protection is enabled)
git add test-secret.txt
git commit -m "test: secret scanning"
git push origin test-secret-scanning

# Clean up
git checkout main
git branch -D test-secret-scanning
git push origin --delete test-secret-scanning
```

If push protection is enabled, the push will be blocked with a message about the detected secret.

### Step 6: Configure Branch Protection (Recommended)

To enforce security checks before merging:

1. Go to **Settings** → **Branches**
2. Click **Add rule** for `main` branch
3. Enable:
   - ✅ Require a pull request before merging
   - ✅ Require status checks to pass before merging
   - ✅ Require branches to be up to date before merging
4. Under "Status checks that are required":
   - ✅ Select "CodeQL"
   - ✅ Select "Validate (Lint, Test, Build)" (from CI workflow)
5. Click **Create** or **Save changes**

This ensures no code can be merged without passing security scans.

### Step 7: Monitor and Respond to Alerts

**Daily/Weekly routine:**

1. Check **Security** tab for new alerts
2. Review Dependabot PRs:
   - Verify tests pass
   - Check for breaking changes
   - Merge or schedule for review
3. Review CodeQL alerts:
   - Investigate flagged code
   - Fix true positives
   - Dismiss false positives with justification
4. Review Secret Scanning alerts:
   - **Immediately revoke** any exposed secrets
   - Remove from git history
   - Update environment variables

**Response SLAs (from ADR-040):**
- Critical/High vulnerabilities: 48 hours
- Medium vulnerabilities: 1 week
- Low vulnerabilities: During regular maintenance
- Exposed secrets: **Immediate action required**

## Verification Checklist

After completing the manual steps, verify:

- [ ] Configuration files pushed to GitHub
- [ ] Secret scanning enabled in repository settings
- [ ] Dependabot alerts appear in Security tab
- [ ] Dependabot PRs are being created (if vulnerabilities exist)
- [ ] CodeQL workflow runs successfully on PRs
- [ ] CodeQL results appear in Security tab
- [ ] Branch protection rules configured (optional but recommended)
- [ ] Team members understand how to interpret security alerts (share docs/ci-cd/README.md)

## Troubleshooting

### Dependabot not creating PRs

**Possible causes:**
- Configuration file syntax error (check YAML formatting)
- No outdated dependencies (run `npm outdated` to verify)
- Dependabot disabled in repository settings

**Solution:**
1. Validate `.github/dependabot.yml` syntax
2. Check **Settings** → **Code security and analysis** → Dependabot is enabled
3. Manually trigger: **Security** tab → **Dependabot** → **Check for updates**

### CodeQL workflow failing

**Possible causes:**
- Node.js version mismatch
- Dependency installation failure
- Syntax errors in workflow file

**Solution:**
1. Check **Actions** tab for error details
2. Verify Node.js version matches CI workflow (v20)
3. Ensure `npm ci` completes successfully
4. Review workflow logs for specific errors

### Secret scanning not detecting secrets

**Possible causes:**
- Secret scanning not enabled
- Secret pattern not recognized by GitHub
- Private repository without Advanced Security license

**Solution:**
1. Verify secret scanning is enabled in settings
2. Check if the secret matches known patterns (GitHub tokens, AWS keys, etc.)
3. For private repos, ensure Advanced Security license is active

## Next Steps

After completing this task:

1. **Move task to done:**
   ```bash
   mv TASKS/in-progress/008_configure_github_security.md TASKS/done/008_configure_github_security.md
   ```

2. **Update task status** to mark all acceptance criteria as complete

3. **Communicate to team:**
   - Share the security scanning guide (`docs/ci-cd/README.md`)
   - Explain the new PR requirements
   - Set expectations for responding to security alerts

4. **Monitor effectiveness:**
   - Track number of vulnerabilities detected
   - Measure response times to security alerts
   - Review and refine security processes as needed

## References

- [GitHub Dependabot Documentation](https://docs.github.com/en/code-security/dependabot)
- [GitHub CodeQL Documentation](https://docs.github.com/en/code-security/code-scanning)
- [GitHub Secret Scanning Documentation](https://docs.github.com/en/code-security/secret-scanning)
- ADR-040: Security Scanning Strategy
- docs/ci-cd/README.md: Security Scanning Results Guide
