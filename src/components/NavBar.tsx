import React from "react";
import { AppBar, Toolbar, Typography, Button } from "@mui/material";
import { makeStyles } from "@mui/styles";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "../store/store";
import { signIn, signOut } from "../store/authSlice";

const useStyles = makeStyles(() => ({
  appBar: {
    zIndex: 0,
  },
  title: {
    flexGrow: 1,
  },
}));

const NavBar: React.FC = () => {
  const classes = useStyles();
  const isAuthenticated = useSelector((state: RootState) => state.auth.isAuthenticated);
  const dispatch = useDispatch();

  return (
    <AppBar position="fixed" className={classes.appBar}>
      <Toolbar>
        <Typography variant="h6" className={classes.title}>
          Company Logo
        </Typography>
        <Button color="inherit" onClick={() => dispatch(isAuthenticated ? signOut() : signIn())}>
          {isAuthenticated ? "Sign Out" : "Sign In"}
        </Button>
      </Toolbar>
    </AppBar>
  );
};

export default NavBar;
