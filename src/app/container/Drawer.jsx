import * as React from "react";

import { useState, useContext } from "react";
import Image from "next/image";
import Link from "next/link";
import accessMenu from "./menu";
import {
  Box,
  CssBaseline,
  ListItemButton,
  Drawer,
  Typography,
} from "@mui/material";
import { ToggleButton } from "primereact";
function SideBar(props) {
  const [checked, setChecked] = React.useState("");
  const linkClass =
    "no-underline  flex justify-content-center flex-column align-item-center";
  const borderClass = "border-left-3 border-blue-400";
  const loaderProp = ({ src }) => {
    return src;
  };
  const menu = accessMenu(props.PERMISSIONS);
  const menuItems = [
    { menuName: "activity", img: "gear" },
    { menuName: "report" , img: "analytics" },
    { menuName: "system-setting" , img: "setting" },
    { menuName: "user-setting" , img: "user-setting" },
  ];
  const Menu = (props) => {
    const { menuName,img } = props;
    return menu[menuName] ? (
      <Link
        className={`${linkClass} ${
          checked == menuName  ? `${borderClass}` : ""
        }`}
        onClick={() => {setChecked(menuName)}}
        href={`/view/${menuName}`}
      >
        <ListItemButton
          className={`flex justify-content-center flex-column align-item-center `}
          sx={{ bgcolor: `${checked ==  menuName  ? "#00206A" : ""}` }}
        >
          <Image
            src={`${
              checked ==  menuName 
                ? `/image/${img}g.png`
                : `/image/${img}.png`
            }`}
            width={35}
            height={35}
            className="h-2rem w-2rem  "
            alt=""
            loader={loaderProp}
            unoptimized
          />
          <Typography
            className="pt-1 text-50"
            sx={{ fontSize: "0.9rem" }}
            noWrap
            component="div"
          >
            {menuName}
          </Typography>
        </ListItemButton>
      </Link>
    ) : null;
  };
  const drawer = (
    <div>
      <ListItemButton
        sx={{ bgcolor: "white", borderColor: "white", height: "2.66rem" }}
      >
        <Typography sx={{ fontSize: "0.9rem" }} noWrap component="div">
          Company Name
        </Typography>
      </ListItemButton>
      <Link
        className={`${linkClass} ${checked == "dashboard" ? `${borderClass}` : ""}`}
        onClick={() => setChecked("dashboard")}
        href={`/view/dashboard`}
      >
        <ListItemButton
          className={`flex justify-content-center flex-column align-item-center  `}
          sx={{ bgcolor: `${checked == "dashboard" ? "#00206A" : ""}` }}
        >
          <Image
            src={`${checked == "dashboard" ? `/image/dashboardg.png` : `/image/dashboard.png`}`}
            width={35}
            height={35}
            className="h-2rem w-2rem  "
            alt=""
            loader={loaderProp}
            unoptimized
          />
          <Typography className="pt-1 text-50" sx={{ fontSize: "0.9rem" }} noWrap component="div">
            Dashboard
          </Typography>
        </ListItemButton>
      </Link>
      {menuItems.map((item, index) => (
        <Menu key={index} menuName={item.menuName} img={item.img} />
      ))}
      {/* <Link
        className={`${linkClass} ${checked == "activity" ? `${borderClass}` : ""}`}
        onClick={() => setChecked("activity")}
        href={`/view/activity`}
      >
        <ListItemButton
          className="flex justify-content-center flex-column align-item-center "
          sx={{ bgcolor: `${checked == "activity" ? "#00206A" : ""}` }}
        >
          <Image
            src={`${checked == "activity" ? `/image/gearg.png` : `/image/gear.png`}`}
            width={100}
            height={100}
            className="h-2rem w-2rem  "
            alt=""
            loader={loaderProp}
            unoptimized
          />
          <Typography className="pt-1 text-50" sx={{ fontSize: "0.9rem" }} noWrap component="div">
            Activity
          </Typography>   
        </ListItemButton>
      </Link>
      <Link className={`${linkClass} ${checked == "report" ? `${borderClass}` : ""}`} onClick={() => setChecked("report")} href={`/view/report`}>
        <ListItemButton
          className="flex justify-content-center flex-column align-item-center"
          sx={{ bgcolor: `${checked == "report" ? "#00206A" : ""}` }}
        >
          <Image
            src={`${checked == "report" ? `/image/analyticsg.png` : `/image/analytics.png`}`}
            width={100}
            height={100}
            className="h-2rem w-2rem  "
            alt=""
            loader={loaderProp}
            unoptimized
          />
          <Typography className="pt-1 text-50" sx={{ fontSize: "0.9rem" }} noWrap component="div">
            Report
          </Typography>
        </ListItemButton>
      </Link>
      <Link
        className={`${linkClass} ${checked == "system-setting" ? `${borderClass}` : ""}`}
        onClick={() => setChecked("system-setting")}
        href={`/view/system-setting`}
      >
        <ListItemButton
          className="flex justify-content-center flex-column align-item-center"
          sx={{ bgcolor: `${checked == "system-setting" ? "#00206A" : ""}` }}
        >
          <Image
            src={`${checked == "system-setting" ? `/image/settingg.png` : `/image/setting.png`}`}
            width={100}
            height={100}
            className="h-2rem w-2rem  "
            alt=""
            loader={loaderProp}
            unoptimized
          />
          <Typography className="pt-1 text-50" sx={{ fontSize: "0.9rem" }} noWrap component="div">
            System setting
          </Typography>
        </ListItemButton>
      </Link>
      <Link
        className={`${linkClass} ${checked == "user-setting" ? `${borderClass}` : ""}`}
        onClick={() => setChecked("user-setting")}
        href={`/view/user-setting`}
      >
        <ListItemButton
          className="flex justify-content-center flex-column align-item-center"
          sx={{ bgcolor: `${checked == "user-setting" ? "#00206A" : ""}` }}
        >
          <Image
            src={`${checked == "user-setting" ? `/image/user-setting.png` : `/image/user-settingg.png`}`}
            width={100}
            height={100}
            className="h-2rem w-2rem  "
            alt=""
            loader={loaderProp}
            unoptimized
          />
          <Typography className="pt-1 text-50" sx={{ fontSize: "0.9rem" }} noWrap component="div">
            User setting
          </Typography>
        </ListItemButton>
      </Link> */}
    </div>
  );

  return (
    <Box
      component="nav"
      sx={{
        width: { sm: props.drawerWidth },
        flexShrink: { sm: 0 },
        backgroundColor: "#1111",
      }}
    >
      <CssBaseline />
      <Drawer
        variant="temporary"
        open={props.mobileOpen}
        onClose={props.handleDrawerToggle}
        ModalProps={{
          keepMounted: true,
        }}
        sx={{
          zIndex: 2,
          display: { xs: "block", sm: "none" },
          "& .MuiDrawer-paper": {
            boxSizing: "border-box",
            width: props.drawerWidth,
            backgroundColor: "#1C399F",
          },
        }}
      >
        {drawer}
      </Drawer>
      <Drawer
        variant="permanent"
        sx={{
          display: { xs: "none", sm: "block" },
          "& .MuiDrawer-paper": {
            boxSizing: "border-box",
            width: props.drawerWidth,
            backgroundColor: "#1C399F",
          },
        }}
        open
      >
        {drawer}
      </Drawer>
    </Box>
  );
}

export default SideBar;
