# syntax=docker/dockerfile:1.7

ARG NODE_VERSION=26.13.0
ARG NGINX_VERSION=1.30.7

FROM docker.io/node:${NODE_VERSION}-trixie-slim AS builder

USER node
RUN mkdir -p /home/node/workspace
WORKDIR /home/node/workspace

COPY --chown=node:node package.json package-lock.json ./
RUN npm ci --ignore-scripts

ARG BLOG_SITE

COPY --chown=node:node next.config.js postcss.config.js source.config.ts tsconfig.json ./
COPY --chown=node:node app/ app/
COPY --chown=node:node components/ components/
COPY --chown=node:node lib/ lib/
COPY --chown=node:node scripts/ scripts/
COPY --chown=node:node content/${BLOG_SITE}/ content/${BLOG_SITE}/

RUN npm run build -- "${BLOG_SITE}"

FROM docker.io/nginx/nginx-unprivileged:${NGINX_VERSION}-trixie AS production

ARG NGINX_VERSION
ARG BLOG_SITE
ARG BLOG_IMAGE_TITLE=${BLOG_SITE}
ARG BLOG_IMAGE_DESCRIPTION="Static blog"
ARG BLOG_IMAGE_URL=https://github.com/SayakMukhopadhyay/blogs

# Clear the inherited NGINX license label for the separately licensed blog export.
LABEL org.opencontainers.image.authors="Sayak Mukhopadhyay" \
      org.opencontainers.image.url="${BLOG_IMAGE_URL}" \
      org.opencontainers.image.licenses="" \
      org.opencontainers.image.title="${BLOG_IMAGE_TITLE}" \
      org.opencontainers.image.description="${BLOG_IMAGE_DESCRIPTION}" \
      org.opencontainers.image.base.name="docker.io/nginx/nginx-unprivileged:${NGINX_VERSION}-trixie"

COPY --chown=nginx:nginx --from=builder /home/node/workspace/out/ /usr/share/nginx/html/
COPY --chown=nginx:nginx nginx.conf /etc/nginx/conf.d/default.conf

USER nginx
EXPOSE 8080
