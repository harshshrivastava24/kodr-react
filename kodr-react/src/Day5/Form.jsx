import {useForm} from 'react-hook-form'
const Form = ({updatedUser, setToggle, setUsers, setUpdatedUser}) => {
    const {handleSubmit,
           register,
           formState: {errors}
    } = useForm({
        mode: "onChange"
    })

    const submitForm = (data) => {
        if(updatedUser) {
            let newUser = {
                name: {
                    ...updatedUser.name,
                    firstname: data.name
                },
                email: data.email,
                phone: data.phone
            }

            setUsers((prev) => {
                return prev.map((user) => {
                return user.id === updatedUser.id?{...user, ...newUser} : user
                })
            })
            
            setToggle(false)
            setUpdatedUser(null)
            
        }
    }
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
      <form className="w-full max-w-lg rounded-2xl bg-white p-8 shadow-xl" onSubmit={handleSubmit(submitForm)}>
        <h2 className="mb-6 text-2xl font-bold text-gray-900">
          Update User
        </h2>

        <div className="space-y-5">
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              First Name
            </label>

            <input
            {...register("name")}
              type="text"
              className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              placeholder="Enter first name"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Email
            </label>

            <input
            {...register("email")}
              type="email"
              className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              placeholder="Enter email"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Phone
            </label>

            <input
            {...register("phone")}
              type="tel"
              className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              placeholder="Enter phone number"
            />
          </div>
        </div>

        <button
          type="submit"
          className="mt-6 w-full rounded-lg bg-blue-600 px-4 py-3 font-medium text-white transition hover:bg-blue-700"
        >
          Update
        </button>
      </form>
    </div>
  )
}

export default Form

