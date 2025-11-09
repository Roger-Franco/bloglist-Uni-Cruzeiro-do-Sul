import { Link } from 'react-router-dom'


const Users = ({users}) => {
  console.log(users, 'users')
  return (
    <div>
        <h2>Users</h2>
        {/* <Users /> */}
        {/* <ul> */}
            <table>
              <tr>
                <th>Users</th>
                <th>blogs created</th>
              </tr>
          {users && users.map((user) => (
              <tr>
                <Link to={`/users/${user.id}`}>{user.name}</Link>
                <td>{user.blogs.length}</td>
              </tr>
            // <li key={user.id}>{user.name}</li>
          ))}
          </table>
        {/* </ul> */}
      </div>
  )
}

export default Users