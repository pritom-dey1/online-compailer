# ---- Builder Stage ----
FROM node:20-bullseye-slim AS builder

WORKDIR /app

# Copy root package files and workspace structure
COPY package.json ./
COPY apps/server/package.json ./apps/server/
COPY shared/ ./shared/
COPY supabase/ ./supabase/

# Install dependencies
RUN npm install --workspace=apps/server

# Copy backend source
COPY apps/server/ ./apps/server/

# Build backend TypeScript
RUN cd apps/server && npx tsc -p tsconfig.json

# ---- Runtime Stage ----
FROM node:20-bullseye-slim AS runtime

# Install all required compiler runtimes
RUN apt-get update && apt-get install -y \
    gcc \
    g++ \
    python3 \
    python3-pip \
    openjdk-17-jdk \
    && ln -sf /usr/bin/python3 /usr/bin/python \
    && apt-get clean \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app

# Copy compiled output and node_modules from builder
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/apps/server/dist ./dist
COPY --from=builder /app/apps/server/package.json ./package.json
COPY --from=builder /app/shared ./shared

EXPOSE 5000

CMD ["node", "dist/server.js"]
