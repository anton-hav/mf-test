# stage 1: build all apps
FROM node:20-alpine AS builder
ARG APP_UID
USER $APP_UID
ARG MF_BUTTON_URL
ENV VITE_MF_BUTTON_URL=$MF_BUTTON_URL
WORKDIR /app

# shell
WORKDIR /app/shell
COPY shell/package*.json ./
RUN npm install
COPY shell/ ./
RUN npm run build

# mf_button
WORKDIR /app/mf-button
COPY mf-button/package*.json ./
RUN npm install
COPY mf-button/ ./
RUN npm run build

# stage 2: serve all apps with nginx
FROM nginx:alpine
ARG APP_UID
USER $APP_UID

COPY --from=builder /app/shell/dist /usr/share/nginx/html
COPY --from=builder /app/mf-button/dist /usr/share/nginx/html/mf-button

# copy custom nginx config
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
