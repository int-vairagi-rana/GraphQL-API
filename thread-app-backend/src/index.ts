import express from "express";
import { expressMiddleware } from "@as-integrations/express5";
import createApolloGraphqlSever from "./graphql/index.js"
import 'dotenv/config';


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
    app.use("/graphql",expressMiddleware(gqlServer));

    app.listen(8000, () => {
        console.log(`🚀 Server is running at http://localhost:8000/graphql`);
    });

}

init();