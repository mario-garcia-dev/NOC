import { CheckService } from "../domain/use-cases/checks/check-service";
import { CronService } from "./cron/cron-service";

export class Server {
    public static start() {
        console.log('Server started...');
        
        CronService.createJob('*/5 * * * * *',
            () => {
                new CheckService(
                    () => console.log('Success'),
                    ( error ) => console.log('Error')
                ).execute('http://localhost:3000/posts')
            }
        );
    }
}