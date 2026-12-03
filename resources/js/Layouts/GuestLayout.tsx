import ApplicationLogo from '@/Components/ApplicationLogo';
import DelniLogo from '@/Components/DelniLogo';
import { Link, router, usePage } from '@inertiajs/react';
import { route } from 'ziggy-js';

function logout() {
    router.post(route('logout'));
}
function essays() {
    router.get(route('essay.index'));
}
function opinions() {
    router.get(route('opinion.index'));
}

export default function GuestLayout({ children }) {
    return (
        <>
            <div className=" min-h-screen flex-col items-center bg-gray-100 pt-6 sm:justify-center sm:pt-0 dark:bg-gray-800 overflow-hidden">

                {
                    usePage().props.auth.user &&
                    <button type="submit" onClick={logout} className='w-24 m-8 border-black border rounded-md bg-gray-400 hover:bg-gray-800 transition 2s cursor-pointer'>Logout</button>
                }
                {
                    usePage().props.auth.user &&
                    <button type="submit" onClick={essays} className='w-24 m-8 border-black border rounded-md bg-gray-400 hover:bg-gray-800 transition 2s cursor-pointer'>Peter's Essays</button>
                }
                {
                    usePage().props.auth.user &&
                    <button type="submit" onClick={opinions} className='w-24 m-8 border-black border rounded-md bg-gray-400 hover:bg-gray-800 transition 2s cursor-pointer'>Taim's Opinions</button>
                }
                {children}
            </div>
        </>
    );
}
