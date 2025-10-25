import styles from './Section1.module.css'

function Section1(){
    return(
        <>
        <div className={styles.container}>
            <div className={styles.div_left}>
                <p id={styles.title}>A UNIQUE WAY TO EXPERIENCE YOUR FAVOURITE ARTISTS</p>
                <p id={styles.comment}>Echio creates a live window into how your favourite artists <br/> work, how they think, how they approach creative <br/> problems and overcome technical once</p>
                <button>Get inspired</button>   
            </div>

            <div className={styles.div_right}>
                <h1>Experience</h1>
            </div>
            

            
        </div>
        </>
    )
}
export default Section1