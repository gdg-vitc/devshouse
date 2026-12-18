# Devshouse-26 Marketing Site Contribution Guidelines

Welcome to the Devshouse-26 marketing website repo! This document provides a comprehensive guide for all team members on how to contribute to the project using GitHub. Follow these steps carefully to maintain code quality and avoid merge conflicts

---

## Branch Structure Overview

### Our Git Workflow

We use a **three-branch strategy** for this project:

```
prod (production) ← PR from staging
      ↑
staging ← PR from feature branches
      ↑
feature/issue-number-description ← Your work branch
```

### Branch Explanation

1. **prod (Production Branch)**
   - This is the live production code
   - Only stable, tested code should be here
   - Only merge from staging branch
   - This is the official release version

2. **staging (Staging/Testing Branch)**
   - This is where all features are integrated and tested
   - PRs from feature branches come here first
   - Acts as a testing ground before production
   - All changes must be reviewed before merging

3. **feature/issue-number-description (Feature/Work Branches)**
   - Individual branches created for each task/issue
   - Named with issue number for tracking
   - Example: `feature/123-navbar-responsive-design`
   - This is where YOU make your changes
   - Merges into staging first, never directly to prod

---

## Prerequisites and Setup

### What You Need

1. **Git** - Download and install from [git-scm.com](https://git-scm.com/)
2. **GitHub Account** - Access to the Devshouse-26 repository
3. **VS Code** - Recommended code editor [code.visualstudio.com](https://code.visualstudio.com/)

### Verify Git Installation

Open your terminal (Command Prompt, PowerShell, or Bash) and run:

```bash
git --version
```

You should see the Git version number. If not, install Git first.

### Configure Git (First Time Only)

Set up your Git identity:

```bash
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
```

Verify configuration:

```bash
git config --global user.name
git config --global user.email
```

---

## Summary Workflow

### Quick Reference for Complete Workflow

1. **Clone repo**

   ```bash
   git clone https://github.com/iammannat03/Devshouse-26.git
   cd Devshouse-26
   ```

2. **Create issue on GitHub**
   - Go to Issues tab
   - Click "New issue"
   - Assign to yourself

3. **Create feature branch**

   ```bash
   git checkout staging
   git pull origin staging
   git checkout -b feature/123-description
   ```

4. **Make changes**
   - Edit your assigned files
   - Test locally

5. **Commit changes**

   ```bash
   git add .
   git commit -m "[ISSUE-123] Description"
   ```

6. **Push to GitHub**

   ```bash
   git push origin feature/123-description
   ```

7. **Create PR to staging**
   - Go to Pull requests tab
   - Click "New pull request"
   - Base: staging, Compare: feature/123-description
   - Add description and request review

8. **Review and merge to staging**
   - Review your own changes
   - Address feedback
   - Merge to staging

9. **Create PR to production**
   - Create PR from staging to prod
   - Wait for final approval
   - Merge to prod

10. **Close issue**
    - Move to "Done" in project backlog
    - Close the issue

---

## Important Rules and Best Practices

### ⚠️ CRITICAL RULES

**1. NEVER work on prod or staging branches**

- Always create a feature branch
- Never commit directly to prod or staging

**2. ONLY modify assigned files**

- Check your issue assignment
- Don't touch other team members' files
- Ask before modifying shared files

**3. ALWAYS create a PR before merging**

- Don't merge your own code directly
- Get at least one code review
- Review your own changes first

**4. ALWAYS use staging as intermediate branch**

- Feature → Staging (first PR)
- Staging → prod (production PR)
- Never PR directly from feature to prod

**5. NEVER commit sensitive information**

- No API keys, passwords, secrets
- No personal information
- Use `.gitignore` for sensitive files

### Best Practices

#### Commit Messages

Follow **Conventional Commits** specification: https://www.conventionalcommits.org/en/v1.0.0/

✅ Good:

```bash
git commit -m "feat: add user authentication

- Implement login page
- Add password validation
- Store tokens securely
- Closes #123"

git commit -m "fix: resolve navbar alignment issue"

git commit -m "docs: update API documentation"
```

❌ Bad:

```bash
git commit -m "update"
git commit -m "fixes"
git commit -m "changes"
git commit -m "[ISSUE-123] update stuff"
```

#### Branch Names

```bash
# ✅ Good
feature/123-responsive-navbar
feature/456-fix-login-bug
feature/789-add-dark-mode

# ❌ Bad
feature/new-stuff
feature/test
my-branch
```

#### File Management

```bash
# ✅ Good
git add src/components/Navbar/Navbar.tsx
git add src/components/Navbar/Navbar.module.scss

# ❌ Bad
git add .  # Only if you're sure about all changes
```

#### Before Pushing

- ✅ Test your code locally
- ✅ Verify correct branch
- ✅ Review your changes
- ✅ No console errors
- ✅ Only modified assigned files

#### Code Review

- ✅ Review your own code first
- ✅ Request team review
- ✅ Address feedback promptly
- ✅ Be open to suggestions
- ✅ Provide constructive feedback to others

### Common Mistakes to Avoid

❌ **Mistake: Working on prod branch**

```bash
git checkout prod
# Don't do this!
```

✅ **Solution:**

```bash
git checkout -b feature/123-your-feature
```

---

❌ **Mistake: Modifying unrelated files**

```bash
# You were supposed to edit Navbar.tsx
# But you also edited Footer.tsx (not assigned)
git add .
git commit -m "updated navbar"
```

✅ **Solution:**

```bash
# Only add your assigned files
git add src/components/Navbar/Navbar.tsx
git commit -m "feat: update navbar component"
```

Follow Conventional Commits: https://www.conventionalcommits.org/en/v1.0.0/

---

❌ **Mistake: Merging without review**

```bash
# You created a PR but didn't wait for review
# You clicked merge immediately
```

✅ **Solution:**

```bash
# Wait for team members to review
# Address their feedback
# Then merge after approval
```

---

❌ **Mistake: Pushing to wrong branch**

```bash
git checkout feature/123-navbar
git push origin prod  # Wrong branch!
```

✅ **Solution:**

```bash
# Always verify current branch
git branch  # Check current branch
git push origin feature/123-navbar  # Push to correct branch
```

---

## Troubleshooting

### Problem: "Detached HEAD state"

**Cause:** You're not on a branch

**Solution:**

```bash
git checkout staging
git checkout -b feature/123-your-branch
```

---

### Problem: "Your branch is behind by X commits"

**Cause:** Remote has new commits you don't have

**Solution:**

```bash
git pull origin feature/123-navbar
```

---

### Problem: "Merge conflicts"

**Cause:** Same file modified by multiple people

**Solution:**

```bash
git pull origin staging  # Try to merge
# Open conflicting files
# Look for <<<<<<< ======= >>>>>>>
# Edit to keep correct code
git add conflicted-file.tsx
git commit -m "[ISSUE-123] Resolve merge conflict"
git push origin feature/123-navbar
```

---

### Problem: "Changes lost after stash"

**Cause:** Used `git stash drop` or `git stash clear`

**Prevention:**

```bash
# Be careful with stash commands
git stash list  # Always check first
git stash apply  # Don't use pop if unsure
```

---

### Problem: "Accidentally committed to prod"

**Cause:** Made changes on prod branch instead of feature branch

**Solution:**

```bash
# Create a new branch from current state
git branch feature/123-move-commits

# Reset prod to original state
git checkout prod
git reset --hard origin/prod

# Switch to your feature branch with commits
git checkout feature/123-move-commits
```

---

## Conclusion

Thank you for contributing to Devshouse-26! By following this guide, you ensure:

- ✅ Clean, organized codebase
- ✅ Easy code review process
- ✅ No merge conflicts
- ✅ Professional development workflow
- ✅ Team collaboration

**Happy coding! 🚀**

---

**Document Version:** 1.2
**Last Updated:** December 2025
