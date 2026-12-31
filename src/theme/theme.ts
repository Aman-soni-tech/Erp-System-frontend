
import { createTheme } from "@mui/material/styles";

const theme = createTheme({
    palette: {
        mode: "dark",

        primary: {
            main: "#B5D5C2",
            light: "#D0E5D7",
            dark: "#8FB59E",
            contrastText: "#14251D",
        },

        secondary: {
            main: "#91B9A0",
            light: "#B3D1BC",
            dark: "#6F987E",
        },

        background: {
            default: "#14251D",
            paper: "#1D3327",
        },

        text: {
            primary: "#F0F5F1",
            secondary: "#B0C1B5",
        },

        divider: "rgba(181, 213, 194, 0.16)",

        success: {
            main: "#91C5A5",
        },

        error: {
            main: "#E08F8F",
        },

        warning: {
            main: "#DFC58B",
        },
    },

    typography: {
        fontFamily: '"Inter", "Segoe UI", sans-serif',

        h1: {
            fontSize: "2rem",
            fontWeight: 600,
            letterSpacing: "-0.04em",
        },

        h2: {
            fontSize: "1.65rem",
            fontWeight: 600,
            letterSpacing: "-0.03em",
        },

        h3: {
            fontSize: "1.35rem",
            fontWeight: 600,
        },

        h4: {
            fontSize: "1.15rem",
            fontWeight: 600,
        },

        body1: {
            fontSize: "0.9rem",
            lineHeight: 1.6,
        },

        body2: {
            fontSize: "0.82rem",
            lineHeight: 1.6,
        },

        button: {
            textTransform: "none",
            fontWeight: 600,
        },
    },

    shape: {
        borderRadius: 12,
    },

    components: {
        MuiCssBaseline: {
            styleOverrides: {
                body: {
                    backgroundColor: "#14251D",
                    scrollbarColor: "#456451 #14251D",
                },

                "*": {
                    boxSizing: "border-box",
                },

                "::selection": {
                    backgroundColor: "#91B9A0",
                    color: "#14251D",
                },
            },
        },

        MuiPaper: {
            styleOverrides: {
                root: {
                    backgroundImage: "none",
                    border: "1px solid rgba(181, 213, 194, 0.14)",
                },
            },
        },

        MuiCard: {
            styleOverrides: {
                root: {
                    backgroundImage: "none",
                    border: "1px solid rgba(181, 213, 194, 0.14)",
                    borderRadius: 16,
                    boxShadow: "0 8px 30px rgba(0, 0, 0, 0.10)",
                },
            },
        },

        MuiButton: {
            styleOverrides: {
                root: {
                    borderRadius: 10,
                    padding: "9px 18px",
                    boxShadow: "none",
                },

                contained: {
                    "&:hover": {
                        backgroundColor: "#D0E5D7",
                        boxShadow: "none",
                    },
                },
            },
        },

        MuiOutlinedInput: {
            styleOverrides: {
                root: {
                    borderRadius: 10,

                    "& .MuiOutlinedInput-notchedOutline": {
                        borderColor: "rgba(181, 213, 194, 0.20)",
                    },

                    "&:hover .MuiOutlinedInput-notchedOutline": {
                        borderColor: "rgba(181, 213, 194, 0.45)",
                    },

                    "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                        borderColor: "#B5D5C2",
                    },
                },
            },
        },
    },
});

export default theme;
