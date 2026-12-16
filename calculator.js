export function calculateTotalIncome(expenses){
    let total = 0;
    for(let i = 0; i < expenses.length; i++){
        if(expenses[i].type?.toLowerCase() === 'income'){
            total += expenses[i].amount;
        }
    }
    return total;
}

export function calculateTotalExpense(expenses){
    let total = 0;
    for(let i = 0; i < expenses.length; i++){
        if(expenses[i].type?.toLowerCase() === 'expense'){
            total += expenses[i].amount
        }
    }
    return total;
}


export function calculateBalance(expenses){
    let totalIncome = calculateTotalIncome(expenses);
    let totalExpense = calculateTotalExpense(expenses);
    return totalIncome - totalExpense;
}