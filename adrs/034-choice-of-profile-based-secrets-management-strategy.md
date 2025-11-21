# ADR-034: Choice of Profile-Based Secrets Management Strategy

**Date:** 2025-11-21

**Status:** Decided & Implemented

## Context

The PlumbingPOC project handles multiple sensitive API keys and credentials (OpenAI, Gemini, Twilio, Stripe, Resend, etc.) that are required for both backend and frontend operations. Initially, all secrets were stored in the `.env` file, which posed several risks:

1. **Accidental Commits**: Despite `.gitignore` and pre-commit hooks, developers could accidentally expose secrets
2. **Shared Credentials**: Team members sharing `.env` files via insecure channels
3. **Environment Inconsistency**: Different environments (development, CI/CD, production) requiring different secret management approaches
4. **Limited Portability**: Secrets tied to project directory rather than developer environment

We needed a solution that:
- Keeps backend secrets completely out of the repository
- Works across macOS, Windows, and WSL/Ubuntu environments
- Maintains compatibility with Vite's build-time environment variable requirements
- Provides clear documentation for new developers

## Decision

We will use **OS-level profile-based secrets management** where backend secrets are stored in the user's shell profile (macOS/Linux) or User Environment Variables (Windows), while frontend `VITE_*` variables remain in `.env` files since they are bundled into client-side JavaScript anyway.

The solution consists of:

- **Backend Secrets**: Stored in `~/.zshrc` (macOS), `~/.bashrc` (Linux), or Windows User Environment Variables
- **Frontend Variables**: Remain in `.env` file (exposed in browser bundle regardless)
- **Configuration Variables**: Non-secret config stays in `.env` (ports, URLs, feature flags)
- **Documentation**: Comprehensive guide in `docs/WSL_SECRETS_CONFIGURATION.md`
- **Template**: `.env.example` with placeholders and setup instructions

## Implementation

### Backend Secrets (in User Profile)

**macOS/Linux (`~/.zshrc` or `~/.bashrc`):**
```bash
# API Keys
export GEMINI_API_KEY="<REDACTED>"
export OPENAI_API_KEY="<REDACTED>"
export RESEND_API_KEY="<REDACTED>"
export HUGGING_FACE_TOKEN="<REDACTED>"

# Twilio Configuration
export TWILIO_ACCOUNT_SID="<REDACTED>"
export TWILIO_AUTH_TOKEN="<REDACTED>"
export TWILIO_DEFAULT_ADMIN_NUMBER="+1234567890"
export TWILIO_PHONE_NUMBER="+1234567890"

# Stripe Secret Key
export STRIPE_SECRET_KEY="<REDACTED>"
```

**Windows (User Environment Variables + WSLENV):**
1. Add variables via System Properties → Environment Variables
2. Configure `WSLENV` to pass variables to WSL:
   ```powershell
   [Environment]::SetEnvironmentVariable("WSLENV", "VAR1:VAR2:VAR3", "User")
   ```

### Frontend Variables (in `.env`)

```dotenv
# Frontend VITE_* variables (bundled at build time)
VITE_GOOGLE_MAPS_API_KEY=<REDACTED>
VITE_GOOGLE_MAPS_ID=<REDACTED>
VITE_STRIPE_PUBLISHABLE_KEY=<REDACTED>
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=<REDACTED>
```

### Monorepo Symlink Configuration

For Vite to read `.env` in a monorepo structure:
```bash
ln -s ../../.env packages/frontend/.env
```

### Documentation Structure

Created comprehensive documentation in `docs/WSL_SECRETS_CONFIGURATION.md`:
- Step-by-step setup for macOS, Windows, and WSL
- Explanation of how environment variables work in each OS
- Troubleshooting guide for common issues
- Verification commands to test setup

## Consequences

### Pros:
- **Maximum Security**: Backend secrets never touch the repository
- **Cross-Platform**: Works on macOS, Windows, and Linux/WSL
- **Developer-Specific**: Each developer manages their own credentials
- **Defense in Depth**: Even if `.gitignore` fails, secrets aren't in `.env`
- **CI/CD Compatible**: Secrets can be injected via environment variables
- **Clear Separation**: Backend secrets vs frontend public keys clearly distinguished
- **Onboarding**: `.env.example` provides clear template for new developers
- **Audit Trail**: Profile-based secrets are tied to user accounts

### Cons:
- **Initial Setup**: Requires one-time configuration per developer
- **Learning Curve**: Developers must understand OS-level environment variables
- **Debugging**: Harder to verify which secrets are loaded (requires `printenv`)
- **Vite Limitation**: Frontend `VITE_*` vars still need to be in `.env` file
- **Monorepo Complexity**: Requires symlink for frontend package to access `.env`

### Security Benefits:
- **No Repository Exposure**: Backend secrets physically cannot be committed
- **Per-Developer Isolation**: Each developer has their own credentials
- **Credential Rotation**: Easy to update secrets without touching repository
- **Audit Capability**: OS-level tracking of who has access to secrets
- **Compliance**: Meets security best practices for secret management

### Maintenance Benefits:
- **Reduced Risk**: Pre-commit hooks have less to catch
- **Clear Documentation**: Single source of truth in `WSL_SECRETS_CONFIGURATION.md`
- **Template-Based**: `.env.example` stays in sync with actual requirements
- **Version Control**: Configuration structure versioned, values are not

## Alternatives Considered

### **Hardcoded in `.env` (Original Approach)**:
- **Pros**: Simple, all secrets in one place, easy to share
- **Cons**: High risk of accidental commits, secrets in repository history
- **Rejected**: Too risky despite pre-commit hooks

### **HashiCorp Vault**:
- **Pros**: Enterprise-grade secret management, audit logs, dynamic secrets
- **Cons**: Overkill for small team, requires infrastructure, complex setup
- **Rejected**: Too complex for current project scale

### **AWS Secrets Manager / Azure Key Vault**:
- **Pros**: Cloud-native, integrated with cloud services, automatic rotation
- **Cons**: Vendor lock-in, requires cloud infrastructure, adds latency
- **Rejected**: Project not tied to specific cloud provider

### **dotenv-vault**:
- **Pros**: Encrypted `.env` files, team collaboration, version control
- **Cons**: Third-party service dependency, monthly cost, learning curve
- **Rejected**: Adds external dependency and cost

### **Git-crypt**:
- **Pros**: Encrypts files in repository, transparent to developers
- **Cons**: Requires GPG setup, key management complexity, all-or-nothing encryption
- **Rejected**: Complexity outweighs benefits for this use case

### **Environment-Specific `.env` Files**:
- **Pros**: Different files for dev/staging/prod, clear separation
- **Cons**: Still in repository, requires careful `.gitignore` management
- **Rejected**: Doesn't solve root problem of secrets in repository

## Usage Guidelines

### For New Developers:

1. **Clone Repository**:
   ```bash
   git clone <repository-url>
   cd PlumbingPOC
   ```

2. **Copy Template**:
   ```bash
   cp .env.example .env
   ```

3. **Set Up Profile Secrets** (macOS):
   ```bash
   # Edit your shell profile
   nano ~/.zshrc

   # Add exports for backend secrets (see docs/WSL_SECRETS_CONFIGURATION.md)

   # Reload profile
   source ~/.zshrc
   ```

4. **Verify Setup**:
   ```bash
   printenv OPENAI_API_KEY
   printenv GEMINI_API_KEY
   # Should show your actual keys
   ```

5. **Update `.env`**:
   - Fill in frontend `VITE_*` variables
   - Leave backend secrets empty (they come from profile)

### For CI/CD:

- **GitHub Actions**: Use repository secrets
  ```yaml
  env:
#     OPENAI_API_KEY: <REDACTED>
#     GEMINI_API_KEY: <REDACTED>
  ```

- **Netlify**: Configure environment variables in dashboard
- **Docker**: Pass via `-e` flags or `docker-compose.yml` environment section

### For Windows Users:

1. Set User Environment Variables via System Properties
2. Configure `WSLENV` to expose variables to WSL
3. Restart terminal/VS Code to pick up changes
4. Verify with `printenv` in WSL

### Verification Commands:

```bash
# Test all backend secrets
printenv | grep -E "(GEMINI|OPENAI|TWILIO|STRIPE|RESEND)"

# Test frontend variables (from .env)
grep "VITE_" .env
```

## Migration Path

For existing projects moving to this approach:

1. **Backup Current `.env`**:
   ```bash
   cp .env .env.backup
   ```

2. **Extract Backend Secrets**:
   - Copy backend secret values from `.env`
   - Add to `~/.zshrc` as exports

3. **Update `.env`**:
   - Clear backend secret values
   - Keep frontend `VITE_*` variables
   - Keep configuration variables

4. **Create `.env.example`**:
   - Copy structure from `.env`
   - Replace values with placeholders

5. **Test Application**:
   ```bash
   source ~/.zshrc
   npm run dev
   ```

6. **Update Documentation**:
   - Add setup instructions to README
   - Link to `WSL_SECRETS_CONFIGURATION.md`

## Related Documentation

- `docs/WSL_SECRETS_CONFIGURATION.md` - Complete setup guide
- `.env.example` - Template for new developers
- `ADR-031` - Secrets detection with pre-commit hooks
- [Vite Environment Variables](https://vitejs.dev/guide/env-and-mode.html)
- [Node.js process.env](https://nodejs.org/api/process.html#processenv)

## Future Considerations

- **Secret Rotation**: Document process for rotating credentials
- **Team Onboarding**: Create automated setup script
- **CI/CD Integration**: Standardize secret injection across platforms
- **Monitoring**: Add alerts for missing environment variables
- **Vault Migration**: Consider Vault if team grows beyond 10 developers
