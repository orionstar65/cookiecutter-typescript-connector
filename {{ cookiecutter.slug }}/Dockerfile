ARG GCLOUD_PROJECT="operations-214718"
ARG NODE_VERSION="22"

FROM us-docker.pkg.dev/${GCLOUD_PROJECT}/chainguarddirect/pryoninc.com/node:${NODE_VERSION} AS node

ARG NPM_REGISTRY="us-central1-npm.pkg.dev/operations-214718/pryon-ui-library"
ARG NPM_TOKEN

# Construct the filesystem
WORKDIR /app
COPY . .

# Install from package.json
USER root

RUN echo "//${NPM_REGISTRY}/:_authToken=${NPM_TOKEN}" >> .npmrc
RUN npm install
RUN npm run build
RUN rm -f .npmrc

# Run node server
USER node
ENTRYPOINT [ "npm" ]
CMD [ "run", "start" ]
