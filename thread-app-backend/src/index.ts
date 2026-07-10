import express from "express";
import { expressMiddleware } from "@as-integrations/express5";
import createApolloGraphqlSever from "./graphql/index.js"
import 'dotenv/config';
import UserService from "./services/user.js";


async function init() {
    const app = express();
    const PORT = Number(process.env.PORT) || 8000;

    app.use(express.json());


    app.get("/", (_req, res) => {
        res.json({
            message: "Server is up and running"
        });
    });

    //graphql
    const gqlServer = await createApolloGraphqlSever();
    app.use("/graphql",expressMiddleware(gqlServer,{context: async ({req})=>{
        //@ts-ignore
        const token = req.headers["token"];
        try{
            const user = UserService.decodeJWTToken(token as string);
            //console.log("DECODED USER:", user);
            return {user};
        }catch(error){
            //console.log(error);
            return {};
        }
    }}));

    app.listen(8000, () => {
        console.log(`🚀 Server is running at http://localhost:8000/graphql`);
    });

}

init();