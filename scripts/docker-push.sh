#!/usr/bin/env bash
# Build the production image for linux/amd64 and linux/arm64 and push it to
# Docker Hub as one multi-platform image.
#
# Usage:
#   ./scripts/docker-push.sh <version> [dockerhub-username]
#
# Example:
#   ./scripts/docker-push.sh 1.0.1 sukchanthea
#
# The username can also come from the DOCKERHUB_USERNAME environment variable.
set -euo pipefail

VERSION="${1:-}"
USERNAME="${2:-${DOCKERHUB_USERNAME:-}}"
REPOSITORY="${REPOSITORY:-portfolio}"
PLATFORM="${PLATFORM:-linux/amd64,linux/arm64}"
BUILDER="${BUILDER:-portfolio-builder}"

if [[ -z "$VERSION" || -z "$USERNAME" ]]; then
  echo "Usage: $0 <version> [dockerhub-username]" >&2
  echo "   or: DOCKERHUB_USERNAME=<name> $0 <version>" >&2
  exit 1
fi

if [[ "$USERNAME" == "USERNAME" ]]; then
  echo "Error: replace the USERNAME placeholder with your Docker Hub username." >&2
  exit 1
fi

# Docker image references must be lowercase.
USERNAME="$(echo "$USERNAME" | tr '[:upper:]' '[:lower:]')"
IMAGE="docker.io/${USERNAME}/${REPOSITORY}"

# The default "docker" builder cannot push multi-platform images, so use a
# "docker-container" builder. Create it the first time the script runs.
if ! docker buildx inspect "$BUILDER" >/dev/null 2>&1; then
  echo "Creating buildx builder ${BUILDER}"
  docker buildx create --name "$BUILDER" --driver docker-container >/dev/null
fi
docker buildx inspect "$BUILDER" --bootstrap >/dev/null

echo "Building and pushing ${IMAGE}:${VERSION} and ${IMAGE}:latest (${PLATFORM})"

docker buildx build \
  --builder "$BUILDER" \
  --platform "$PLATFORM" \
  -t "${IMAGE}:${VERSION}" \
  -t "${IMAGE}:latest" \
  --push \
  .
