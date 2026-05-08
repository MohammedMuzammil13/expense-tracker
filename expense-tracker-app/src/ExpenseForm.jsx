import { useState } from "react";
import styles from "./ExpenseForm.module.css"
function ExpenseForm({onAddExpense})
{
    const[date,setDate]=useState("");
    const[category,setCategory]=useState("Food");
    const[amount,setAmount]=useState("");
    const[description,setDescription]=useState("");
    const[showForm,setShowForm]=useState(false);
    function handleSubmit(e)
    {
        e.preventDefault()
        if(amount==="" || category==="" || date==="")
        {
            return
        }
        const newExpense={
            id:Date.now(),
            date:date,
            amount:amount,
            description:description,
            category:category
        }
        onAddExpense(newExpense)
        
        setDate("");
        setCategory("");
        setAmount("");
        setDescription("");
        setShowForm(!showForm)
        
        console.log(newExpense)
    }
    return(
    <>
        <div className={styles.main}>
            <div className={styles.mainButtonDiv}>
                <button className={styles.mainButton} onClick={()=>setShowForm(!showForm)}>Add Expense</button>
            </div>
            {
            showForm &&
                <div>
                    <form onSubmit={handleSubmit} className={styles.form}>
                        <label>Date:</label>
                        <input type="date" value={date} onChange={(e)=>setDate(e.target.value)} className={styles.inputBoxes}/>
                        <label>Category:</label>
                        <select value={category} onChange={(e)=>setCategory(e.target.value)} className={styles.inputBoxes}>
                            <option value="Food">Food</option>
                            <option value="Transport">Transport</option>
                            <option value="Entertainment">Entertainment</option>
                            <option value="Essentials">Essentials</option>
                            <option value="Others">Others</option>
                        </select>
                        <label htmlFor="">Amount:</label>
                        <input type="number" value={amount} onChange={(e)=>setAmount(e.target.value)} className={styles.inputBoxes}/>
                        <label>Description:</label>
                        <input type="text" value={description} onChange={(e)=>setDescription(e.target.value)} className={styles.inputBoxes}/>
                        <button type="submit" className={styles.submitButton}>Submit</button>
                    </form>
                </div>
            }
        </div>
    </>    
        
    );
    

}

export default ExpenseForm