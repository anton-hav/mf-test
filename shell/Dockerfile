FROM node:20-alpine AS build
ARG MF_BUTTON_URL
ENV VITE_MF_BUTTON_URL=$MF_BUTTON_URL
WORKDIR /app
EXPOSE 80

COPY package*.json ./

RUN npm install
COPY . .
RUN npm run build

FROM nginx:alpine AS final
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
CMD ["nginx", "-g", "daemon off;"]