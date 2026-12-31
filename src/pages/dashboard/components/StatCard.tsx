
import { Box, Card, CardContent, Stack, Typography } from "@mui/material";
import { ArrowUpRight } from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface StatCardProps {
    title: string;
    value: string;
    subtitle: string;
    icon: LucideIcon;
    trend: string;
}

const StatCard = ({
                      title,
                      value,
                      subtitle,
                      icon: Icon,
                      trend,
                  }: StatCardProps) => {
    return (
        <Card sx={{ height: "100%", minHeight: 156 }}>
            <CardContent sx={{ p: 2.7, "&:last-child": { pb: 2.7 } }}>
                <Stack
                    direction="row"
                    justifyContent="space-between"
                    alignItems="center"
                    spacing={1}
                >
                    <Typography
                        sx={{ fontSize: 12, fontWeight: 550 }}
                        color="text.secondary"
                    >
                        {title}
                    </Typography>

                    <Box
                        sx={{
                            width: 38,
                            height: 38,
                            flexShrink: 0,
                            borderRadius: 2.5,
                            bgcolor: "rgba(181,213,194,0.12)",
                            color: "primary.main",
                            display: "grid",
                            placeItems: "center",
                        }}
                    >
                        <Icon size={18} />
                    </Box>
                </Stack>

                <Typography
                    sx={{
                        fontSize: 29,
                        fontWeight: 700,
                        lineHeight: 1.2,
                        mt: 2,
                        letterSpacing: -1,
                    }}
                >
                    {value}
                </Typography>

                <Stack
                    direction="row"
                    alignItems="center"
                    spacing={0.6}
                    sx={{ mt: 1.2 }}
                    flexWrap="wrap"
                >
                    <ArrowUpRight size={14} color="#91C5A5" />

                    <Typography
                        sx={{ fontSize: 11, fontWeight: 600 }}
                        color="success.main"
                    >
                        {trend}
                    </Typography>

                    <Typography sx={{ fontSize: 11 }} color="text.secondary">
                        {subtitle}
                    </Typography>
                </Stack>
            </CardContent>
        </Card>
    );
};

export default StatCard;
