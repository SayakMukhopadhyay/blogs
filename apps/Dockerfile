# syntax=docker/dockerfile:1.7

ARG NODE_VERSION=26.13.0
ARG NGINX_VERSION=1.30.7

FROM docker.io/node:${NODE_VERSION}-trixie-slim AS builder

USER node
RUN mkdir -p /home/node/workspace
WORKDIR /home/node/workspace

COPY --from=workspace --chown=node:node package.json package-lock.json ./
COPY --from=workspace --chown=node:node apps/sayakm-me/package.json apps/sayakm-me/package.json
COPY --from=workspace --chown=node:node apps/cmdrgarud-blog/package.json apps/cmdrgarud-blog/package.json
COPY --from=workspace --chown=node:node apps/garudkarmadei-blog/package.json apps/garudkarmadei-blog/package.json
COPY --from=workspace --chown=node:node packages/blog-theme/package.json packages/blog-theme/package.json

RUN npm ci --ignore-scripts

ARG BLOG_APP

COPY --from=workspace --chown=node:node tsconfig.base.json ./
COPY --from=workspace --chown=node:node packages/blog-theme/ packages/blog-theme/
COPY --chown=node:node ${BLOG_APP}/ apps/${BLOG_APP}/

RUN npm run build --workspace "@sayakm/${BLOG_APP}"

FROM docker.io/nginx/nginx-unprivileged:${NGINX_VERSION}-trixie AS production

ARG NGINX_VERSION
ARG BLOG_APP
ARG BLOG_IMAGE_TITLE=${BLOG_APP}
ARG BLOG_IMAGE_DESCRIPTION="Static blog"
ARG BLOG_IMAGE_URL=https://github.com/SayakMukhopadhyay/blogs

# Clear the inherited NGINX license label for the separately licensed blog export.
LABEL org.opencontainers.image.authors="Sayak Mukhopadhyay" \
      org.opencontainers.image.url="${BLOG_IMAGE_URL}" \
      org.opencontainers.image.licenses="" \
      org.opencontainers.image.title="${BLOG_IMAGE_TITLE}" \
      org.opencontainers.image.description="${BLOG_IMAGE_DESCRIPTION}" \
      org.opencontainers.image.base.name="docker.io/nginx/nginx-unprivileged:${NGINX_VERSION}-trixie"

COPY --chown=nginx:nginx --from=builder /home/node/workspace/apps/${BLOG_APP}/out/ /usr/share/nginx/html/
COPY --chown=nginx:nginx nginx.conf /etc/nginx/conf.d/default.conf

USER nginx
EXPOSE 8080
