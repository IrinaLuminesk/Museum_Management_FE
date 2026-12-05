import {
    Avatar,
    Box,
    Button,
    Container,
    InputAdornment,
    IconButton,
    Paper,
    TextField,
    Typography,
} from '@mui/material';

import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';

import { useLocation, useNavigate } from 'react-router-dom';
import { useState } from 'react';

function Login() {
    const navigate = useNavigate();
    const location = useLocation();

    const handleLogin = async () => {
        try {
            // TODO: Call your login API here

            localStorage.setItem("accessToken", "Ok");

            // Redirect to the previous page
            const from = location.state?.from?.pathname || "/";

            navigate(from, { replace: true });

        } catch (error) {
            console.error("Login failed:", error);
        }
    };

    const [passwordType, setPasswordType] = useState<boolean>(true);
    const hideShowPassword = () => {
        setPasswordType(!passwordType);
    }

    return (
        <Box
            sx={{
                minHeight: '100vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                bgcolor: 'grey.100',
                py: 4,
            }}
        >
            <Container maxWidth="xs">
                <Paper
                    elevation={3}
                    sx={{
                        p: 4,
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        borderRadius: 2,
                    }}
                >
                    <Avatar sx={{ m: 1, bgcolor: 'primary.main' }}>
                        <LockOutlinedIcon />
                    </Avatar>

                    <Typography
                        component="h1"
                        variant="h5"
                        sx={{ fontWeight: 600 }}
                    >
                        Sign In
                    </Typography>

                    <Box component="form" noValidate sx={{ width: '100%' }}
                        onSubmit={(e) => {
                            e.preventDefault();
                            handleLogin();
                        }}
                    >
                        <TextField
                            margin="normal"
                            fullWidth
                            id="Username"
                            label="Username"
                            name="Username"
                            autoFocus
                        />

                        <TextField
                            margin="normal"
                            fullWidth
                            name="password"
                            label="Password"
                            type={passwordType ? "password" : "text"}
                            id="password"
                            autoComplete="current-password"
                            slotProps={{
                                input: {
                                    endAdornment: (
                                        <InputAdornment position="end">
                                            <IconButton edge="end" onClick={() => {hideShowPassword()}}>
                                                {passwordType ? <Visibility /> : <VisibilityOffIcon />}
                                            </IconButton>
                                        </InputAdornment>
                                    ),
                                },
                            }}
                        />

                        <Button
                            fullWidth
                            type="submit"
                            variant="contained"
                            size="large"
                            sx={{
                                mt: 3,
                                mb: 2,
                                py: 1.2,
                                fontWeight: 600,
                                textTransform: 'none',
                            }}
                        >
                            Sign In
                        </Button>
                    </Box>
                </Paper>
            </Container>
        </Box>
    );
}

export default Login;