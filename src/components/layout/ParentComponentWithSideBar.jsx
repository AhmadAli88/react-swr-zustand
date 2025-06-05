import { useEffect } from "react";
import { Header } from "../ui/Header";
import Sidebar from "../ui/Sidebar";
import useUIStore from '@/store/uiStore';

export function ParentComponentWithSideBar({ children }) {
  const { sidebarOpen, setSidebarOpen } = useUIStore();

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (sidebarOpen && window.innerWidth < 1024) {
        const sidebar = document.querySelector('[data-sidebar]');
        const header = document.querySelector('header');
        
        if (sidebar && !sidebar.contains(event.target) && !header?.contains(event.target)) {
          setSidebarOpen(false);
        }
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [sidebarOpen, setSidebarOpen]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setSidebarOpen(false);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [setSidebarOpen]);

  return (
    <>
      {/* Header - Fixed at top */}
      <Header toggleSidebar={toggleSidebar} isSidebarOpen={sidebarOpen} />
      
      {/* Sidebar - Independent component */}
      <Sidebar isOpen={sidebarOpen} />
      
      {/* Main Content Area */}
      <main className="min-h-screen pt-16 lg:ml-64 transition-all duration-300">
        <div className="p-0">
          {children}
        </div>
      </main>
    </>
  );
}
