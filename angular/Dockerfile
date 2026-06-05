FROM node:24 AS build

WORKDIR /app

COPY package.json ./

RUN npm i

COPY . . 

ARG API_URL
ENV NG_APP_API_URL=$API_URL

RUN npm run build

# ---------- #

FROM nginx:1.27-alpine

COPY --from=build /app/dist/angular-erp-front/browser /usr/share/nginx/html

EXPOSE 80