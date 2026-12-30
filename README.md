# Suk Chanthea Portfolio

Next.js portfolio built with TypeScript and Tailwind CSS.

## Run locally

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Run with Docker

The production image uses Next.js standalone output and listens on port `8080`.

```bash
docker build --platform linux/amd64 -t suk-chanthea-profile:local .
docker run --rm -p 8080:8080 suk-chanthea-profile:local
```

Open [http://localhost:8080](http://localhost:8080).

## Deploy with Docker Hub and DigitalOcean App Platform

The included GitHub Actions workflow builds an AMD64 image, pushes `latest`
and the commit SHA tag to Docker Hub, then asks App Platform to deploy the
latest image. Docker Hub image pushes do not trigger App Platform deployments
on their own, so the workflow explicitly starts one with `doctl`.

1. Create a Docker Hub repository named `suk-chanthea-profile`. Decide whether
   it should be public or private. For a private repository, configure its
   Docker Hub username and access token in the App Platform image registry
   credentials; do not put the token in this repository.
2. Set `registry` in [`deploy/digitalocean-app.yaml`](./deploy/digitalocean-app.yaml)
   to your Docker Hub username. The spec is ready for a public image. For a
   private image, create the App Platform app in the control panel and provide
   its registry credentials there.
3. Create the App Platform app from the spec (public image):

   ```bash
   doctl apps create --spec deploy/digitalocean-app.yaml
   ```

   App Platform runs the service on port `8080` in the Singapore region. Review
   the plan and pricing in DigitalOcean before creating the app.
4. Add these GitHub Actions repository secrets:
   - `DOCKERHUB_USERNAME`
   - `DOCKERHUB_TOKEN` — a Docker Hub access token with permission to push
   - `DIGITALOCEAN_ACCESS_TOKEN` — a DigitalOcean API token with permission to
     deploy apps
   - `DIGITALOCEAN_APP_ID` — the ID of the App Platform app
5. Push to the `main` branch or run **Publish and deploy container** manually
   from the GitHub Actions tab. The workflow publishes the image and triggers
   the App Platform deployment.

Do not commit cloud credentials or Docker Hub access tokens. The deployment
configuration is a starting point; creating the cloud app and configuring
account secrets are intentionally left to the account owner.
