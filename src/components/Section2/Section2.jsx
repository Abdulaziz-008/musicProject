import styles from './Section2.module.css'

function Section2(){
    return(
        <>
        <div className={styles.container}>
            <div className={styles.div_left}>
            <h1>Exchange</h1>
            </div>

        <div className={styles.div_right}>
            <p id={styles.title}>AN INTRACTIVE <br/> AND MEANINGFULL <br/> CONNECTION</p>
            <p id={styles.comment}>There’s no substitute for live exchange. With Echio, we offer a deeper level of interaction between artists and fans. Fans ask their favorite artists questions, access exclusive shared files. Artists can involve their biggest fans into their creative process or get instant feedback on their work in progress.</p>
            <button>Get involved</button>   
        </div>
        </div>


        </>
    )
}
export default Section2