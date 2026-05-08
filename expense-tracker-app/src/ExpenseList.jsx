import styles from "./ExpenseList.module.css"

function ExpenseList({expenses,onDeleteExpense})
{
    return(
        <>
        <div className={styles.expList}>
            {expenses.map((item)=>(
                <div className={styles.card} key={item.id}>
                    <p>{item.date}</p>
                    <p>{item.category}</p>
                    <p>{item.amount}</p>
                    <p>{item.description}</p>
                    <button className={styles.deleteButton} onClick={() => onDeleteExpense(item.id)}>Delete</button>
                </div>
            ))}
            <div className={styles.delete}>
                
            </div>
        </div>    
        </>
    );
}

export default ExpenseList;
