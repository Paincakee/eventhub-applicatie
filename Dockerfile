ARG NODE_VERSION=lts

# -- [ Base Image ] --
FROM node:${NODE_VERSION}-alpine as base

WORKDIR /src
ENV NODE_ENV=production

# -- [ Build Stage ] --
FROM base as build

COPY --link package.json package-lock.json .

ARG FONT_AWESOME_TOKEN
ARG NPM_TOKEN

RUN npm config set "@fortawesome:registry" https://npm.fontawesome.com/
RUN npm config set "//npm.fontawesome.com/:_authToken" $FONT_AWESOME_TOKEN
RUN npm config set "//registry.npmjs.org/:_authToken" $NPM_TOKEN

RUN npm install --production=false

COPY --link . .

RUN npm run build
RUN npm prune

# -- [ Run Stage ] --
FROM base

# Expose port 3000 for the docker containers
EXPOSE 3000

# Set NuxtJS system variables so the application can be reached on your network
ENV NUXT_HOST=0.0.0.0
ENV NUXT_PORT=3000

COPY --from=build /src/.output /src/.output

CMD [ "node", ".output/server/index.mjs" ]
