# build
FROM node:20-alpine AS build
WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .

# if you use VITE_API_BASE in your frontend, you can pass it at build time
ARG VITE_API_BASE=/api/items
ENV VITE_API_BASE=$VITE_API_BASE

RUN npm run build

# ---- serve ----
FROM nginx:1.27-alpine AS serve

# SPA: all routes should serve index.html
COPY nginx.conf /etc/nginx/conf.d/default.conf

# static assets
COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]