import * as React from 'react';

import { AppBar, Box, Toolbar, IconButton, Typography, Container, Avatar, Button, Tooltip } from '@mui/material';
import { Menu, MenuItem } from '@mui/material';
import { List, ListItemButton, ListItem, ListItemText } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import Drawer from '@mui/material/Drawer';
import { jwtDecode } from 'jwt-decode';
import { ACCES_TOKEN } from "../constants";

import Logo from "../assets/tsaBlackLogo.png";

import '../App.css';

const pages = [
    {
        name: 'About Us',
        link: '/aboutus'
    },
    {
        name: 'Committee',
        link: '/committee'
    },
    {
        name: 'Events',
        link: '/events'
    },
    {
        name: 'Membership',
        link: '/membership'
    },
    {
        name: 'Partnership&Sponsorship',
        link: '/partnership-sponsorship'
    },
    {
        name: 'Contact Us',
        link: '/contactus'
    }
];
const settings = [
    {
        name: 'My Profile',
        link: '/logout'
    }, {
        name: 'My Ticket',
        link: '/logout'
    }, {
        name: 'Logout',
        link: '/logout'
    },];

function ResponsiveNavBar() {
    const [anchorElNav, setAnchorElNav] = React.useState(null);
    const [anchorElUser, setAnchorElUser] = React.useState(null);

    const [open, setOpen] = React.useState(false);
    const isLoggedIn = Boolean(localStorage.getItem(ACCES_TOKEN));

    const getDisplayName = () => {
        const token = localStorage.getItem(ACCES_TOKEN);
        if (!token) return null;
        try {
            const decoded = jwtDecode(token);
            console.log(decoded);
            return decoded.preferred_name || decoded.display_name || decoded.preferredName || null;
        } catch (error) {
            return null;
        }
    };

    const displayName = getDisplayName();

    const toggleDrawer = (newOpen) => () => {
        setOpen(newOpen);
    };

    const DrawerList = (
        <Box sx={{ width: 250 }} role="presentation" onClick={toggleDrawer(false)}>
            <List>
                {pages.map((page) => (
                    <ListItemButton key={page.name} href={page.link}>
                        <ListItem disablePadding>
                            <ListItemText primary={page.name} />
                        </ListItem>
                    </ListItemButton>
                ))}
            </List>
        </Box>
    );

    const handleOpenUserMenu = (event) => {
        setAnchorElUser(event.currentTarget);
    };

    const handleCloseUserMenu = () => {
        setAnchorElUser(null);
    };

    return (
        <AppBar position="fixed" elevation={1} sx={{
            backgroundColor: 'var(--background-color)',
            color: 'var(--secondary-color)',
            fontFamily: "{'IBM Plex Sans', 'sans-serif'}",
        }}>
            <Container maxWidth="xl">
                <Toolbar disableGutters>
                    <Typography
                        variant="h6"
                        noWrap
                        component="a"
                        href="/"
                        sx={{
                            mr: 2,
                            display: { xs: 'none', md: 'flex' },
                            fontWeight: 700,
                            color: 'inherit',
                            textDecoration: 'none',
                        }}
                    >
                        Thai Students in NSW
                    </Typography>

                    <Box sx={{ flexGrow: 1, display: { xs: 'flex', md: 'none' } }}>
                        <IconButton
                            size="large"
                            aria-label="account of current user"
                            aria-controls="menu-appbar"
                            aria-haspopup="true"
                            onClick={toggleDrawer(true)}
                            color="inherit"
                        >
                            <MenuIcon />
                        </IconButton>
                        <Drawer open={open} onClose={toggleDrawer(false)} anchor={'right'}>
                            {DrawerList}
                        </Drawer>
                    </Box>

                    <Box
                        component="img"
                        sx={{
                            maxHeight: 40,
                            maxWidth: 120,
                            display: { xs: 'flex', md: 'none' },
                            mr: 1,
                        }}
                        alt="TSA NSW"
                        src={Logo}
                    />
                    <Typography
                        variant="h5"
                        noWrap
                        component="a"
                        href="#app-bar-with-responsive-menu"
                        sx={{
                            mr: 2,
                            mt: 2,
                            display: { xs: 'flex', md: 'none' },
                            flexGrow: 1,
                            color: 'black',
                            textDecoration: 'none',
                            fontFamily: "{'IBM Plex Sans', 'sans-serif'}",
                        }}
                    >
                        TSA NSW
                    </Typography>

                    <Box sx={{ flexGrow: 1, display: { xs: 'none', md: 'flex' } }}>
                        {pages.map((page) => (
                            <Button
                                key={page.name}
                                sx={{ my: 2, color: 'var(--secondary-color)', display: 'block' }}
                                href={page.link}
                            >
                                {page.name}
                            </Button>
                        ))}
                    </Box>

                    <Box sx={{ flexGrow: 0, display: 'flex', alignItems: 'center' }}>
                        {isLoggedIn ? (
                            <>
                                {displayName && (
                                    <Typography sx={{ mr: 1, color: 'var(--secondary-color)', fontWeight: 600, display:{xs:'none', sm:'block'} }}>
                                        {displayName}
                                    </Typography>
                                )}
                                <Tooltip title="Open settings">
                                    <IconButton onClick={handleOpenUserMenu} sx={{ p: 0, display: 'flex', alignItems: 'center' }}>
                                        <Avatar alt={displayName} src="/static/images/avatar/2.jpg" />
                                    </IconButton>
                                </Tooltip>
                                <Menu
                                    sx={{ mt: '45px' }}
                                    id="menu-appbar"
                                    anchorEl={anchorElUser}
                                    anchorOrigin={{
                                        vertical: 'top',
                                        horizontal: 'right',
                                    }}
                                    keepMounted
                                    transformOrigin={{
                                        vertical: 'top',
                                        horizontal: 'right',
                                    }}
                                    open={Boolean(anchorElUser)}
                                    onClose={handleCloseUserMenu}
                                >
                                    {settings.map((setting) => (
                                        <MenuItem component="a" key={setting.name} onClick={handleCloseUserMenu} href={setting.link}>
                                            <Typography sx={{ textAlign: 'center' }}>{setting.name}</Typography>
                                        </MenuItem>
                                    ))}
                                </Menu>
                            </>
                        ) : (
                            <Button color="inherit" href="/login" sx={{ textTransform: 'none' }}>
                                Login
                            </Button>
                        )}
                    </Box>
                </Toolbar>
            </Container>
        </AppBar>
    );
}
export default ResponsiveNavBar;
