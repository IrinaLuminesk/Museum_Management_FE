
import { Logout } from "@mui/icons-material";
import { AppBar, Toolbar, Typography, Avatar, Box, IconButton, Menu, Divider, ListItemIcon, MenuItem } from "@mui/material";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
interface TopbarProps {
    websiteName?: string;
    userName?: string;
    avatarUrl?: string;
}

export default function Topbar({
    websiteName = "My Website",
    userName = "John Doe",
    avatarUrl,
}: TopbarProps) {
    const navigate = useNavigate();
    // Dùng anchorEl để menu nằm ngay bên dưới nút kích hoạt nó
    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
    const open = Boolean(anchorEl);
    const handleOpenMenu = (event: React.MouseEvent<HTMLElement>) => {
        setAnchorEl(event.currentTarget);
    };
    const handleCloseMenu = () => {
        setAnchorEl(null);
    };
    const handleLogout = () => {
        localStorage.removeItem("accessToken");
        navigate("/Login", { replace: true });
        // Argon2id
    }
    return (
        <AppBar
            position="static"
            color="inherit"
            elevation={1}
            sx={{
                bgcolor: "background.paper",
            }}
        >
            <Toolbar sx={{
                justifyContent: "space-between",
                px: 3
            }}>
                {/* Website name - top left */}
                <Typography variant="h6" component="div" sx={{ fontWeight: 700 }}>
                    {websiteName}
                </Typography>

                {/* User avatar and name - top right */}
                <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                    <Typography
                        variant="body1"
                        sx={{ fontWeight: 500, fontSize: 18 }}
                    >
                        {userName}
                    </Typography>
                    <IconButton
                        onClick={handleOpenMenu}
                        size="small"
                        sx={{ ml: 2 }}
                        aria-controls={open ? 'account-menu' : undefined}
                        aria-haspopup="true"
                        aria-expanded={open}
                    >
                        <Avatar
                            src={avatarUrl}
                            alt={userName}
                            sx={{ width: 36, height: 36 }}
                        >
                            {userName.charAt(0).toUpperCase()}
                        </Avatar>
                    </IconButton>
                </Box>
            </Toolbar>
            <Menu
                anchorEl={anchorEl}
                id="account-menu"
                open={open}
                onClose={handleCloseMenu}
                onClick={handleCloseMenu}
                slotProps={{
                    paper: {
                        elevation: 0,
                        sx: {
                            overflow: 'visible',
                            filter: 'drop-shadow(0px 2px 8px rgba(0,0,0,0.32))',
                            mt: 1.5,
                            '& .MuiAvatar-root': {
                                width: 32,
                                height: 32,
                                ml: -0.5,
                                mr: 1,
                            },
                            '&::before': {
                                content: '""',
                                display: 'block',
                                position: 'absolute',
                                top: 0,
                                right: 14,
                                width: 10,
                                height: 10,
                                bgcolor: 'background.paper',
                                transform: 'translateY(-50%) rotate(45deg)',
                                zIndex: 0,
                            },
                        },
                    },
                }}
                transformOrigin={{ horizontal: 'right', vertical: 'top' }}
                anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
            >
                <MenuItem
                    onClick={handleCloseMenu}
                >
                    <Avatar /> Profile
                </MenuItem>
                <MenuItem
                    onClick={handleCloseMenu}
                >
                    <Avatar /> My account
                </MenuItem>
                <Divider />
                <MenuItem 
                onClick={handleLogout}
                >
                    <ListItemIcon>
                        <Logout fontSize="small" />
                    </ListItemIcon>
                    Logout
                </MenuItem>
            </Menu>
        </AppBar>
    );
}
