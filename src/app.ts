import { Server } from "./presentation/server";


const main = async () => {
    Server.start();
}

// "Función anónima autoinvocada"
(async() => {
    await main();
})();