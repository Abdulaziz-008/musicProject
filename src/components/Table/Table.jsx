import styles from './Table.module.css'

function Table(){
    return(
        <>
        <div className={styles.container}>
            <div class={styles.wrap}>
    {/* <!-- Tepada chap tomonda sarlavha --> */}
                <h1 class={styles.page_title}>HIGHLIGHTS</h1>

    {/* <!-- Jadval: 14 qator, har qator 3 bo'lim --> */}
                <table class={styles.simple_table}>
                  <tbody>
                    <tr><td>CHASSOL</td><td>CREATING A TRACK FROM A TO B</td><td>1 Dec 2022 - 08:00PM</td></tr>
                    <tr><td>Low Jack</td><td>Baiser Mortel avec Low Jack, Le Diouck</td><td>23 Nov 2022 - 07:00PM</td></tr>
                    <tr><td>MKL</td><td>INSIDE TEXTURES (2 HOURS)</td><td>16 Oct 2022 - 01:00PM</td></tr>
                    <tr><td>Biesmans</td><td>Track breakdown: "Vanishing Flowers"</td><td>13 Oct 2022 - 05:00PM</td></tr>
                    <tr><td>Frank Wiedemann</td><td>Track Breakdown: "REJ"</td><td>27 Sep 2022 - 06:00PM</td></tr>
                    <tr><td>Fat Tony</td><td>In-Studio w/ Steel Tipped Dove</td><td>17 Sep 2022 - 09:00PM</td></tr>
                    <tr><td>JB Dunckel</td><td>Track Breakdown: "Spark"</td><td>13 Sep 2022 - 05:00PM</td></tr>
                    <tr><td>Luke Slater</td><td>Limitations in creation - Nuits Sonores workshop</td><td>25 May 2022 - 11:23AM</td></tr>
                    <tr><td>Para One</td><td>Scoring films</td><td>8 May 2022 - 04:46PM</td></tr>
                    <tr><td>Paloma Colombe</td><td>Paloma Colombe</td><td>11 Apr 2022 - 04:53PM</td></tr>
                    <tr><td>Marina Trench</td><td>Remote Digging - Marina Trench Take Over</td><td>31 Mar 2022 - 05:21PM</td></tr>
                    <tr><td>DJ TENNIS</td><td>DJ Tennis & Joseph Ashworth - Arrangement & Production workshop</td><td>28 Jan 2022 - 06:07PM</td></tr>
                    <tr><td>NSDOS</td><td>Creative Coding & Music by NSDOS</td><td>26 Jan 2022 - 04:10PM</td></tr>
                    <tr><td>Lauer</td><td>Track Breakdown: Sueno Hebreo (Lauer Remix)</td><td>20 Jan 2022 - 06:28PM</td></tr>
                  </tbody>
                </table>
              </div>


        </div>
        </>

    );
}
export default Table