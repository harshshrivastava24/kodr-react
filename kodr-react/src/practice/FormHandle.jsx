// import React, { useRef } from 'react'
import { useForm } from 'react-hook-form'

const FormHandle = () => {
    const {
    register,
    handleSubmit,
    formState: {errors}
  } = useForm({
    mode: "onChange"
})

  return (
    <form onSubmit={handleSubmit((data) => {
      console.log(data)
    })}>
      <input {...register("name", {
        required: "Name Required"
      })} placeholder='Enter a name' type="text" className='p-2 border-2 border-amber-300'/> <br />
      {errors.name && <p>{errors.name.message}</p>}
      <input {...register("email", {
        required: "Email required"
      })} placeholder='Enter email' type="text" className='p-2 border-2 border-amber-300'/> <br />
      {errors.email && <p>{errors.email.message}</p>}
      <input {...register("password", {
        required:"Password is required",
        minLength : {
          value : 6,
          message: "Password must be 6 lengths"
        }
      })} type="text" className='p-2 border-2 border-amber-300' /> <br />
      {errors.password && <p>{errors.password.message}</p>}
      <button type="submit">Submit</button>
    </form>
  )
}

export default FormHandle