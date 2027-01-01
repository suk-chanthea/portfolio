# Suk Chanthea Portfolio

Next.js portfolio built with TypeScript and Tailwind CSS.

## Project structure

```
app/                  Routing only (layout.tsx, page.tsx)
components/
  layout/             SiteHeader, SiteFooter
  sections/           One component per page section (Hero, About, Work, ...)
  cards/              Repeated items (ProjectCard, TimelineItem, EducationCard)
  ui/                 Small reusable pieces (ArrowIcon, SectionLabel, ...)
config/site.ts        Name, contact details, nav links, metadata
data/                 Page content: projects, experience, education, skills
types/portfolio.ts    Shared TypeScript types
```

To update content, edit the files in `data/` or `config/site.ts`.

## Run locally

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Run with Docker

The production image uses Next.js standalone output and listens on port `8080`.

```bash
docker build --platform linux/amd64 -t portfolio:local .
docker run --rm -p 8080:8080 portfolio:local
```

Open [http://localhost:8080](http://localhost:8080).

## Push the image to Docker Hub manually

The image is always named `<dockerhub-username>/portfolio`, the same name the
GitHub workflow and the DigitalOcean spec use.

### 1. Sign in

```bash
docker login -u <dockerhub-username>
```

When it asks for a password, use a Docker Hub
[access token](https://app.docker.com/settings/personal-access-tokens) with
**Read & Write** permission.

### 2. Build and push

Use the helper script:

```bash
./scripts/docker-push.sh 1.0.1 <dockerhub-username>
```

It builds one multi-platform image for **`linux/amd64` and `linux/arm64`** and
pushes two tags: `1.0.1` and `latest`. Docker Hub stores both architectures
under the same tag. Each machine pulls the one it needs: DigitalOcean and most
cloud servers use `amd64`, while Apple Silicon Macs and AWS Graviton use
`arm64`.

The script does the same as running:

```bash
# One-time setup: the default "docker" builder cannot push multi-platform
# images, so create a "docker-container" builder.
docker buildx create --name portfolio-builder --driver docker-container

docker buildx build \
  --builder portfolio-builder \
  --platform linux/amd64,linux/arm64 \
  -t <dockerhub-username>/portfolio:1.0.1 \
  -t <dockerhub-username>/portfolio:latest \
  --push .
```

Replace `<dockerhub-username>` with your real Docker Hub username, in
lowercase. Do not copy `USERNAME/myapp` from examples literally.

To build only one platform, set `PLATFORM`:

```bash
PLATFORM=linux/amd64 ./scripts/docker-push.sh 1.0.1 <dockerhub-username>
```

### Check the pushed platforms

```bash
docker buildx imagetools inspect <dockerhub-username>/portfolio:1.0.1
```

The output should list both `linux/amd64` and `linux/arm64`.

### Notes on multi-platform builds

- Docker Desktop emulates the platform your Mac is not (QEMU), so the
  emulated half of the build is slower. That is expected.
- A multi-platform image cannot be loaded into the local image list with
  `--load` on the default builder; push it, or build a single platform for
  local testing (see **Run with Docker**).
- DigitalOcean App Platform runs `amd64`. An `arm64`-only image fails there
  with `exec format error`, so always include `linux/amd64`.

### Common errors

| Error | Cause | Fix |
| ----- | ----- | --- |
| `invalid reference format: repository name must be lowercase` | The tag has capital letters, e.g. `USERNAME/myapp` | Use a lowercase tag such as `sukchanthea/portfolio:1.0.1` |
| `push access denied, repository does not exist or may require authorization` / `insufficient_scope` | The username in the tag is not your account (e.g. the `USERNAME` placeholder), or you are not signed in | Run `docker login` and tag the image with your own username |
| `unauthorized: access token has insufficient scopes` | The access token is read-only | Create a token with **Read & Write** permission |
| `exec format error` when the app starts on DigitalOcean | The image was built only for `arm64` | Include `linux/amd64` in `--platform` |
| `Multi-platform build is not supported for the docker driver` | The default builder was used | Use `--builder portfolio-builder` (the script does this) |

## Deploy with Docker Hub and DigitalOcean App Platform

The included GitHub Actions workflow builds an image for `amd64` and `arm64`,
pushes `latest` and the commit SHA tag to Docker Hub, then tells App Platform to
deploy the latest image. A Docker Hub push does not start an App Platform
deployment by itself, so the workflow starts one with `doctl`.

1. Create a Docker Hub repository named `portfolio`. Decide whether
   it should be public or private. For a private repository, enter its
   Docker Hub username and access token in the App Platform image registry
   credentials. Do not put the token in this repository.
2. In [`deploy/digitalocean-app.yaml`](./deploy/digitalocean-app.yaml), set
   `registry` to your Docker Hub username and `repository` to `portfolio`.
   The spec works as-is for a public image. For a private image, create the App
   Platform app in the control panel and enter the registry credentials there.
3. Push the image once (see above) so the `latest` tag exists, then create the
   App Platform app from the spec:

   ```bash
   doctl apps create --spec deploy/digitalocean-app.yaml
   ```

   App Platform runs the service on port `8080` in the Singapore region. Review
   the plan and pricing in DigitalOcean before creating the app.
4. Add these GitHub Actions repository secrets:
   - `DOCKERHUB_USERNAME`: your Docker Hub username (lowercase)
   - `DOCKERHUB_TOKEN`: a Docker Hub access token with permission to push
   - `DIGITALOCEAN_ACCESS_TOKEN`: a DigitalOcean API token with permission to
     deploy apps
   - `DIGITALOCEAN_APP_ID`: the ID of the App Platform app (`doctl apps list`)
5. Push to the `main` branch, or run **Publish and deploy container** manually
   from the GitHub Actions tab. The workflow publishes the image and starts the
   App Platform deployment.

Do not commit cloud credentials or Docker Hub access tokens.
