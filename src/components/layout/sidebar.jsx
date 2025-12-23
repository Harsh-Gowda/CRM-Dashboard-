import React from 'react';
import { Link } from 'react-router-dom';
const Sidebar = () => {

    const menuItems =
        [

            { id: 1, name: 'Dashboard', icon: '📊', path: '/' },
            { id: 2, name: 'Contacts', icon: '👥', path: '/contact' },
            { id: 3, name: 'Deals', icon: '💰', path: '/Deals' },
            { id: 4, name: 'Reports', icon: '📈', path: '/Reports' },
            { id: 5, name: 'Task', icon: '✅', path: '/Task' },
            { id: 6, name: 'Calendar', icon: '📅', path: '/Calendar' },
            { id: 7, name: 'Settings', icon: '⚙️', path: '/Settings' },

        ]
    return (
        <div className='w-64 min-h-screen bg-gray-900 text-white text-2xl p-4'>
            <div className='flex items-center space-x-3 mb-5'>
                <img src="./src/assets/cropped-magnific-web-logo-1-1.png" alt='logo' width={200} />
            </div>
            <h2 className='text-2xl p-2'>Sidebar</h2>
            <div className='flex item-center space-y-2 mb-5'>
            </div>

            {/* // Navbar menu items */}
            <nav className="space-y-2">
                {menuItems.map((item) => (
                    <Link key={item.id} to={item.path} className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-800 block">
                        <span className="text-base">{item.icon}</span>
                        <span className="text-base">{item.name}</span>
                    </Link>
                ))}
            </nav>
            <div className='mt-10 pt-4 border-t border-gray-700'>
                <div className='flex flex-col items-start space-y-2'>
                    <a href="/admin"><p className='text-base'>Admin</p></a>
                    <a href="/sales"><p className='text-base'>Sales</p></a>
                    <a href="/tech"><p className='text-base'>Tech</p></a>
                </div>
            </div>
        </div>
    )
}

export default Sidebar;