FROM docker.io/library/node:26-alpine@sha256:0b8e30cad39525bc7475b098af04fae90f37a981945a51bc129288087ec9129f

WORKDIR /app

COPY package.json index.js /app/

RUN npm set progress=false && \
    npm config set depth 0 && \
    npm install --omit=dev && \
    npm audit fix

ENV PORT=8080

EXPOSE $PORT

CMD [ "npm", "start" ]
