<<<<<<< HEAD

=======
>>>>>>> 1e4bd6ca75d7d241cb1ac7206940367058e314b1
FROM node:22-alpine AS build

WORKDIR /app

COPY package*.json ./

RUN npm ci

COPY . .

<<<<<<< HEAD
=======
ARG VITE_API_BASE_URL=http://localhost:8083
ENV VITE_API_BASE_URL=$VITE_API_BASE_URL

>>>>>>> 1e4bd6ca75d7d241cb1ac7206940367058e314b1
RUN npm run build

FROM nginx:alpine

<<<<<<< HEAD
COPY --from=build /app/build /usr/share/nginx/html

COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
=======
COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
>>>>>>> 1e4bd6ca75d7d241cb1ac7206940367058e314b1
