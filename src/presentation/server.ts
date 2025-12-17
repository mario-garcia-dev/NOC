import { CheckService } from "../domain/use-cases/checks/check-service";
import { LogRepositoryImplementation } from "../infrastructure/repositories/log.repository.impl";
import { CronService } from "./cron/cron-service";
import { FileSystemDatasource } from '../infrastructure/datasources/file-system.datasource';
import { EmailService } from "./email/email.service";
import { SendEmailLogs } from "../domain/use-cases/logs/email/send-email-logs";
import { MongoDatasource } from "../infrastructure/datasources/mongo.datasource";
import { LogSeverityLevel } from "../domain/entities/log.entity";
import { PostgreSQLDatasource } from "../infrastructure/datasources/postgresql.datasource";
import { CheckServiceMultiple } from "../domain/use-cases/checks/check-service-multiple";

const fsLogRepository = new LogRepositoryImplementation(
    new FileSystemDatasource(),
)
const mongoLogRepository = new LogRepositoryImplementation(
    new MongoDatasource(),
)
const postgreSQLLogRepository = new LogRepositoryImplementation(
    new PostgreSQLDatasource(),
)

// const emailService = new EmailService();

/* La clase server tiene la función llamada start, esta función ejecuta
    el CronService creando un nuevo Job, e inyecta las dependencias
    a el CheckService. */
export class Server {
    public static async start() {
        console.log('Server started...');

        // Mandar email
        
        // new SendEmailLogs(emailService, fileSystemRepository)
        //     .execute('marioali3x@gmail.com');

        // emailService.sendEmail({
        //     to: 'marioali3x@gmail.com',
        //     subject: 'Logs del sistema',
        //     htmlBody: `
        //         <h3>Logs del sistema:</h3>
        //         <p>Nostrud ullamco id Lorem anim labore consectetur reprehenderit.</p>
        //     `
        // })

        // emailService.sendEmailWithFileSystemLogs('marioali3x@gmail.com');
        
        CronService.createJob('*/5 * * * * *',
            () => {
                new CheckServiceMultiple(
                    [fsLogRepository, mongoLogRepository, postgreSQLLogRepository],
                    () => console.log('Success'),
                    ( error ) => console.log('Error')
                ).execute('https://gohyfkyfkjyogle.com')
            }
        );

        // const logs = await logRepository.getLogs(LogSeverityLevel.high);
        // console.log(logs);
    }
}