import React from "react";
import {
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
} from "@mui/material";
import { Store, Category, EventNote, BarChart } from "@mui/icons-material";
import { Link } from "react-router-dom";
import { makeStyles } from "@mui/styles";

const useStyles = makeStyles(() => ({
  drawer: { width: 240, flexShrink: 0 },
  drawerPaper: { width: 240, marginTop: "64px", zIndex: 0 },
  link: { textDecoration: "none", color: "inherit" },
}));

const LeftNav: React.FC = () => {
  const classes = useStyles();

  const menuItems = [
    { text: "Stores", icon: <Store />, path: "/store" },
    { text: "SKUs", icon: <Category />, path: "/sku" },
    { text: "Planning", icon: <EventNote />, path: "/planning" },
    { text: "Chart", icon: <BarChart />, path: "/chart" },
  ];

  return (
    <Drawer
      variant="permanent"
      className={classes.drawer}
      classes={{ paper: classes.drawerPaper }}
    >
      <List>
        {menuItems.map((item) => (
          <Link key={item.text} to={item.path} className={classes.link}>
            <ListItemButton>
              <ListItemIcon>{item.icon}</ListItemIcon>
              <ListItemText primary={item.text} />
            </ListItemButton>
          </Link>
        ))}
      </List>
    </Drawer>
  );
};

export default LeftNav;
