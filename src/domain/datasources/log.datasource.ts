import { LogEntity, LogSeverityLevel } from "../entities/log.entity";

export abstract class LogDatasource {
    /* Al ser implementada debe de tener el saveLog que recibe un log y getLogs
        que recibe la severidad y devuelve un arreglo de Logs. */
    abstract saveLog(log: LogEntity): Promise<void>;
    abstract getLogs(severityLevel: LogSeverityLevel): Promise<LogEntity[]>;
}