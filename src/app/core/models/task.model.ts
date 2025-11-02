export type Priority = 'נמוכה' | 'בינונית' | 'גבוהה';
export type Status = 'ממתינה' | 'בתהליך' | 'הושלמה';

export interface Task {
    id: number;
    title: string;
    description?: string;
    priority: Priority;
    dueDate: string;    // 'DD/MM/YYYY'
    status: Status;
}
