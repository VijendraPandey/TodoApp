import React, { useState } from 'react'
import { nanoid } from 'nanoid'
import {useForm} from 'react-hook-form'
import {toast} from 'react-toastify'


const Create = (props) => {

  const todos = props.todos;
  const setTodos = props.setTodos;

  const {register, handleSubmit, reset, formState:{errors}} = useForm();

  const [check, setCheck] = useState(false);

  const submitHandler = (data) => {
        data.id = nanoid();

        const copyTodos =  [...todos];
        copyTodos.push(data);
        setTodos(copyTodos);
        toast.success("Todo Created!")
        reset();
    }
  
  return (
    <div className='w-[60%] p-10'>
        <h1 className='mb-10 text-5xl font-thin'>Set <span className='text-red-400'>Reminder</span> for tasks</h1>
        <form onSubmit={handleSubmit(submitHandler)}>
            <input
                {...register("title", {required:"Title can not be empty"})}
                className='border-b w-full text-2xl font-thin p-2 outline-0'
                type="text" 
                placeholder="Title" />
            <br />
            {/* {errors && errors.title && errors.title.message && <small>{errors.title.message}</small>} */}
            <small className="font-thin text-red-400">{errors?.title?.message}</small>
            <br />
            <input 
              {...register("isChecked")}
              type="checkbox"/> Completed
            <br />
            <br />
            <button className='mt-5 text-xl px-10 py-2 border rounded' type="submit">Submit</button>
        </form>
    </div>
  )
}

export default Create