FROM node:22-bookworm-slim

WORKDIR /app

RUN chown node:node /app

USER node

COPY --chown=node:node package*.json ./
COPY --chown=node:node prisma ./prisma/
COPY --chown=node:node prisma.config.ts ./

RUN npm config set fetch-retries 5 \
 && npm config set fetch-retry-mintimeout 20000 \
 && npm config set fetch-retry-maxtimeout 120000 \
 && npm config set fetch-timeout 600000 \
 && npm ci --ignore-scripts

RUN DATABASE_URL="postgresql://user:pass@localhost:5432/db" \
    ./node_modules/.bin/prisma generate

RUN npm prune --omit=dev --ignore-scripts

COPY --chown=node:node server.js projects.js skills.js profile.js sqs.js floci-init.js ./

EXPOSE 4000

CMD ["node", "server.js"]
