import { useState } from "react";
import { Outlet } from "react-router-dom";

import Header from "../../components/Header/Header";
import Footer from "../../components/Footer/Footer";
import Sidebar from "../../components/Sidebar/Sidebar";

import styles from "./MainLayout.module.css"; 

function MainLayout() {

    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    return (
        <div className={styles.layout}>

            <Header
                onAccountClick={() => setIsSidebarOpen(true)}
            />

            <div className={styles.body}>

                <main className={styles.content}>
                    <Outlet />
                </main>

            </div>

            <Footer />
            {/* Sidebar Overlay */}

            {isSidebarOpen && (
                <div className={styles.overlay}>

                    {/* Backdrop */}
                    <div
                        className={styles.backdrop}
                        onClick={() => setIsSidebarOpen(false)}
                    />

                    {/* Sidebar */}
                    <div className={styles.sidebarContainer}>
                        <Sidebar
                            onClose={() => setIsSidebarOpen(false)}
                        />
                    </div>

                </div>
            )}

        </div>
    );
}

export default MainLayout;