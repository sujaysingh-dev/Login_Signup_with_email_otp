import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';

export default function Header() {
    // Example state for login status. You can replace this with actual auth logic.
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    // You can use useEffect to check for login status when the component mounts
    useEffect(() => {
        // Check for the user's login status in localStorage or wherever you store auth state
        const user = localStorage.getItem('user'); // Example: 'user' in localStorage
        if (user) {
            setIsLoggedIn(true);
        } else {
            setIsLoggedIn(false);
        }
    }, []);

    return (
        <div className="h-[10vh] w-full sm:px-12 px-2 duration-500 flex items-center justify-between bg-black/80 text-white">
            <Link to={'/'} className="text-2xl font-semibold">ESPA<span className="text-red-500">T</span></Link>
            <div className="flex items-center">
                {!isLoggedIn ? (
                    // Show Login button when not logged in
                    <Link to={'/login'} className="w-[4rem] border flex items-center justify-center rounded-full pb-1 hover:border-green-500 hover:text-green-500 duration-500">
                        Login
                    </Link>
                ) : (
                    // Show user icon when logged in
                    <Link to={'/profile'} className="h-[2.2rem] w-[2.2rem] rounded-full border flex items-center justify-center">
                        {/* You can replace the placeholder with the user's image */}
                        <img src="https://via.placeholder.com/40" alt="User" className="h-full w-full rounded-full" />
                    </Link>
                )}
            </div>
        </div>
    );
}
