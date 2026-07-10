import { ApolloServer } from "@apollo/server";
import { User } from "../graphql/user/index.js";

async function createApolloGraphqlSever(){

    //Create graphql server 
    const gqlServer = new ApolloServer({
        typeDefs: `
           ${User.typeDefs},
           type Query {
               ${User.Queries}
            }
            type Mutation{
               ${User.mutations}
            }`,  
            //schema as string
        resolvers: {                   //actual function which executes
            Query : {
                ...User.resolvers.queries,
                // getContext:(_:any,parameters:any,context)=>{
                //     console.log("context",context);
                //     return "okay";
                // }
            },
            Mutation:{
                ...User.resolvers.mutations
            }
        }
                                      
    })

    //start the graphql server 
    await gqlServer.start();
    return gqlServer;
}

export default createApolloGraphqlSever;