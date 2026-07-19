import {
  Avatar,
  Dropdown,
  DropdownDivider,
  DropdownHeader,
  DropdownItem,
  Navbar,
  NavbarBrand,
  NavbarCollapse,
  NavbarLink,
  NavbarToggle,
} from "flowbite-react";
import { useContext } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { Authcontext } from "../../context/AuthContext";
 
export function AppNav() {
  const { token, user, logout } = useContext(Authcontext);
  const navigate = useNavigate();
 
  return (
    <Navbar fluid className="bg-red border-b border-0 shadow-none">
      <NavbarBrand href="#">
        <img
          src="https://flowbite.com/docs/images/logo.svg"
          className="mr-3 h-6 sm:h-9"
          alt="Flowbite Logo"
        />
        <span className="self-center whitespace-nowrap text-xl font-semibold">
          Social App
        </span>
      </NavbarBrand>
 
      <div className="flex md:order-2">
        <Dropdown
          arrowIcon={false}
          inline
          label={
            <Avatar
              alt="User settings"
              img={user?.avatar ?? "https://flowbite.com/docs/images/people/profile-picture-5.jpg"}
              rounded
            />
          }
        >
          <DropdownHeader>
            <span className="block text-sm">{user?.name ?? "Guest"}</span>
            <span className="block truncate text-sm font-medium">{user?.email ?? ""}</span>
          </DropdownHeader>
          <DropdownItem onClick={() => navigate("/profile")}>Profile</DropdownItem>
          <DropdownDivider />
          <DropdownItem onClick={() => { logout(); navigate("/login"); }}>Sign out</DropdownItem>
        </Dropdown>
        <NavbarToggle />
      </div>
 
      <NavbarCollapse>
        {token ? (
          <>
            <NavLink to="/">
              {({ isActive }) => <NavbarLink as="span" active={isActive}>Posts</NavbarLink>}
            </NavLink>
            <NavLink to="/profile">
              {({ isActive }) => <NavbarLink as="span" active={isActive}>Profile</NavbarLink>}
            </NavLink>
          </>
        ) : (
          <>
            <NavLink to="/login">
              {({ isActive }) => <NavbarLink as="span" active={isActive}>Login</NavbarLink>}
            </NavLink>
            <NavLink to="/register">
              {({ isActive }) => <NavbarLink as="span" active={isActive}>Register</NavbarLink>}
            </NavLink>
          </>
        )}
      </NavbarCollapse>
    </Navbar>
  );
}