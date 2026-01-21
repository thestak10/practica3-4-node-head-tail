FROM node:20-alpine
WORKDIR /app
COPY package.json ./
COPY aplicacion.js ./
COPY head.html ./
COPY tail.html ./
EXPOSE 8080
CMD ["npm", "start"]
