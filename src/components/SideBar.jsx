import { useLocation, Link } from 'react-router-dom'
import { dummyProfileData } from '../assets/assets'
import { CalendarIcon, DollarSignIcon, FileTextIcon, LayoutGridIcon, LogOutIcon, MenuIcon, SettingsIcon, UserIcon, XIcon } from 'lucide-react';
import { useEffect, useState } from 'react';

const SideBar = () => {

    const { pathname } = useLocation();

    const [userName, setUserName] = useState('');

    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {

        setUserName(dummyProfileData.firstName + ' ' + dummyProfileData.lastName);

    }, [])

// close mobile sidebar on route change 
// {This effect runs whenever the pathname changes, ensuring that the mobile menu is closed when navigating to a new route.}

    useEffect(() => {
        setMobileMenuOpen(false);
    }, [pathname]);

    
    const role = "" || 'EMPLOYEE';
    const navItems = [
        { name: "Dashboard", href: "/dashboard", icon: LayoutGridIcon },
        role === "ADMIN"
            ? { name: "Employees", href: "/employees", icon: UserIcon }
            : { name: "Attendance", href: "/attendance", icon: CalendarIcon },
        { name: "Leave", href: "/leave", icon: FileTextIcon },
        { name: "Payslips", href: "/payslip", icon: DollarSignIcon },
        { name: "Settings", href: "/settings", icon: SettingsIcon },
    ];

    const handleLogout = () => {
        // Implement your logout logic here
         window.location.href = "/login";
    }

    const sidebarContent = (<>

        {/* brand hedder  */}
        <div className="p-4 border-b border-slate-700">
            <div clasName="flex items-center justify-center">
                <div className="flex items-center gap-3">

                    <UserIcon className="text-blue-400 size-7" />

                    <div className="flex flex-col">
                        <p className="font-bold text-lg text-white">
                            Employee MS
                        </p>

                        <p className="text-sm text-slate-400">
                            Management System
                        </p>
                    </div>

                </div>

                <button className="ml-auto p-2 rounded-md text-gray-700 bg-white shadow-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 lg:hidden"
                    // {/* close button on mobile */}
                    onClick={() => setMobileMenuOpen(false)}>
                    <XIcon size={20} />
                </button>


            </div>
        </div>

        {/* user profile card  */}

        {userName && (
            <div className="p-4 border-b border-slate-700">
                <div className="flex items-center gap-3">

                    <div><span className="w-10 h-10 rounded-xl bg-[#083877] p-2 text-white flex items-center justify-center text-lg font-semibold">
                        {userName.charAt(0).toUpperCase()}
                    </span>
                    </div>
                    <div clasName="min-w-0 flex-1">
                        <p className='text-[13px] font-medium truncate text-slate-200'>{userName}</p>
                        <p className='text-[11px]  font-medium truncate text-slate-500'>{role === "ADMIN" ? "Administrator" : "Employee"}</p>
                    </div>

                </div>
            </div>
        )}

        {/* navigation - level */}

        <div className="px-4 py-2 border-b border-slate-700 text-slate-400 text-xs font-semibold uppercase">
            <p className='text-[13px] font-semibold uppercase tracking-[0.12em] text-slate-500'>Navigation</p>
        </div>

        {/* navigation list */}
        
        <div className="flex flex-col gap-1 p-2">

            {navItems.map((item, index) => {
                const isActive = pathname.startsWith(item.href);
                return (
                    <Link
                        key={item.href}
                        to={item.href}
                        className={`relative flex items-center gap-3 px-3 py-3 rounded-lg 
                               ${isActive
                                ? "bg-blue-600/20 text-white"
                                : "text-slate-400 hover:bg-slate-700/60 hover:text-white"
                            }`}
                    >
                        {/* Active indicator */}
                        {isActive && (
                            <span className="absolute left-0 top-2 bottom-2 w-1 rounded-r-full bg-blue-400" />
                        )}

                        {/* Icon */}
                        <item.icon
                            size={19}
                            strokeWidth={isActive ? 2.5 : 2}
                            className={isActive ? "text-blue-400" : ""}
                        />

                        {/* Name */}
                        <span className="text-sm font-medium">
                            {item.name}
                        </span>
                    </Link>
                );
            }
            )}

        </div>

        {/* logout button */}
        <div className="mt-auto p-4 border-t border-slate-700">

          <button 
          className="flex items-center gap-3 px-3 py-3 rounded-lg text-slate-400 hover:bg-slate-700/60 hover:text-red-600 w-full"
          onClick={handleLogout}>
            <LogOutIcon  className="w-[19px] h-[19px] text-slate-400 hover:text-white" />
            <span className="ml-3 text-sm font-medium text-slate-400 hover:text-white">
              Logout
            </span>
          </button>

        </div>

    </>)

    return (
        <>
            {/* Mobile Hamburger button  */}

            <button onclick={() => setMobileMenuOpen(true)}
                className="md:hidden fixed top-4 left-4 z-50 p-2 rounded-md text-gray-700 bg-white shadow-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
                <MenuIcon size={20} />
            </button>

            {/* mobile overlay */}
            {mobileMenuOpen && (
                <div className="fixed inset-0 z-40 bg-black bg-opacity-50" onClick={() => setMobileMenuOpen(false)} />
            )}



            {/* Desktop Sidebar */}

            <aside className="hidden lg:flex flex-col w-64 bg-[#0B1F3A] text-white border-r border-slate-700 shadow-xl">
                {sidebarContent}
            </aside>

            {/* Mobile Sidebar */}

            <aside className={`lg:hidden fixed top-0 left-0 h-full w-64 bg-[#0B1F3A] text-white border-r border-slate-700 shadow-2xl z-50 transform transition-transform duration-300 ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
                }`}>
                {sidebarContent}
            </aside>

        </>
    )
}

export default SideBar