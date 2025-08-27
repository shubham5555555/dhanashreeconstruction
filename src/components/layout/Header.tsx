import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X, Building, ChevronDown } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { motion, AnimatePresence } from "framer-motion";

export const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const isActiveRoute = (path: string) => location.pathname === path;

  const navigationItems = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { 
      name: "Services", 
      path: "/services",
      subItems: [
        { name: "Building Construction", path: "/services/construction" },
        { name: "Architecture Design", path: "/services/architecture" },
        { name: "Building Renovation", path: "/services/renovation" },
        { name: "Building Maintenance", path: "/services/maintenance" },
      ]
    },
    { 
      name: "Projects", 
      path: "/projects",
      subItems: [
        { name: "All Projects", path: "/projects" },
        { name: "Residential", path: "/projects/residential" },
        { name: "Commercial", path: "/projects/commercial" },
      ]
    },
    { name: "Blog", path: "/blog" },
   
  ];

  return (
    <motion.header
      className="fixed top-0 left-0 right-0 z-50 bg-primary/95 backdrop-blur-sm border-b border-white/10 overflow-x-hidden"
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between py-3 md:py-4">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex-shrink-0 max-w-[70%] sm:max-w-[50%]"
          >
            <Link to="/" className="flex items-center space-x-2">
              <Building className="h-8 w-8 sm:h-9 sm:w-9 text-construction-orange flex-shrink-0" />
              <span className="ml-2 text-xl sm:text-2xl md:text-3xl font-extrabold text-white tracking-wide whitespace-nowrap sm:whitespace-normal">
                Dhanashree<span className="text-construction-orange">Construction</span>
              </span>
            </Link>
          </motion.div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-6 xl:space-x-8 flex-wrap">
            {navigationItems.map((item, i) => (
              <motion.div
                key={item.name}
                className="relative"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                {item.subItems ? (
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button
                        variant="ghost"
                        className="text-lg font-medium text-white hover:text-construction-orange hover:bg-transparent flex items-center space-x-1 relative group"
                      >
                        <span>{item.name}</span>
                        <ChevronDown className="h-4 w-4 transition-transform group-hover:rotate-180" />
                        <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-construction-orange transition-all duration-300 group-hover:w-full"></span>
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent className="bg-white border border-gray-200 shadow-lg">
                      {item.subItems.map((subItem) => (
                        <DropdownMenuItem key={subItem.name} asChild>
                          <Link
                            to={subItem.path}
                            className="w-full px-4 py-2 text-gray-700 hover:text-construction-orange hover:bg-gray-50 transition-colors"
                          >
                            {subItem.name}
                          </Link>
                        </DropdownMenuItem>
                      ))}
                    </DropdownMenuContent>
                  </DropdownMenu>
                ) : (
                  <Link
                    to={item.path}
                    className={`relative text-lg font-medium text-white hover:text-construction-orange transition-colors duration-200 group ${
                      isActiveRoute(item.path) ? "text-construction-orange" : ""
                    }`}
                  >
                    {item.name}
                    <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-construction-orange transition-all duration-300 group-hover:w-full"></span>
                  </Link>
                )}
              </motion.div>
            ))}
          </nav>

          {/* Contact Button & Mobile Menu Toggle */}
          <motion.div
            className="flex items-center space-x-3 sm:space-x-4"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Button
              asChild
              className="hidden lg:inline-flex btn-construction text-lg px-4 sm:px-6 py-2 sm:py-3 whitespace-nowrap"
            >
              <Link to="/contact">Contact Us</Link>
            </Button>

            {/* Mobile Menu Toggle */}
            <button
              className="lg:hidden text-white hover:text-construction-orange"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </motion.div>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              className="lg:hidden py-4 border-t border-white/10"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <nav className="flex flex-col space-y-3 sm:space-y-4">
                {navigationItems.map((item) => (
                  <div key={item.name} className="w-full">
                    <Link
                      to={item.path}
                      className={`block text-lg text-white hover:text-construction-orange transition-colors duration-200 ${
                        isActiveRoute(item.path) ? "text-construction-orange" : ""
                      }`}
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {item.name}
                    </Link>
                    {item.subItems && (
                      <div className="ml-4 mt-2 space-y-1 sm:space-y-2">
                        {item.subItems.map((subItem) => (
                          <Link
                            key={subItem.name}
                            to={subItem.path}
                            className="block text-gray-300 hover:text-construction-orange text-base break-words"
                            onClick={() => setIsMobileMenuOpen(false)}
                          >
                            {subItem.name}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
                <Button
                  asChild
                  className="btn-construction self-start mt-4 px-6 py-2 sm:py-3 text-lg whitespace-nowrap"
                >
                  <Link to="/contact" onClick={() => setIsMobileMenuOpen(false)}>
                    Contact Us
                  </Link>
                </Button>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
};
