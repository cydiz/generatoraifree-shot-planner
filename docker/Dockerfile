FROM node:22-alpine

WORKDIR /app
COPY --chown=node:node LICENSE README.md package.json index.js index.d.ts ./
COPY --chown=node:node src ./src
COPY --chown=node:node bin ./bin
COPY --chown=node:node examples ./examples

RUN chmod +x /app/bin/shot-planner.js
USER node

ENTRYPOINT ["node", "/app/bin/shot-planner.js"]
CMD ["--help"]
