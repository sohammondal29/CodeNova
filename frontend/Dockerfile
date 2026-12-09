# Stage 1: Build the React + Vite frontend
FROM node:22-alpine AS builder
WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

ARG VITE_CLERK_PUBLISHABLE_KEY
ARG VITE_STREAM_API_KEY
ARG VITE_API_URL
ARG VITE_SOCKET_URL=http://localhost:3000

RUN --mount=type=secret,id=frontend_env,target=/app/.env \
    sh -c '[ -n "$VITE_CLERK_PUBLISHABLE_KEY" ] || unset VITE_CLERK_PUBLISHABLE_KEY; [ -n "$VITE_STREAM_API_KEY" ] || unset VITE_STREAM_API_KEY; [ -n "$VITE_API_URL" ] || unset VITE_API_URL; [ -n "$VITE_SOCKET_URL" ] || unset VITE_SOCKET_URL; npm run build'

# Stage 2: Serve static assets via Nginx
FROM nginx:alpine AS runner
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=builder /app/dist /usr/share/nginx/html

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
