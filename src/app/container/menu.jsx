// import home from '../assets/image/home.png';
// import license from '../assets/image/license-plate.png'
// import candidate from '../assets/image/candidate.png'
// import AddBusinessIcon from '@mui/icons-material/AddBusiness';
// import AddAPhotoIcon from '@mui/icons-material/AddAPhoto';
// import LightbulbIcon from '@mui/icons-material/Lightbulb';

const accessMenu = (PERMISSIONS) => {
  let menuItems = {}
  const _checkPermission = (data) => {
      const permission = PERMISSIONS.map(
        // (item) => item.menu_name == data && item.permission_view == 1
        (item)=> menuItems = {...menuItems,[item.menu_name_en]:item.permission_view}
      );

  };
  _checkPermission()

  // if (_checkPermission("dashboard") ) {
  //   menuItems.push({
  //     tag: "NavItem",
  //     name: "หน้าแรก",
  //     to: "/",
  //     // src: home,
  //   });
  // }
  // if (_checkPermission("activity") || true) {
  //   menuItems.push({
  //     tag: "NavItem",
  //     name: "ค้นหาป้ายทะเบียน",
  //     to: "/search/search-car",
  //     // src: license,
  //   });
  // }
  // if (_checkPermission("report") || true) {
  //   menuItems.push({
  //     tag: "NavItem",
  //     name: "ค้นหาบุคคล",
  //     to: "/search/search-personnel",
  //     // src: candidate,
  //   });
  // }
  // if (_checkPermission("system-setting") || true) {
  //   menuItems.push({
  //     tag: "NavItem",
  //     name: "เพิ่มไซต์",
  //     to: "/site",
  //     // icon: <AddBusinessIcon style={{ color: '#64c0e9' }} />,
  //   });
  // }
  // if (_checkPermission("user-setting") || true) {
  //   menuItems.push({
  //     tag: "NavItem",
  //     name: "เพิ่มกล้อง",
  //     to: "/device",
  //     // icon: <AddAPhotoIcon style={{ color: '#64c0e9' }} />,
  //   });
  // }
  // if (_checkPermission("SmarthPole") || true) {
  //   menuItems.push({
  //     tag: "NavItem",
  //     name: "Smarth Pole",
  //     to: "/smarth-pole",
  //     icon: <LightbulbIcon />,
  //   });
  // }
  return menuItems;
};

export default accessMenu;