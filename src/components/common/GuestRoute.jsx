import { useEffect } from "react";
import { useSelector } from "react-redux";
import { useNavigate, Outlet } from "react-router-dom";
import { useAppDispatch } from "../../redux/hooks";
import { toggleTheme, setTheme } from "../../redux/features/theme/themeSlice.js";
// Assume the default landing path after login is /admin or /member
// You might want to calculate the correct landing path based on user role.
const getDashboardPath = (role) => {
    switch (role.toLowerCase()) {
        case 'admin':
            return '/admin';
        case 'member':
            return '/member';
        case 'librarian':
            // Assuming a librarian path exists
            return '/librarian-dashboard'; 
        default:
            return '/'; // Fallback
    }
}

export default function GuestRoute() {
    const navigate = useNavigate();
    const dispatch = useAppDispatch();
    
    // Get the persisted state
    const authStatus = useSelector((state) => state.auth.status);
    const user = useSelector((state) => state.auth.user);
    const isRehydrated = useSelector((state) => state._persist.rehydrated);

    const themeActions = {
        toggleTheme: () => dispatch(toggleTheme()),
        setTheme: (v) => dispatch(setTheme(v)),
      };

    useEffect(() => {
        // Wait for persistence to finish loading the state
        if (!isRehydrated) {
            return;
        }

        // If the user is logged in (authStatus is true), redirect them
        if (authStatus) {
            const dashboardPath = getDashboardPath(user?.role || 'member'); 
            navigate(dashboardPath, { replace: true });
        }
        
        // If not logged in, the component renders its children (the login page)
    }, [isRehydrated, authStatus, user, navigate]);

    // Show nothing or a loading spinner while the state is being checked
    if (!isRehydrated || authStatus) {
        return <div>Redirecting...</div>; 
    }
    
    // If not authenticated and rehydration is done, render the child route
    return <Outlet context={themeActions} />;
}