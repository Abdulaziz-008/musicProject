import styles from './Section4.module.css'

function Section4(){
    return(
        <>
        <div className={styles.container}>

            <div className={styles.div}>
                <h1>What artists did on Echio</h1>        
            </div>
            
        <div className={styles.cards}>
                <div className={styles.card1}>
                    <h1>Workshops</h1>
                    <p>DJ Tennis & Joseph Ashworth gave us tips on how to find the core elements of a track.</p>
                </div>
            
                <div className={styles.card2}>
                    <h1>Listening sessions</h1>
                    <p>Marina Trench dug through the records of a vinyl collector whose identity was kept secret.</p>
                </div>

                <div className={styles.card3}>
                    <h1>Masterclasses</h1>
                    <p>NSDOS did a masterclass on <br
                    /> Creative Coding approach of <br/> composition.</p>
                </div>
            </div>
            <div className={styles.directions}>
                <div className={styles.back}>
                <div className={styles.left}>
                    <img src="left.png" alt="" />
                </div>
                
                <div className={styles.right}>
                    <img src="right.png" alt="" />
                </div>
                </div>

            </div>
        </div>
        </>
    )
}
export default Section4