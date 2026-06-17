// import React from "react";
// import Header from "./header";
// import Footer from "./footer";
// import { Outlet } from "react-router-dom";

// function All(){
//     //   const location = useLocation();
    
//     // // 1. Detect if the user is currently looking at an admin page
//     // const isAdminPage = location.pathname.includes('admin');
//     return(
//         <>
     

//         <Header/>
//         <Outlet/>
//         {/* <div className={isAdminPage ? "pl-20 md:pl-64 transition-all duration-300 w-full" : "w-full"}></div> */}
//         <Footer/> 
        
//         </>
//     )
// }

// export default All;

import React from "react";
import { Outlet, useLocation } from "react-router-dom";
import Header from "./header";
import Footer from "./footer";

function All() {
    const location = useLocation();
    
    // Checks if 'admin' is anywhere in the URL path
    const isAdminPage = location.pathname.includes('admin');

    return (
        <>
            {/* Only show the public header if NOT on an admin page */}
            {!isAdminPage && <Header />}
            
            {/* FIXED: Removed the extra left padding (pl-20 md:pl-64) for admin pages */}
            <main className="w-full min-h-screen">
                <Outlet />
            </main>
            
            {/* Only show the website footer if NOT on an admin page */}
            {!isAdminPage && <Footer />} 
        </>
    );
}

export default All;