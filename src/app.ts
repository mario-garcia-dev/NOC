import { envs } from "./config/plugins/env.plugin";
import { LogModel, MongoDatabase } from "./data/mongo";
import { prisma } from "./data/postgres/db";
import { Server } from "./presentation/server";

// la función main inicia el server
const main = async () => {

    // * MongoDB

    await MongoDatabase.connect({
        mongoUrl: envs.MONGO_URL,
        dbName: envs.MONGO_DB_NAME,
    });

    // const newLog = await LogModel.create({
    //     level: 'medium',
    //     message: 'Test message desde Mongo 3',
    //     origin: 'App.ts',
    // })
    // console.log(newLog);

    // const logs = await LogModel.find();
    // console.log(logs);

    // const newLog = await prisma.logModel.create({
    //     data: {
    //         level: 'LOW',
    //         origin: 'app.ts',
    //         message: 'Hola!'
    //     }
    // })

    // const logs = await prisma.logModel.findMany({
    //     where: {
    //         level: 'HIGH'
    //     }
    // });

    // * PostgreSQL con Primsa

    // const logs = await prisma.logModel.createMany({
    //     data: [
    //         {
    //             level: 'LOW',
    //             origin: 'app.ts',
    //             message: 'Hola 01'
    //         },
    //         {
    //             level: 'MEDIUM',
    //             origin: 'app.ts',
    //             message: 'Hola 02'
    //         },
    //         {
    //             level: 'HIGH',
    //             origin: 'app.ts',
    //             message: 'Hola 03'
    //         },
    //     ]
    // })

    // console.log({logs});

    // Server.start();
}

// "Función anónima autoinvocada"
(async() => {
    await main();
})();