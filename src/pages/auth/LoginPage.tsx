
import { useState } from "react";
import {
    Alert,
    Box,
    Button,
    IconButton,
    InputAdornment,
    Paper,
    Stack,
    TextField,
    Typography,
} from "@mui/material";
import {
    Eye,
    EyeOff,
    GraduationCap,
    LockKeyhole,
    Mail,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import authService from "../../services/authService";

export default function LoginPage() {
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleLogin = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setError("");

        if (!email.trim() || !password) {
            setError("Please enter your email and password.");
            return;
        }

        try {
            setLoading(true);

            await authService.login({
                email: email.trim(),
                password,
            });

            navigate("/dashboard", { replace: true });
        } catch (err: unknown) {
            const message =
                typeof err === "object" &&
                err !== null &&
                "response" in err
                    ? (
                        err as {
                            response?: {
                                data?: { message?: string };
                            };
                        }
                    ).response?.data?.message
                    : undefined;

            setError(message || "Login failed. Please check your credentials.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <Box
            sx={{
                minHeight: "100vh",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                px: 2,
                py: 4,
                background:
                    "radial-gradient(circle at 50% 0%, #203D2E 0%, #0B1712 55%)",
            }}
        >
            <Paper
                elevation={0}
                sx={{
                    width: "100%",
                    maxWidth: 430,
                    p: { xs: 3, sm: 4 },
                    border: "1px solid rgba(168,203,184,0.15)",
                    borderRadius: 4,
                    background: "rgba(18,35,27,0.92)",
                }}
            >
                <Stack spacing={3}>
                    <Stack alignItems="center" spacing={1.5}>
                        <Box
                            sx={{
                                width: 58,
                                height: 58,
                                borderRadius: 3,
                                display: "grid",
                                placeItems: "center",
                                background: "rgba(168,203,184,0.12)",
                                color: "primary.main",
                            }}
                        >
                            <GraduationCap size={30} />
                        </Box>

                        <Typography variant="h5" fontWeight={700}>
                            EduDesk
                        </Typography>

                        <Typography
                            variant="body2"
                            color="text.secondary"
                            textAlign="center"
                        >
                            Education management, simplified.
                        </Typography>
                    </Stack>

                    <Box>
                        <Typography variant="h6" fontWeight={600}>
                            Welcome back
                        </Typography>

                        <Typography variant="body2" color="text.secondary">
                            Sign in to your institute account.
                        </Typography>
                    </Box>

                    {error && (
                        <Alert severity="error">
                            {error}
                        </Alert>
                    )}

                    <Box component="form" onSubmit={handleLogin}>
                        <Stack spacing={2.5}>
                            <TextField
                                fullWidth
                                label="Email address"
                                type="email"
                                value={email}
                                onChange={(event) => setEmail(event.target.value)}
                                autoComplete="email"
                                required
                                InputProps={{
                                    startAdornment: (
                                        <InputAdornment position="start">
                                            <Mail size={18} />
                                        </InputAdornment>
                                    ),
                                }}
                            />

                            <TextField
                                fullWidth
                                label="Password"
                                type={showPassword ? "text" : "password"}
                                value={password}
                                onChange={(event) =>
                                    setPassword(event.target.value)
                                }
                                autoComplete="current-password"
                                required
                                InputProps={{
                                    startAdornment: (
                                        <InputAdornment position="start">
                                            <LockKeyhole size={18} />
                                        </InputAdornment>
                                    ),
                                    endAdornment: (
                                        <InputAdornment position="end">
                                            <IconButton
                                                onClick={() =>
                                                    setShowPassword(!showPassword)
                                                }
                                                edge="end"
                                                aria-label="Toggle password visibility"
                                            >
                                                {showPassword ? (
                                                    <EyeOff size={18} />
                                                ) : (
                                                    <Eye size={18} />
                                                )}
                                            </IconButton>
                                        </InputAdornment>
                                    ),
                                }}
                            />

                            <Button
                                type="submit"
                                fullWidth
                                variant="contained"
                                size="large"
                                disabled={loading}
                                sx={{
                                    py: 1.4,
                                    fontWeight: 700,
                                }}
                            >
                                {loading ? "Signing in..." : "Sign in"}
                            </Button>
                        </Stack>
                    </Box>

                    <Typography
                        variant="caption"
                        color="text.secondary"
                        textAlign="center"
                    >
                        Secure access to your EduDesk workspace.
                    </Typography>
                </Stack>
            </Paper>
        </Box>
    );
}
