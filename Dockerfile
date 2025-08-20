# Builder stage for Remix build
FROM node:21-alpine3.19 AS builder

RUN corepack enable

# Install dependencies for building Remix application
RUN apk add --update --no-cache python3 make g++ \
    && rm -rf /var/cache/apk/*

WORKDIR /app

# Install dependencies using pnpm
COPY package.json pnpm-lock.yaml .env ./
RUN pnpm store prune  
RUN --mount=type=cache,id=pnpm,target=/pnpm/store pnpm install --frozen-lockfile

# Copy source files and build Remix app
COPY . .
RUN pnpm run build

# Runtime stage for Remix app
FROM node:21-alpine3.19

RUN corepack enable

# Install curl (for health check)
RUN apk --update --no-cache add curl

USER node
WORKDIR /app

# Copy built app from the builder stage
COPY --from=builder /app/build /app/build
COPY --from=builder /app/node_modules /app/node_modules
COPY --from=builder /app/public /app/public
COPY --from=builder /app/package.json /app/package.json
COPY --from=builder /app/.env /app/.env

# Healthcheck for the Remix app
HEALTHCHECK --interval=10s --timeout=3s --start-period=10s \
    CMD curl --fail http://localhost:3000 || exit 1

# Command to start Remix server
CMD ["pnpm", "start"]
