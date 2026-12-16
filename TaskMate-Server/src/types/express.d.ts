declare global {
    namespace Express {
        interface Request {
            user?: IUserPayload;
        }
    }
}

export interface IUserPayload {
    userId: string;
    email: string;
}

export {};