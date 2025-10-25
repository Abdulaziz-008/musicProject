import styles from './Section3.module.css'

function Section3(){
    return(
        <>
        <div className={styles.container}>
            <div className={styles.div_left}>
                <p id={styles.title}>SUPPORT ARTISTS, <br/> NOT BIG TECH</p>
                <p id={styles.comment}>Unlike other platforms, 85% of what you pay goes directly to the artists whose work you love. Founded by artists themselves, Echio is committed to fair and transparent business practices.</p>
                <button>Support artists you love</button>   
            </div>

            <div className={styles.div_right}>
                <h1>Support</h1>
            </div>
        </div>
        </>
    )
}
export default Section3