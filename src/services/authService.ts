//type definitions of our authentication credentials and such
//interface naqmes are quite self explanatory but ask away if clarification is needed
export interface LoginRequest{
    username: string;
    password: string;
}

export interface LoginResponse{
    success: boolean;
    authenticated: boolean;
    username?: string;
    message: string;
}

export interface RegisterRequest{
    username: string;
    password: string;
}

export interface RegisterResponse{
    success: boolean;
    username?: string;
    message: string;
}

export interface LogoutResponse{
    success: boolean;
    authenticated: boolean;
    message: string;
}

export interface SessionResponse{
    success: boolean;
    authenticated: boolean;
    username?: string;
}
//error class for errors related to authentication by extending the error class thats built into this
export class AuthError extends Error{
    constructor(message: string){
        super(message);
        this.name = 'AuthError'
    }
}
