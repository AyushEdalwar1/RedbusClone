import { useState } from "react";

import {
    IoIosMenu,
} from "react-icons/io";

import { IoPersonSharp } from "react-icons/io5";
import { IoLanguageOutline ,IoSearchOutline ,IoWalletOutline} from "react-icons/io5";
import {
    MdOutlineLocalOffer,
    MdOutlineSchedule
} from "react-icons/md";

import { BsExclamationCircle } from "react-icons/bs";
import { GoQuestion } from "react-icons/go";
import { TbCancel } from "react-icons/tb";
import { FcBusinesswoman } from "react-icons/fc";

import styles from "./Sidebar.module.css";


export default function Sidebar({onClose}) {

    const [isLogin, setIsLogin] = useState(false);

    const sideBarItems = [
        {
            sortOrder: 1,
            isHeader: true,
            data: "My details",
            icon: null,
            isSubButton: false
        },
        {
            sortOrder: 2,
            isHeader: false,
            data: "Bookings",
            icon: IoIosMenu,
            isSubButton: true
        },
        {
            sortOrder: 3,
            isHeader: false,
            data: "Personal information",
            icon: IoPersonSharp,
            isSubButton: true
        },

        {
            sortOrder: 4,
            isHeader: true,
            data: "Payments",
            icon: null,
            isSubButton: false
        },
        {
            sortOrder: 5,
            isHeader: false,
            data: "RedBus Wallet",
            icon: IoWalletOutline,
            isSubButton: false
        },

        {
            sortOrder: 6,
            isHeader: true,
            data: "More",
            icon: null,
            isSubButton: false
        },
        {
            sortOrder: 7,
            isHeader: false,
            data: "Offers",
            icon: MdOutlineLocalOffer,
            isSubButton: false
        },
        {
            sortOrder: 8,
            isHeader: false,
            data: "Know about redBus",
            icon: BsExclamationCircle,
            isSubButton: false
        },
        {
            sortOrder: 9,
            isHeader: false,
            data: "Help",
            icon: GoQuestion,
            isSubButton: false
        },
        {
            sortOrder: 10,
            isHeader: false,
            data: "Cancel ticket",
            icon: TbCancel,
            isSubButton: false
        },
        {
            sortOrder: 11,
            isHeader: false,
            data: "Reschedule ticket",
            icon: MdOutlineSchedule,
            isSubButton: false
        },
        {
            sortOrder: 12,
            isHeader: false,
            data: "Search ticket",
            icon: IoSearchOutline,
            isSubButton: false
        },
        {
            sortOrder: 13,
            isHeader: false,
            data: "Language",
            icon: IoLanguageOutline,
            isSubButton: false
        },
    ];


    return (
        <aside className={styles.sidebar}>

            <div className={styles.sidebarHeader}>
                <p>Account</p>
                <button onClick={onClose}>X</button>
            </div>

            {isLogin ? (

                <div className={styles.userSection}>

                    {/* User Image */}
                    <img
                        src=""
                        alt="User"
                    />

                    {/* User Statistics */}
                    <div className={styles.stats}>

                        <div>
                            <p>0</p>
                            <span>Total Trips</span>
                        </div>

                        <div>
                            <p>0</p>
                            <span>Traveled</span>
                        </div>

                        <div>
                            <p>0</p>
                            <span>Carbon Saving</span>
                        </div>

                    </div>

                </div>

            ) : (

                <div className={styles.loginSection}>

                    <h4>
                        Log in to manage your bookings
                    </h4>

                    <button
                        onClick={() => setIsLogin(true)}
                    >
                        Login
                    </button>

                    <div>
                        <span>
                            Do you have an account?
                        </span>

                        <button>
                            Sign up
                        </button>
                    </div>

                </div>

            )}


            <div className={styles.menu}>

                {sideBarItems.map((item) => {

                    /*
                     * Section Header
                     */
                    if (item.isHeader) {

                        return (
                            <p
                                key={item.sortOrder}
                                className={styles.sectionHeader}
                            >
                                {item.data}
                            </p>
                        );

                    }


                    /*
                     * Hide login-dependent items
                     * when user is not logged in
                     */
                    if (
                        item.isLoginDependent &&
                        !isLogin
                    ) {
                        return null;
                    }


                    /*
                     * Dynamic icon component
                     */
                    const Icon = item.icon;


                    /*
                     * Menu item
                     */
                    return (
                        <div
                            key={item.sortOrder}
                            className={styles.menuItem}
                        >

                            {/* Icon */}

                            {Icon && (
                                <Icon
                                    className={styles.icon}
                                />
                            )}


                            {/* Text */}

                            <span>
                                {item.data}
                            </span>

                        </div>
                    );

                })}

                <div className={styles.menuItem}>
                    <FcBusinesswoman/>
                    <span>Booking for women</span>
                    <input type="checkBox" />
                </div>
                
                {isLogin && <div className={styles.menuItem}>
                    <link>Logout</link>
                </div>}
            </div>
            
            
        </aside>
    );
}