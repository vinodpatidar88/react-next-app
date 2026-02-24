"use client";

import Link from "next/link";

const users = [
    {id: 1, name: 'vinod'},
    {id: 2, name: 'pooja'},
    {id: 3, name: 'loveable'}
]

const ListUsers = () => {
  return (
    <div>
      <h1>List of Users</h1>
        <ul>
            {users.map((user) => (
                <li key={user.id}>
                    <Link href={`/users/${user.id}`}>
                    {user.name}
                    </Link>
                </li>
            ))}
        </ul>
    </div>
  );
};

export default ListUsers;