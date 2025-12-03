"use client";

import { AppDispatch, AppRootState } from "@/lib/types";
import { appAction } from "@/reduc/slices/appSlice";
import { useDispatch, useSelector } from "react-redux";
import { Button } from "../ui/button";
import {
  XIcon,
  Users,
  Settings,
  LayoutDashboard,
  Bell,
  Folder,
  UserCircle,
  CalendarDays,
  BarChart3,
  MessageSquare,
} from "lucide-react";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { usePathname } from "next/navigation";

const Aside = () => {
  const { isAsideActive } = useSelector((state: AppRootState) => state.app);
  const dispatch = useDispatch<AppDispatch>();
  const pathname = usePathname();

  const handleCloseAside = () => {
    dispatch(appAction.setisAsideActive(false));
  };

  // Menu items with icons
  const menuItems = [
    { id: 1, label: "Dashboard", icon: LayoutDashboard, href: "/dashboard" },
    { id: 2, label: "Calendar", icon: CalendarDays, href: "/dashboard/calendar" },
    { id: 3, label: "Analytics", icon: BarChart3, href: "/dashboard/analytics" },
    { id: 4, label: "Team", icon: Users, href: "/team" },
    { id: 5, label: "Messages", icon: MessageSquare, href: "/dashboard/messages" },
    { id: 6, label: "Documents", icon: Folder, href: "/dashboard/documents" },
    { id: 7, label: "Notifications", icon: Bell, href: "/dashboard/notifications" },
    { id: 8, label: "Settings", icon: Settings, href: "/dashboard/settings" },
  ];

  return (
    <>
      {/* Backdrop overlay - only for screens < lg */}
      {isAsideActive && (
        <div
          className={cn([
            "lg:hidden fixed inset-0 bg-black/50 z-999998 transition-opacity duration-300",
            isAsideActive ? "opacity-100" : "opacity-0 pointer-events-none",
          ])}
          onClick={handleCloseAside}
          aria-hidden="true"
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn([
          // Base styles
          "fixed top-0 left-0 h-screen z-999999 transition-all duration-300 ease-in-out",

          // Mobile/Tablet (< lg) - overlay
          "lg:block",
          isAsideActive ? "w-full" : "w-0 opacity-0 pointer-events-none",

          // Desktop (≥ lg) - fixed size
          "lg:opacity-100 lg:pointer-events-auto lg:w-64", // Fixed 256px width on desktop
        ])}
      >
        {/* Sidebar content */}
        <div
          className={cn([
            "bg-white h-full shadow-xl transition-all duration-300 ease-in-out overflow-hidden border-r flex flex-col",

            // Mobile/Tablet - slide animation
            "lg:translate-x-0",
            isAsideActive ? "translate-x-0" : "-translate-x-full",

            // Width constraints
            "w-full max-w-sm sm:max-w-md md:max-w-lg lg:max-w-none lg:w-full",
          ])}
        >
          {/* Header */}
          <div className="p-4 ">
            <div className="flex items-center gap-3">
              {/* Logo - Square placeholder */}
              <div className="shrink-0 w-10 h-10 bg-gradient-to-br from-gray-600 to-purple-600 rounded-lg flex items-center justify-center text-white font-bold shadow-md">
                CA
              </div>
              <div className="flex flex-col">
                <div className="text-lg font-bold truncate">Calendary</div>
                <div className="text-xs text-gray-500 truncate">App</div>
              </div>

              {/* Close button - hidden on desktop */}
              <Button
                variant="ghost"
                size="icon"
                aria-label="Close sidebar"
                onClick={handleCloseAside}
                className="lg:hidden h-8 w-8 ml-auto"
              >
                <XIcon className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex-1 p-2 overflow-y-auto pt-4">
            <nav className="space-y-1">
              {menuItems.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.id}
                    className={cn(
                      "flex items-center gap-3 w-full py-3 px-3 hover:bg-gray-100 rounded-lg cursor-pointer text-left group",
                      pathname === item.href && "bg-gray-100 hover:bg-gray-100"
                    )}
                    onClick={() => {
                      // Handle menu item click
                      if (window.innerWidth < 1024) {
                        handleCloseAside();
                      }
                    }}
                    href={item.href}
                  >
                    <div
                      className={cn(
                        "shrink-0 text-gray-600 group-hover:text-gray-600 transition-colors h-5 w-5",
                        pathname === item.href && "text-gray-700"
                      )}
                    >
                      <Icon className="h-full w-full" />
                    </div>

                    <span
                      className={cn(
                        "text-sm font-medium truncate flex-1 text-gray-600 group-hover:text-gray-600",
                        pathname === item.href && "text-gray-700"
                      )}
                    >
                      {item.label}
                    </span>
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* User profile section */}
          <div className="p-4 border-t">
            <div className="flex items-center gap-3">
              <div className="shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-gray-300 to-gray-400 flex items-center justify-center text-white">
                <UserCircle className="h-5 w-5" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium truncate">John Doe</div>
                <div className="text-xs text-gray-500 truncate">
                  admin@calendary.com
                </div>
              </div>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Aside;
