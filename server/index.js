const express = require("express");
const { ApolloServer } = require("@apollo/server");
const { expressMiddleware } = require("@apollo/server/express4");
const cors = require("cors");
const {default :axios} =  require("axios");


// Sample data
// const todos = [
//   {
//     id: "1",
//     title: "Learn GraphQL",
//     completed: false,
//   },
//   {
//     id: "2",
//     title: "Build a GraphQL API",
//     completed: true,
//   },
// ];

// Resolvers
const resolvers = {
  Todo : {
     user :async (todo) => {
      const response = await (axios.get(`https://dummyjson.com/users/${todo.id}`))
      return response.data;
    },
  },
  Query: {
    getTodos : async() => (await axios.get('https://dummyjson.com/todos')).data.todos,
    getUsers : async() => (await axios.get('https://dummyjson.com/users')).data.users,
    getUser: async(_, {id}) => {
      const response = await (axios.get(`https://dummyjson.com/users/${id}`));
      return response.data
    },
  },
};

async function startServer() {
  const app = express();
  const server = new ApolloServer({

    typeDefs: `

      type User {
        id:ID!,
        firstName:String!,
        lastName:String!

      }
      type Todo {
        id: ID!
        userId:ID!
        user : User
        todo: String!
        completed: Boolean
      }
      type Query {
        getTodos: [Todo]
        getUsers:[User]
        getUser(id:ID!):User!
      }
    `,
    resolvers,
  });

  // Start Apollo Server
  await server.start();

  // Middlewares
  app.use(cors());
  app.use(express.json());

  // GraphQL endpoint
  app.use("/graphql", expressMiddleware(server));

  // Start Express server
  app.listen(4000, () => {
    console.log("🚀 Server is running at http://localhost:4000/graphql");
  });
}

startServer();