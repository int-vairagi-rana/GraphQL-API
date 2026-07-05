import express from "express";
import { ApolloServer } from "@apollo/server";
import { expressMiddleware } from "@as-integrations/express5";

async function init() {
    const app = express();
    const PORT = Number(process.env.PORT) || 8000;

    //Create graphql server 
    const gqlServer = new ApolloServer({
        typeDefs: `
           type Query {
               hello : String!
               say(name:String):String
            }`,                          //schema as string
        resolvers: {
            Query : {
                hello : ()=>  `Hey there , I am graphql server`,
                say:(_,{name}:{name:string})=> `Hey ${name},How are you?`
            }
        }                               //actual function which executes
    })

    //start the graphql server 
    await gqlServer.start();

    app.use(express.json());


    app.get("/", (_req, res) => {
        res.json({
            message: "Server is up and running"
        });
    });

    //graphql
    app.use("/graphql",expressMiddleware(gqlServer));

    app.listen(8000, () => {
        console.log(`🚀 Server is running at http://localhost:8000/graphql`);
    });

}

init();