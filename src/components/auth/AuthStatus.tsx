import React, { useState } from "react";
import {
    Box,
    Typography,
    Button,
    CircularProgress,
    Alert
} from "@mui/material";

import { logout, AuthError } from "../../services/authService";

interface AuthStatusProps {
    authenticated: boolean;
    username: string;
    loading: boolean;
    onLogout: () => void;
}

const AuthStatus: React.FC<AuthStatusProps> = ({
    authenticated,
    username,
    loading,
    onLogout
}) => {

    // State management for logout and errors
    const [error, setError] = useState<string>('');
    const [loggingOut, setLoggingOut] = useState<boolean>(false);

    // Handler for logging out
    const handleLogout = async () => {
        setError('');
        setLoggingOut(true);

        try {
            await logout();
            onLogout();
        } catch (err) {
            if (err instanceof AuthError) {
                setError(err.message);
            } else {
                setError('Logout failed');
            }
        } finally {
            setLoggingOut(false);
        }
    };

    // Render authentication status
    return (
        <Box sx={{
            p: 2,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            bgcolor: 'grey.100',
            borderRadius: 1
        }}>

            {/* Display loading state while checking session */}
            {loading ? (
                <Box sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 2
                }}>
                    <CircularProgress size={20} />
                    <Typography variant="body2">
                        Checking session...
                    </Typography>
                </Box>
            ) : (
                <>
                    {error && (
                        <Alert severity="error" sx={{ mb: 0 }}>
                            {error}
                        </Alert>
                    )}

                    <Typography variant="body2">
                        {authenticated ? (
                            <>
                                Logged in as: <strong>{username}</strong>
                            </>
                        ) : (
                            'Not logged in'
                        )}
                    </Typography>

                    {authenticated && (
                        <Button
                            variant="outlined"
                            size="small"
                            onClick={handleLogout}
                            disabled={loggingOut}
                            sx={{ ml: 2 }}
                        >
                            {loggingOut
                                ? <CircularProgress size={20} />
                                : 'Logout'}
                        </Button>
                    )}
                </>
            )}
        </Box>
    );
};

export default AuthStatus;