// import React, { useSyncExternalStore } from 'react'

const UserCard = ({ users, setUpdatedUser, setToggle }) => {
  return (
    <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-md">
      <div className="flex items-center gap-4">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-blue-100 text-xl font-semibold text-blue-600">
          {users.name.firstname[0].toUpperCase()}
          {users.name.lastname[0].toUpperCase()}
        </div>

        <div>
          <h2 className="text-xl font-semibold capitalize text-gray-900">
            {users.name.firstname} {users.name.lastname}
          </h2>

          <p className="text-sm text-gray-500">@{users.username}</p>
        </div>
      </div>

      <div className="mt-6 space-y-3">
        <div>
          <p className="text-xs font-medium uppercase text-gray-400">
            Email
          </p>
          <p className="text-sm text-gray-700">{users.email}</p>
        </div>

        <div>
          <p className="text-xs font-medium uppercase text-gray-400">
            Phone
          </p>
          <p className="text-sm text-gray-700">{users.phone}</p>
        </div>

        <div>
          <p className="text-xs font-medium uppercase text-gray-400">
            Address
          </p>
          <p className="text-sm capitalize text-gray-700">
            {users.address.number}, {users.address.street}
            <br />
            {users.address.city}, {users.address.zipcode}
          </p>
        </div>
      </div>

      <div className="mt-6 flex gap-3">
        <button className="flex-1 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700" onClick={() => {setUpdatedUser(users)
            setToggle(true)
        }}>Update</button>
        <button className="flex-1 rounded-lg bg-red-500 px-4 py-2 text-sm font-medium text-white transition hover:bg-red-600">Delete</button>
      </div>
    </div>
  );
};

export default UserCard;