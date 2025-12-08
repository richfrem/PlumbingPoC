// capture_code_snapshot.js (v1.2 - Balanced)
// Purpose: To generate a balanced, LLM-friendly snapshot of the investment-copilot
// project. It captures all source code, configuration, and high-value documentation (ADRs, design guides)
// while excluding operational files to maintain a reasonable token count.

const fs = require('fs');
const path = require('path');
const { encode } = require('gpt-tokenizer'); // Assumes gpt-tokenizer is a dev dependency

const projectRoot = path.resolve(process.cwd());
const distilledOutputFile = path.join(projectRoot, 'code_snapshot.txt');

// --- CONFIGURATION: Balanced for Context and Conciseness ---
const excludeDirNames = new Set([
    '.cache',
    '.git',
    '.idea',
    '.netlify',
    '.next', // Next.js build output
    '.venv',
    '.vscode',
    'PROMPTS',
    'agents/feedback',
    'agents/feedback/archive',
    'build',
    'coverage',
    'coverage-report', // Test coverage reports
    'dist',
    'docs/screenshots',
    'docs/screenshots_redacted',
    'environments',
    'generated', // Common for generated code (e.g., ORM, API clients)
    'logs', // Application logs
    'node_modules',
    'out',
    'playwright-report',
    'public', // Often contains compiled/optimized assets
    'scripts',
    'storybook-static', // Storybook build output
    'supabase',
    'supabase/.temp',
    'temp',
    'test-results',
    'tmp',
    'vendor', // Third-party dependencies not managed by npm/yarn
]);

// Exclude operational directories, but allow documentation directories.
const excludeRelativePaths = [
    './src/lib/prisma-client/',
    './agents/feedback/',
];

const alwaysExcludeFiles = new Set([
    'code_snapshot.txt',
    'all_markdown_and_code_snapshot_llm_distilled.txt',
    '.gitignore',
    '.DS_Store',
    '.env',
    'package-lock.json',
    'yarn.lock', // Package manager lock file
    'pnpm-lock.yaml', // Package manager lock file
    '.npmrc', // npm configuration file
    '.nvmrc', // Node version manager configuration file
    'next-env.d.ts', // Next.js generated type declarations
    'CHANGELOG.md', // Change log file
    'LICENSE', // License file
    'capture_code_snapshot.js',
    'README.md', // Exclude the main README to save tokens, as ADRs are more important.
]);

// Exclude Prisma client runtime files to reduce token count
const excludePrismaRuntime = true;

// CRITICAL CHANGE: .md is now included, and we will rely on directory exclusions
// to control which markdown files are captured.
const allowedExtensions = ['.md', '.tsx', '.ts', '.js', '.json', '.prisma', '.css', '.html', '.sh'];
const imageExtensions = ['.png', '.jpg', '.jpeg', '.gif', '.bmp', '.svg', '.webp'];
// --- END CONFIGURATION ---

const fileSeparatorStart = '--- START OF FILE';
const fileSeparatorEnd = '--- END OF FILE';

function appendFileContent(filePath, basePath) {
    const relativePath = './' + path.relative(basePath, filePath).replace(/\\/g, '/');
    const fileContent = fs.readFileSync(filePath, 'utf8');

    return `${fileSeparatorStart} ${relativePath} ---\n\n${fileContent}\n${fileSeparatorEnd} ---\n\n`;
}

console.log(`[INFO] Starting balanced snapshot scan of: ${projectRoot}`);

try {
    const fileTreeLines = [];
    let distilledContent = '';
    let filesCaptured = 0;
    let itemsSkipped = 0;

    const traverseAndCapture = (currentPath) => {
        const baseName = path.basename(currentPath);
        const relativePath = path.relative(projectRoot, currentPath).replace(/\\/g, '/');

        if (fs.statSync(currentPath).isDirectory()) {
            if (excludeDirNames.has(baseName) || excludeRelativePaths.some(p => ('./' + relativePath + '/').startsWith(p))) {
                itemsSkipped++;
                return;
            }
            if (relativePath) {
                fileTreeLines.push('./' + relativePath + '/');
            }
            fs.readdirSync(currentPath).sort().forEach(item => {
                traverseAndCapture(path.join(currentPath, item));
            });
        } else if (fs.statSync(currentPath).isFile()) {
            const ext = path.extname(baseName).toLowerCase();
            if (alwaysExcludeFiles.has(baseName) || !allowedExtensions.includes(ext) || imageExtensions.includes(ext)) {
                itemsSkipped++;
                return;
            }
            // Skip Prisma client runtime files to reduce token count
            if (excludePrismaRuntime && relativePath.startsWith('./src/lib/prisma-client/runtime/')) {
                itemsSkipped++;
                return;
            }
            if (relativePath) {
                fileTreeLines.push('./' + relativePath);
            }
            distilledContent += appendFileContent(currentPath, projectRoot);
            filesCaptured++;
        }
    }

    traverseAndCapture(projectRoot);

    const fileTreeContent = '# Directory Structure (relative to project root)\n' + fileTreeLines.map(line => '  ' + line).join('\n') + '\n\n';
    const header = `# Investment Co-Pilot Balanced Snapshot\n\nGenerated On: ${new Date().toISOString()}\n\n{TOKEN_COUNT_PLACEHOLDER}\n\n`;
    const finalContent = header + fileTreeContent + distilledContent;
    const tokenCount = encode(finalContent).length;
    const finalContentWithToken = finalContent.replace('{TOKEN_COUNT_PLACEHOLDER}', `# Mnemonic Weight (Token Count): ~${tokenCount.toLocaleString()} tokens`);

    fs.writeFileSync(distilledOutputFile, finalContentWithToken, 'utf8');

    console.log(`\n[SUCCESS] Balanced snapshot generated: ${distilledOutputFile}`);
    console.log(`[METRIC] Total Token Count: ~${tokenCount.toLocaleString()} tokens`);
    console.log(`[STATS] Files Captured: ${filesCaptured} | Items Skipped: ${itemsSkipped}`);

} catch (err) {
    console.error(`[FATAL] Error generating snapshot: ${err.message}`);
}
