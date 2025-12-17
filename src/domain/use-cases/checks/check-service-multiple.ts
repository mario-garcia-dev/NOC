// CASO DE USO:
// Un código especializado en una tarea.

import { LogEntity, LogSeverityLevel } from "../../entities/log.entity";
import { LogRepository } from "../../repository/log.repository";

// interface que dice que tenemos una función llamada execute la cual recibe un url
interface CheckServiceMultipleUseCase {
    execute ( url: string ): Promise<boolean>;
}

// Success y Error son callbacks o pueden ser undefined
type SuccessCallback = (() => void) | undefined;
type ErrorCallback = ((error: string) => void) | undefined;

/* CheckService implementa la interface, en el constructor decimos que vamos a recibir
    el logRepository, y los callbacks. */
export class CheckServiceMultiple implements CheckServiceMultipleUseCase {

    constructor(
        private readonly logRepository: LogRepository[],
        private readonly successCallback: SuccessCallback,
        private readonly errorCallback: ErrorCallback
    ) {}

    private callLogs(log: LogEntity) {
        this.logRepository.forEach(logRepository => {
            logRepository.saveLog(log)
        });
    }

    /* cuando la función ejecuta, revisa si hace el fetch correctamente
        y regresa true o false dependiendo. */
    async execute( url: string ): Promise<boolean> {

        try {
            const req = await fetch( url );
            if ( !req.ok ) {
                throw new Error(`Error on check service ${ url }`);
            }

            console.log(`${ url } is running...`);

            // Si hace el fetch correctamente, se crea el nuevo log.
            const log = new LogEntity({level: LogSeverityLevel.low, message: `Service ${url} working`, origin: 'check-service.ts'});
            this.callLogs(log);
            this.successCallback && this.successCallback();
            return true;
        } catch ( error ) {

            // igual si no hace el fetch, guarda el log de error.
            const errorMessage = `${url} is not ok. ${error}`;
            const log = new LogEntity({level: LogSeverityLevel.high, message: errorMessage, origin: 'check-service.ts'});
            this.callLogs(log);
            this.errorCallback && this.errorCallback(errorMessage);
            return false;
        }
    }
}