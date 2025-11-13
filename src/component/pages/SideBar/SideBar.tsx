import  { useState } from "react";
import {
    Box,
    Drawer,
    List,
    ListItem,
    ListItemButton,
    ListItemIcon,
    ListItemText,
    Typography,
    Divider,
    IconButton,
    useTheme,
    InputBase,
    alpha,
} from "@mui/material";

import SearchIcon from "@mui/icons-material/Search";
import { Link, Outlet, useLocation } from "react-router-dom";

import ChatIcon from "@mui/icons-material/Chat";
import PeopleIcon from "@mui/icons-material/People";
import SettingsIcon from "@mui/icons-material/Settings";
import MenuIcon from "@mui/icons-material/Menu";


const drawerWidth = 240;

function SideBar() {
    const theme = useTheme();
    const [open, setOpen] = useState<boolean>(true);
    const location = useLocation();

    const toggleDrawer = () => {
        setOpen(!open);
    };

    const menuItems = [
        { text: "Chats", icon: <ChatIcon />, path: "/sidebar/chats" },
        { text: "Friends", icon: <PeopleIcon />, path: "/sidebar/friends" },
        { text: "Settings", icon: <SettingsIcon />, path: "/sidebar/io-chat-room" },
    ];


    return (
        <Box sx={{ display: "flex", }}>

            <IconButton
                onClick={toggleDrawer}
                sx={{
                    position: "fixed",
                    top: 16,
                    left: 16,
                    zIndex: 1300,
                    display: { sm: "none" },
                }}
            >
                <MenuIcon />
            </IconButton>


            <Drawer
                variant={open ? "permanent" : "temporary"}
                open={open}
                onClose={toggleDrawer}
                sx={{
                    width: drawerWidth,
                    flexShrink: 0,
                    "& .MuiDrawer-paper": {
                        width: drawerWidth,
                        boxSizing: "border-box",
                        backgroundColor: theme.palette.background.paper,
                        color: theme.palette.text.primary,
                        borderRight: `1px solid ${theme.palette.divider}`,
                    },
                }}
            >
                <Box sx={{ height: 70, textAlign: "center", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <Typography
                        variant="h6"
                        sx={{ 
                            fontWeight: "bold", color: theme.palette.primary.main,
                            display: "flex",
                            alignItems: "center",
                            // gap: 1,
                         }}
                    >
                        {/* <Box sx={{ width: 60, height: 40, mb: -1 }}>
                            <img className="h-full w-full object-cover" src="../src/assets/logoLinkUp.png"></img>
                        </Box> */}
                        Quick Connect
                    </Typography>
                </Box>

                <Divider />

                <List>
                    {menuItems.map((item) => (
                        <ListItem key={item.text} disablePadding>
                            <ListItemButton
                                component={Link}
                                to={item.path}
                                selected={location.pathname === item.path}
                            >
                                <ListItemIcon sx={{ color: theme.palette.primary.main }}>
                                    {item.icon}
                                </ListItemIcon>
                                <ListItemText primary={item.text} />
                            </ListItemButton>
                        </ListItem>
                    ))}
                </List>
            </Drawer >


            <Box
                component="main"
                sx={{
                    flexGrow: 1,
                    // p: 3,
                    // ml: { sm: `${drawerWidth}px` },
                    transition: "margin 0.3s",
                    backgroundColor: theme.palette.background.default,
                    minHeight: "100vh",
                }}
            >
                {/* === Header Section === */}
                <Box
                    sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        // mb: 3,
                        backgroundColor: theme.palette.background.paper,
                        // p: 2,
                        height: 70,
                        position: "sticky",
                        // borderRadius: 2,
                        // boxShadow: 1,
                        borderBottom: `1px solid ${theme.palette.divider}`,
                    }}
                >
                    {/* Search Bar */}
                    <Box
                        sx={{
                            display: "flex",
                            alignItems: "center",
                            backgroundColor: alpha(theme.palette.primary.main, 0.08),
                            borderRadius: "5px",
                            px: 2,
                            py: 0.5,
                            ml: 20,
                            boxShadow: `0 2px 5px ${alpha(theme.palette.primary.main, 0.15)}`,
                            transition: "all 0.3s ease",
                            width: "100%",
                            maxWidth: 700,
                            "&:hover": {
                                backgroundColor: alpha(theme.palette.primary.main, 0.15),
                                boxShadow: `0 4px 5px ${alpha(theme.palette.primary.main, 0.25)}`,
                            },
                        }}
                    >
                        <SearchIcon sx={{ color: theme.palette.text.secondary, mr: 1 }} />
                        <InputBase
                            placeholder="Search chats, friends..."
                            sx={{
                                flex: 1,
                                color: theme.palette.text.primary,
                                fontSize: "1rem",
                            }}
                            inputProps={{ "aria-label": "search" }}
                        />
                    </Box>

                    {/* User Profile */}
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                        <Typography variant="body1" sx={{ fontWeight: 500 }}>
                            John Doe
                        </Typography>
                        <img
                            src="https://i.pravatar.cc/40?img=3"
                            alt="User Avatar"
                            style={{
                                width: 40,
                                height: 40,
                                borderRadius: "50%",
                                objectFit: "cover",
                            }}
                        />
                    </Box>
                </Box>

                {/* === Main Page Content (nested routes) === */}
                <Outlet />
            </Box>

        </Box >
    );
};

export default SideBar
