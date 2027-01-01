# Deploying the portfolio

```
git push (main) ─▶ GitHub Actions ─▶ lint + types ─▶ build image ─▶ ghcr.io/neostefan/portfolio:latest
                                                                 └─▶ Dokploy API: redeploy ─▶ the VPS pulls and restarts
```

The same pipeline as BudgetPal, without a database. Nothing is built on the VPS.

## 1. GitHub (once)

1. The repository is **`neostefan/portfolio`**. The image takes its name from it.
2. **Settings → Secrets and variables → Actions → Variables**: add `SITE_URL`, e.g. `https://your-domain`. It's fixed in
   at build time, so a change needs a new build.
3. Push to `main`.
   The first run publishes the image and skips the deploy, because the Dokploy secrets aren't there yet.

## 2. Dokploy (once)

1. The VPS must be able to pull from `ghcr.io`. If BudgetPal's `docker login ghcr.io` is still in place on the same VPS,
   it covers this image too. Otherwise follow step 2 of BudgetPal's DEPLOY.md.
2. **Create service → Compose**. Source: GitHub, `neostefan/portfolio`, branch `main`, Compose path
   `./docker-compose.prod.yml`. Leave **Autodeploy off**: GitHub Actions deploys once the image exists.
3. **Domains**: add the domain → service `portfolio-app`, port `3000`, HTTPS on. Point the domain's DNS at the VPS.
4. **Deploy** once by hand. `https://your-domain/api/health` should answer `{"ok":true}`.

## 3. Connect GitHub Actions to Dokploy (once)

In GitHub → **Settings → Secrets and variables → Actions → Secrets**:

- `DOKPLOY_URL`: the Dokploy panel's address (same as BudgetPal)
- `DOKPLOY_API_KEY`: Dokploy → Settings → Profile → API keys
- `DOKPLOY_COMPOSE_ID`: the last part of this Compose service's page address (**not** BudgetPal's)

Re-run the latest **Build and deploy** run. From then on, every push to `main` goes live.

## Roll back

Set `APP_IMAGE_TAG` (e.g. `sha-1a2b3c4`) in Dokploy's Environment tab and redeploy. Set it back to `latest` afterwards.
