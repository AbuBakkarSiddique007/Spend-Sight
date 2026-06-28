export interface Expense {
    _id?: string;
    userId: string;
    title: string;
    amount: number;
    category: string;
    note?: string;
    expenseDate: string | Date;
    createdAt?: Date;
}
