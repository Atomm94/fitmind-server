# fitmind-server
NestJS + Apollo GraphQL backend for FitMind, an AI-powered fitness companion. Communicates with fitmind-ai for semantic recommendations.

## Tech Stack
Node.js · NestJS · TypeScript · Apollo GraphQL · JWT / Passport · NestJS Cache Manager · Docker

## Features
- GraphQL API (queries, mutations, subscriptions)
- JWT authentication via Passport
- Response caching with NestJS Cache Manager
- HTTP integration with fitmind-ai recommendation service

## Related
[fitmind-ai](https://github.com/Atomm94/fitmind-ai) — Python FastAPI AI service

## Getting Started
```bash
cp .env.sample .env
npm install
npm run start:dev
# GraphQL Playground → http://localhost:3000/graphql
```