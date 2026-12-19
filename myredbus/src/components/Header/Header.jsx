import { Link } from "react-router-dom";
import { IoMdMenu } from "react-icons/io";
import { BsQuestion } from "react-icons/bs";
import { RiAccountCircle2Line } from "react-icons/ri";
import { FaHotel } from "react-icons/fa";

import redbusLogo from "../../assets/redbusLogo.png";
import styles from "./Header.module.css";

function Header({onAccountClick}) {
    return (
        <header className={styles.header}>

            {/* Logo */}
            <div className={styles.logoContainer}>
                <img src={redbusLogo} alt="RedBus" />
            </div>

            {/* Main Navigation */}
            <nav className={styles.leftSection}>

                <Link to="/" className={`${styles.navItem} ${styles.active}`}>
                <span>Bus tickets</span>
                </Link>

                <Link to="/trains" className={styles.navItem}>
                    <span>Train tickets</span>
                </Link>

                <Link to="/hotels" className={styles.navItem}>
                    <span>Hotels</span>
                </Link>

            </nav>

            {/* Right Navigation */}
            <nav className={styles.rightSection}>

                <Link to="/bookings" className={styles.rightItem}>
                    <IoMdMenu />
                    <span>Bookings</span>
                </Link>

                <Link to="/help" className={styles.rightItem}>
                    <BsQuestion />
                    <span>Help</span>
                </Link>

                <button onClick={onAccountClick} className={styles.rightItem}>
                    <RiAccountCircle2Line />
                    <span>Account</span>
                </button>

            </nav>

        </header>
    );
}

export default Header;