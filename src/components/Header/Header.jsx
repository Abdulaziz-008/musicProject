import styles from './Header.module.css'

function Header(){
    return(
        <>
        <div className={styles.comment}>
            <div>
                <p>We actually only use necessary functional cookies here. No ads or tracking cookies.</p>
                <button>Got it!</button>
            </div>
        </div>
        </>
    )
}
export default Header