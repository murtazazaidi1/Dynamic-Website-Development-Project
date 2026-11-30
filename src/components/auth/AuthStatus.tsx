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
                    setError('Session status check failed');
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
    return (
        <Box sx={{ p: 2, display: 'flex', alignItems: 'center', justifyContent: 'space-between', bgcolor: 'grey.100', borderRadius: 1 }}>
            {/* WHY: Display loading state while checking session */}
            {loading ? (
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <CircularProgress size={20} />
                    <Typography variant="body2">Checking session...</Typography>
                </Box>
            ) : (
                <>
                    {error && (
                        <Alert severity="error" sx={{ mb: 0 }}>
                            {error}
                        </Alert>
                    )}
                    {!error && (
                        <Typography variant="body2">
                            {authenticated ? (
                                <>
                                    Logged in as: <strong>{username}</strong>
                                </>
                            ) : (
                                'Not logged in'
                            )}
                        </Typography>
                    )}
                    {authenticated && !error && (
                        <Button
                            variant="outlined"
                            size="small"
                            onClick={handleLogout}
                            sx={{ ml: 2 }}
                        >
                            Logout
                        </Button>
                    )}
                </>
            )}
        </Box>
    );
};

export default AuthStatus;