
import {
    AppBar,
    Toolbar,
    Box,
    Typography,
    IconButton,
    Avatar,
} from "@mui/material";

import {
    Menu as MenuIcon,
    Search,
    Bell,
} from "lucide-react";

interface AppHeaderProps {
    title: string;
    isMobile: boolean;
    onMenuClick: () => void;
}

function AppHeader({
                       title,
                       isMobile,
                       onMenuClick,
                   }: AppHeaderProps) {
    return (
        <AppBar
            position="static"
            elevation={0}
            sx={{
                width: "100%",
                flexShrink: 0,
                bgcolor: "rgba(20,37,29,0.94)",
                backdropFilter: "blur(14px)",
                borderBottom: "1px solid",
                borderColor: "divider",
            }}
        >
            <Toolbar
                sx={{
                    minHeight: "72px !important",
                    px: { xs: 2, md: 3.5 },
                }}
            >
                {isMobile && (
                    <IconButton
                        onClick={onMenuClick}
                        sx={{
                            color: "text.primary",
                            mr: 1,
                        }}
                    >
                        <MenuIcon size={21} />
                    </IconButton>
                )}

                <Box sx={{ flex: 1 }}>
                    <Typography
                        sx={{
                            fontSize: 15,
                            fontWeight: 650,
                        }}
                        color="text.primary"
                    >
                        {title}
                    </Typography>

                    <Typography
                        sx={{
                            fontSize: 11,
                            mt: 0.3,
                        }}
                        color="text.secondary"
                    >
                        Wednesday, 30 December 2026
                    </Typography>
                </Box>

                <IconButton
                    sx={{
                        color: "text.secondary",
                        mr: 1,
                    }}
                >
                    <Search size={19} />
                </IconButton>

                <IconButton
                    sx={{
                        color: "text.secondary",
                        mr: 1,
                    }}
                >
                    <Bell size={19} />
                </IconButton>

                <Avatar
                    sx={{
                        width: 36,
                        height: 36,
                        bgcolor: "#345443",
                        color: "#D0E5D7",
                        fontSize: 12,
                        fontWeight: 650,
                    }}
                >
                    AD
                </Avatar>
            </Toolbar>
        </AppBar>
    );
}

export default AppHeader;
