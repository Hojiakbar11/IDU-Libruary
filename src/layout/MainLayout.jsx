import React from 'react'
import Header from '../Components/header'
import { Outlet } from 'react-router-dom'
// import Footer from '../Components/footer'

const MainLayout = () => {
    return (
        <div className='w-full min-h-screen flex flex-col'>
            <Header />
            <main className='grow '>
                <Outlet />
            </main>
            {/* <Footer /> */}

        </div>
    )
}

export default MainLayout
