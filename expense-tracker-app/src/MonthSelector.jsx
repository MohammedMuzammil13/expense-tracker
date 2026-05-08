import styles from './MonthSelector.module.css'

function MonthSelector({selectedMonth, changeMonthNext, changeMonthPrev})
{
    const date=new Date(selectedMonth+"-01")
    const displayMonth=date.toLocaleString("default", { month: "long" })
    return(
    <>
        <div className={styles.MonthSelector}>
            <button className={styles.monthChangeButton} onClick={()=>changeMonthPrev(selectedMonth)}>←</button>
            <span className={styles.monthName}>{displayMonth}, {date.getFullYear()}</span>
            <button className={styles.monthChangeButton} onClick={()=>changeMonthNext(selectedMonth)}>→</button>
        </div>
    </>
    )

}

export default MonthSelector