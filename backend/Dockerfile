FROM oven/bun:1
WORKDIR /app

COPY package.json bun.lock ./
COPY prisma ./prisma
RUN --mount=type=cache,target=/root/.bun/install/cache \
    bun install --frozen-lockfile

COPY . .
RUN --mount=type=cache,target=/root/.bun/install/cache \
    bunx prisma generate && bun run build

ENV NODE_ENV=production
ENV PORT=8009
EXPOSE 8009

CMD ["sh", "-c", "bunx prisma migrate deploy && bun run dist/src/main.js"]
