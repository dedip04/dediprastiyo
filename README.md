# Dedi Prastiyo — Personal IT Learning Hub

A Docusaurus-based technical learning hub for documenting notes, labs, experiments, troubleshooting, and project write-ups across DevOps, Linux, Networking, Cybersecurity, and Cloud Infrastructure.

## Important: domain vs hosting

The domain `dediprastiyo.my.id` is registered at IDwebhost. This repository does not mean hosting is already purchased. GitHub Pages will be the static hosting platform (free for a public repository) once it is configured and deployed.

## Local setup

Requirements: Node.js and npm.

```bash
npm install
npm run start
```

Build the static site:

```bash
npm run build
```

## Publish with GitHub Pages

1. Create a public GitHub repository named `dediprastiyo-learning-hub` under `dedip04`.
2. Upload the contents of this folder to the repository root.
3. Push/commit to the `main` branch.
4. Open repository **Settings → Pages** and choose **GitHub Actions** as the build and deployment source.
5. The workflow in `.github/workflows/deploy.yml` will install dependencies, build Docusaurus, and deploy the `build` folder.
6. In Pages settings, set the custom domain to `dediprastiyo.my.id`. Keep the `CNAME` file in the repository root.

## DNS at IDwebhost

After configuring the custom domain in GitHub Pages, add these records in the domain's DNS management:

| Type | Host | Value |
|---|---|---|
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| CNAME | www | dedip04.github.io |

Remove conflicting old records for `@` and `www` only if they point to an old web host. Do not change MX records if domain email is in use. DNS propagation can take time. Once GitHub Pages verifies the domain and HTTPS is available, enable **Enforce HTTPS**.

## Content publishing approach

Add Markdown articles under `docs/`:
- `docs/devops/`
- `docs/linux/`
- `docs/networking/`
- `docs/cybersecurity/`
- `docs/cloud/`
- `docs/projects/`

Use a consistent structure: objective, prerequisites, lab environment, steps, commands/configuration, validation, troubleshooting, lessons learned, and references.

## Accuracy and security

- Label unfinished labs as planned or in progress.
- Only mark projects completed after verifying the steps and results.
- Never commit passwords, API tokens, SSH private keys, cloud credentials, or other secrets.
- Only publish screenshots and configuration details that are safe to share.
