/// <reference path="./app/common/types/express.d.ts" />
import express from "express";
import http from "http";
import cors from "cors";
import { config } from "./app/common/helper/config.helper";
import { initDB } from "./app/common/services/db.service";

import routes from "./app/route";

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api", routes);


const server = http.createServer(app);

const init = async (): Promise<void> => {
    initDB();

    server.listen(config.port, () => {
        console.log(`Server is running on port http://localhost:${config.port} in ${config.env} mode`);
    });
};

void init();
