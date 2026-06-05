import express from "express";
import cors from "cors";

import { ApolloServer } from "@apollo/server";
import { expressMiddleware } from "@apollo/server/express4";

import { typeDefs } from "./graphql/schema";
import { resolvers } from "./graphql/resolvers";

export async function startServer(port: number) {
  const app = express();

  const server = new ApolloServer({
    typeDefs,
    resolvers,
  });

  await server.start();

  app.use(
    "/graphql",
    cors<cors.CorsRequest>(),
    express.json(),
    expressMiddleware(server)
  );

  app.listen(port, () => {
    console.log(
      `🚀 GraphQL ready at http://localhost:${port}/graphql`
    );
  });
}