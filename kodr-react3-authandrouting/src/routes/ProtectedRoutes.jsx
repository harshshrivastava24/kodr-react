import React from 'react'

const ProtectedRoutes = ({children}) => {
    let data = {name: "Harsh"};
    
    if(!data) {
        return;
    }

  return (
    <>{children}</>
  )
}

export default ProtectedRoutes