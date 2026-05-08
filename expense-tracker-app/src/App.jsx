import { useState } from "react" 
import ExpenseForm from "./ExpenseForm"
import ExpenseList from "./ExpenseList";
import ExpenseSummary from "./ExpenseSummary";
import MonthSelector from "./MonthSelector";
function App()
{
    const[selectedMonth,setSelectedMonth]=useState("2026-04")
    const[expenses,setExpenses]=useState([])
    function addExpense(newExpense)
    {
        setExpenses([...expenses,newExpense])
    }

    function deleteExpense(id)
    {
        setExpenses(expenses.filter((expense)=>id!==expense.id));
    }
    function changeMonthNext(selectedMonth)
    {
        const date=new Date(selectedMonth+"-01");
        date.setMonth(date.getMonth()+1)
        const year = date.getFullYear()
        const month = String(date.getMonth() + 1).padStart(2, "0") 
        setSelectedMonth(`${year}-${month}`)         
    }

    function changeMonthPrev(selectedMonth)
    {
        const date=new Date(selectedMonth+"-01")
        date.setMonth(date.getMonth()-1)
        const year=date.getFullYear()
        const month=String(date.getMonth()+1).padStart(2,"0")
        setSelectedMonth(`${year}-${month}`)
    }

    
    const selectedMonthExpenses=expenses.filter((expense)=>expense.date.startsWith(selectedMonth))
    let sum=0;
    for(let i=0;i<selectedMonthExpenses.length;i++)
    {
        sum += Number(selectedMonthExpenses[i].amount);            
    }
    return(
        <>
            <div className="title"><h1>Expense Tracker</h1></div>
            <MonthSelector selectedMonth={selectedMonth} changeMonthNext={changeMonthNext} changeMonthPrev={changeMonthPrev}></MonthSelector>
            <ExpenseForm onAddExpense={addExpense}></ExpenseForm>
            <ExpenseList expenses={selectedMonthExpenses} onDeleteExpense={deleteExpense}></ExpenseList>
            <ExpenseSummary totalExpenses={sum}></ExpenseSummary>
            
        </>
    );
}

export default App