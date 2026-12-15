export type Priority = "low" | "normal" | "high";

export type Todo = {
    id: number;
    text: string;
    priority: Priority,
    done: boolean;
}



export type TodoFormData ={
    text: string;
    priority: Priority,
    done: boolean;
}