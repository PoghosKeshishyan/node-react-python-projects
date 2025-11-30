import { Outlet } from 'react-router-dom'
import { AdminNavbar } from "./AdminNavbar";

export function AdminLayout() {
    return (
        <div className='AdminLayout'>
            <AdminNavbar />
            <Outlet />
        </div>
    )
}