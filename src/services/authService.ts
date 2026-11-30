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
//made the url a variable so no need to type it everytime for backend calls
const API_BASE_URL = 'http://localhost/backend/api';

async function handleApiResponse<T>(response: Response): Promise<T> {
    if (!response.ok){
        throw new AuthError(`HTTP error: ${response.status}`);
    }

    const data = await response.json();
    if (!data.success){
        throw new AuthError(data.message || 'Request failed');
    }
    return data as T;
}

//below are authentication functions and such
//this also adds a suffix when generating a username on registration
export async function register(request: RegisterRequest): Promise<RegisterResponse> {
    const response = await fetch(`${API_BASE_URL}/register.php`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(request),
    });
    return handleApiResponse<RegisterResponse>(response);
}
//here is login with existing credentials
export async function login(request: LoginRequest): Promise<LoginResponse> {
    const response = await fetch(`${API_BASE_URL}/login.php`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(request),
    });
    return handleApiResponse<LoginResponse>(response);
}

export async function logout(): Promise<LogoutResponse> {
    const response = await fetch(`${API_BASE_URL}/logout.php`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
    });

    return handleApiResponse<LogoutResponse>(response);
}
//auth check if user is still authenticated to have a valid session
export async function checkSession(): Promise<SessionResponse> {
    const response = await fetch(`${API_BASE_URL}/session.php`, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
        },
        credentials: 'include',
    });
    return handleApiResponse<SessionResponse>(response);
};
