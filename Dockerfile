FROM node:22-bookworm-slim

WORKDIR /app

RUN apt-get update \
    && apt-get install -y --no-install-recommends openssl \
    && rm -rf /var/lib/apt/lists/*

COPY package*.json ./
RUN npm ci

COPY . .

# Prisma reads DATABASE_URL during generation. This placeholder is only for the image build.
RUN DATABASE_URL="postgresql://build:build@localhost:5432/envault" npx prisma generate
RUN DATABASE_URL="postgresql://build:build@localhost:5432/envault" npm run build

ENV NODE_ENV=production
EXPOSE 3000

CMD ["npm", "run", "start"]
