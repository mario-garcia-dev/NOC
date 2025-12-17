import nodemailer from 'nodemailer';
import { envs } from '../../config/plugins/env.plugin';
import { LogEntity, LogSeverityLevel } from '../../domain/entities/log.entity';

interface SendMailOptions {
    to: string | string[];
    subject: string;
    htmlBody: string;
    attachments?: Attachment[];
}

interface Attachment {
    filename: string;
    path: string;
}

export class EmailService {

    private transporter = nodemailer.createTransport({
        service: envs.MAILER_SERVICE,
        auth: {
            user: envs.MAILER_EMAIL,
            pass: envs.MAILER_SECRET
        }
    })

    constructor(){}

    async sendEmail(options: SendMailOptions): Promise<boolean> {
        const {to, subject, htmlBody, attachments = []} = options;
        try {

            const sentInformation = await this.transporter.sendMail({
                to: to,
                subject: subject,
                html: htmlBody,
                attachments: attachments,
            })

            const log = new LogEntity({
                level: LogSeverityLevel.low,
                message: 'Email sent',
                origin: 'email.service.ts'
            })

            return true;
        } catch (error) {
            const log = new LogEntity({
                level: LogSeverityLevel.high,
                message: 'Email not sent',
                origin: 'email.service.ts'
            })

            return false;
        }
    }

    async sendEmailWithFileSystemLogs(to: string | string[]) {
        const subject = 'Logs del servidor';
        const htmlBody = `
        <h3>Logs del sistema - NOC</h3>
        <p>Dolore enim ea fugiat incididunt aliquip aute laboris adipisicing excepteur deserunt. Mollit eu velit eu exercitation sint consectetur consequat. Sint officia enim culpa pariatur.</p>
        <p>Ver logs adjuntos</p>
        `;

        const attachments: Attachment[] = [
            { filename: 'logs-all.log',path: './logs/logs-all.log' },
            { filename: 'logs-high.log',path: './logs/logs-high.log' },
            { filename: 'logs-medium.log',path: './logs/logs-medium.log' },
        ]

        return this.sendEmail({
            to, subject, attachments, htmlBody
        })
    }


}