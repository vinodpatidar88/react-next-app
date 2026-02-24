"use client"

import Link from "next/link"

const UserDetails = () => {
    return(<>
      <div className="p-4 flex flex-col gap-2">
        <h1>Users List</h1>
        <Link href="/users">User List</Link>

        <label> UserName </label>
        <p> pooja </p>
      </div>
    </>)
}

export default UserDetails;