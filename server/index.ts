import { expressMiddleware } from "@as-integrations/express5";
import { ApolloServer } from "@apollo/server";
import bodyParser from "body-parser";
import express from "express";
import cors from "cors";
import axios from "axios";

async function startServer() {
  const app = express();
  const server = new ApolloServer({
    typeDefs: `

    type User {
     id: ID!
     name: String!
     username: String!
     website: String!
     email: String!
     phone: String!
    }

    type Todo {
      id: ID!
      title: String!
      completed: Boolean
      user: User
    }
      
    type Query {
        getTodos: [Todo]
        getAllUsers: [User]
        getUser(id: ID!) : User
    }`,

    resolvers: {
      Todo: {
        user: async (todo) => {
          const { data } = await axios.get(
            `https://jsonplaceholder.typicode.com/users/${todo.userId}`
          );
          return data;
        },
      },
      Query: {
        getTodos: async () => {
          const { data } = await axios.get(
            "https://jsonplaceholder.typicode.com/todos"
          );
          return data;
        },

        getAllUsers: async () => {
          const { data } = await axios.get(
            "https://jsonplaceholder.typicode.com/users"
          );
          return data;
        },

        getUser: async ({ id }) => {
          const { data } = await axios.get(
            `https://jsonplaceholder.typicode.com/users/${id}`
          );
          return data;
        },
      },
    },
  });

  app.use(bodyParser.json());
  app.use(cors());

  await server.start();

  app.use("/graphql", expressMiddleware(server));

  app.listen(3000, () => {
    console.log("Server is running on http://localhost:3000");
  });
}

await startServer();
