# deps
FROM node:20-alpine AS deps
WORKDIR /app
COPY package*.json ./
RUN npm ci

# build
FROM node:20-alpine AS build
WORKDIR /app

# package.json wird für npm run build benötigt
COPY package*.json ./

# node_modules aus deps
COPY --from=deps /app/node_modules ./node_modules

# sources
COPY tsconfig*.json ./
COPY src ./src

RUN npm run build

# runtime
FROM node:20-alpine AS runtime
WORKDIR /app
ENV NODE_ENV=production

RUN addgroup -S app && adduser -S app -G app

COPY package*.json ./
RUN npm ci --omit=dev && npm cache clean --force

COPY --from=build /app/dist ./dist

USER app
EXPOSE 4000
CMD ["node", "dist/index.js"]