"use client";

import React from 'react';
import { Button } from "@/components/ui/button";
import { MenuIcon, UserCircle, Bell } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, AppRootState } from "@/lib/types";
import { appAction } from "@/reduc/slices/appSlice";

const Header = () => {
  const dispatch = useDispatch<AppDispatch>();
  // const { isSidebarCollapsed } = useSelector((state: AppRootState) => state.app);

  const handleOpenSidebar = () => {
    dispatch(appAction.setisAsideActive(true));
  };

  // const handleToggleSidebar = () => {
  //   dispatch(appAction.setIsSidebarCollapsed(!isSidebarCollapsed));
  // };

  return (
    <header className="w-full z-99999 bg-white border-b sticky top-0 left-0 p-4 shadow-sm">
      <div className="flex items-center justify-between">
        {/* Menu button */}
        <div className="flex items-center gap-2">
          {/* Mobile menu button */}
          <Button
            variant="ghost"
            size="icon"
            aria-label="Open sidebar"
            onClick={handleOpenSidebar}
            className="lg:hidden"
          >
            <MenuIcon className="h-5 w-5" />
          </Button>
          
          {/* Desktop toggle button */}
          {/* <Button
            variant="ghost"
            size="icon"
            aria-label="Toggle sidebar"
            onClick={handleToggleSidebar}
            className="hidden lg:flex"
          >
            <MenuIcon className="h-5 w-5" />
          </Button> */}
          
          {/* Logo/Title */}
          <div className="flex flex-col">
            <h1 className="text-xl font-bold">Calendary App</h1>
            <p className="text-sm text-gray-500 hidden md:block">Manage your schedule efficiently</p>
          </div>
        </div>
        
        {/* Right side */}
        <div className="flex items-center gap-3">
          {/* Notifications */}
          <Button variant="ghost" size="icon" className="relative">
            <div className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></div>
            <Bell className="h-5 w-5" />
          </Button>
          
          {/* User profile */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white">
              <UserCircle className="h-5 w-5" />
            </div>
            <div className="hidden md:block">
              <div className="text-sm font-medium">John Doe</div>
              <div className="text-xs text-gray-500">Admin</div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;