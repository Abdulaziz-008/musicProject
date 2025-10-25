import React, { useState } from "react";
import styles from './Navigation.module.css'

function Navigation(){
    const [menuOpen, setMenuOpen] = useState(false);
    return(
        <>
        <div className={styles.container}>
        <div className={`${styles.nav} ${menuOpen ? styles.active : ""}`}>
            <div className={styles.nav_left}>
                <ul>
                    <li><a href="#">UPCOMING</a></li>
                    <li><a href="#">VIDEOS</a></li>
                    <li><a href="#">ARTISTS</a></li>
                    <li><a href="#">BLOG</a></li>
                </ul>
            </div>

            <div className={styles.nav_right}>
                <ul>
                    <li><a href="#">JOIN</a></li>
                    <li><a href="#">/</a></li>
                    <li><a href="#">ARE YOU AN ARTISTS?</a></li>
                    <li><a href="#">/</a></li>
                    <li><a href="#">LOGIN</a></li>
                </ul>

                <img src="fB.png" alt="" />
                <img src="iN.png" alt="" />
                <img src="tR.png" alt="" />


                <div className={`${styles.burger} ${menuOpen ? styles.open : ""}`}
                onClick={() => setMenuOpen(!menuOpen)}>


                    <div></div>
                    <div></div>
                    <div></div>

                </div>
            </div>


        </div>


        </div>

        </>
    );
}
export default Navigation