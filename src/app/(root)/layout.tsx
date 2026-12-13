import Navbar from '@/components/shared/Navber';
import React, { Children } from 'react';

const Rootlayout = ({children}) => {
    return (
       <>
       
       <Navbar/>
       {children}
       </>
    );
};

export default Rootlayout;