import styles from "./ExpenseSummary.module.css"
function ExpenseSummary({totalExpenses})
{
    return(
    <>
        <div className={styles.totalExpenses}>
            <h3>Total Expenses: {totalExpenses} Rs</h3>
        </div>


    </>

    );

}

export default ExpenseSummary