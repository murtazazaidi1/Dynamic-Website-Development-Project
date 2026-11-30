import React, { useState, useEffect } from "react";
import { Box, Typography, Button, CircularProgress, Alert} from "@mui/material";
import { checkSession, logout} from "../../services/authService.ts";
import type {AuthError} from "../../services/authService.ts";

const AuthStatus: React.FC = () => {
    //state management of objects/variables to track
    const [authenticated, setAuthenticated] = useState<boolean>(false);
    const [ username, setUsername] = useState<string>('');
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string>('');

    //session checker to verifiy if the user is still authenticated when any components load
    useEffect(() => {
        const checkAuthStatus = async () => {
            try {
                const response = await checkSession();
                setAuthenticated(response.authenticated);
                if (response.username){
                    setUsername(response.username);
                }
            } catch (err) {
                if (err instanceof AuthError){
                    setError(err.message);
                } else {
                    setError('Session status check failed')
                }
                setAuthenticated(false);
            } finally {
                setLoading(false);
            }
        };
        checkAuthStatus();
    }, []);

    //handler for logging out
    const handleLogout = async () => {
        try {
            await logout();
            setAuthenticated(false);
            setUsername('');
            setError('');
        } catch (err){
            if (err instanceof AuthError){
                setError(err.message);
            } else {
                setError('Logout failed');
            }
        }
    };

    //and as usual the render for this

}