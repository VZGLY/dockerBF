FROM node:24-alpine3.22

WORKDIR /app

COPY package.json .

RUN npm i

COPY . .

EXPOSE 3000

CMD ["npm", "run", "start"]
# CMD ['node', 'app.js']