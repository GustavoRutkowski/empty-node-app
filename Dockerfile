FROM node:22

WORKDIR /app

COPY package*.json ./
RUN npm install
COPY . .

EXPOSE 3000 8080

CMD sh -c "npm run ${NODE_ENV}:build & npm run ${NODE_ENV}:api & npm run ${NODE_ENV}:site"
