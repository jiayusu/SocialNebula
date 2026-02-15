# 后端服务 Dockerfile

FROM node:18-alpine AS base

# 安装 pnpm
RUN npm install -g pnpm

# 构建阶段
FROM base AS builder
WORKDIR /app

# 复制 package 文件
COPY package.json pnpm-lock.yaml* ./
COPY apps/server/package.json ./apps/server/
COPY packages/core/package.json ./packages/core/

# 安装依赖
RUN pnpm install --frozen-lockfile

# 复制源代码
COPY . .

# 构建
RUN pnpm --filter @social-nebula/core build
RUN pnpm --filter @social-nebula/server build

# 生产阶段
FROM base AS runner
WORKDIR /app

ENV NODE_ENV=production

# 复制构建产物
COPY --from=builder /app/apps/server/dist ./dist
COPY --from=builder /app/apps/server/package.json ./
COPY --from=builder /app/packages/core/dist ./node_modules/@social-nebula/core/dist
COPY --from=builder /app/packages/core/package.json ./node_modules/@social-nebula/core/

# 只安装生产依赖
RUN pnpm install --prod --frozen-lockfile

EXPOSE 4000

CMD ["node", "dist/index.js"]
