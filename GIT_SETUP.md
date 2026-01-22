# Git Repository Setup Instructions

Due to the workspace path containing special characters, please run these commands manually in your terminal:

## Step 1: Initialize Git Repository
```bash
git init
```

## Step 2: Add All Files
```bash
git add .
```

## Step 3: Create Initial Commit
```bash
git commit -m "Initial commit"
```

## Step 4: Add Remote Repository
```bash
git remote add origin https://github.com/Roshan1917/Vegas-25-Demo.git
```

If the remote already exists, update it with:
```bash
git remote set-url origin https://github.com/Roshan1917/Vegas-25-Demo.git
```

## Step 5: Set Main Branch
```bash
git branch -M main
```

## Step 6: Push to Remote
```bash
git push -u origin main
```

## Troubleshooting

If you encounter authentication issues:
- For HTTPS: You may need to use a personal access token instead of a password
- For SSH: Ensure your SSH key is added to your Git provider

If the remote already exists:
```bash
git remote set-url origin YOUR_REMOTE_URL
```
