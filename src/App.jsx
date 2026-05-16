import { useState } from 'react';

import { useSelector } from 'react-redux';

function App() {

    const users = useSelector(
        state => state.users.users
    );

    const posts = useSelector(
        state => state.posts.posts
    );

    const [selectedUser, setSelectedUser] = useState(null);

    const filteredPosts = posts.filter(
        post => post.userId === selectedUser
    );

    return (

        <div className="container">

            <div className="users">

                <h2>Пользователи</h2>

                {
                    users.map(user => (

                        <button
                            key={user.id}
                            onClick={() => setSelectedUser(user.id)}
                        >
                            {user.name}
                        </button>
                    ))
                }

            </div>

            <div className="posts">

                <h2>Посты</h2>

                {
                    filteredPosts.map(post => (

                        <div
                            key={post.id}
                            className="card"
                        >
                            <h3>{post.title}</h3>

                            <p>{post.body}</p>
                            <hr />
                        </div>
                    ))
                }

            </div>

        </div>
    );
}

export default App;