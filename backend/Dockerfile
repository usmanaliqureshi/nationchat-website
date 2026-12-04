# NationCHAT webchat gateway.
# Small, non-root image: production dependencies only, no build tools.
FROM node:22-alpine

ENV NODE_ENV=production
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci --omit=dev --no-audit --no-fund && npm cache clean --force

COPY server.js disposable_domains.txt ./

# The official image ships an unprivileged "node" user (uid 1000).
RUN mkdir -p /app/logs && chown node:node /app/logs
USER node

EXPOSE 3001
HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
    CMD node -e "fetch('http://127.0.0.1:3001/health').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"

CMD ["node", "server.js"]
