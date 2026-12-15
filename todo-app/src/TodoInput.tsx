import type {TodoFormData} from "./todo.ts";
import {useForm} from "react-hook-form";

type TodoInputProps ={
    onAdd:(todo:TodoFormData) => void;
    onClearAll:()=>void;

}

export function TodoInput({onAdd, onClearAll}:TodoInputProps){

    const{register, reset, handleSubmit, watch} = useForm<TodoFormData>();

    const priority = watch("priority");


    function onSubmit(todo:TodoFormData){
        // SCHRITT 3 --> onAdd --> APP --> handleAdd
        onAdd(todo);
        reset();
    }

    // SCHRITT 2 --> handleSubmit(onSubmit);
    return (
        <section>
            <form onSubmit={handleSubmit(onSubmit)}>
                <label htmlFor="title">Title</label>


                <input type="text" id="title" {...register("text")}/>
                <select
                    id="priority"
                    className={`priority-select priority-${priority ?? "low"}`}
                    {...register("priority")}
                >
                    <option value="low">LOW</option>
                    <option value="normal">NORMAL</option>
                    <option value="high">HIGH</option>
                </select>

                <button type="submit">Submit</button>
                <button type="button" onClick={onClearAll}>ClearAll</button>
            </form>
        </section>
    )
}