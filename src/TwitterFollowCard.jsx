import { useState } from 'react'

export function TwitterFollowCard({username, name,  isFollowing: initialIsFollowing}) {
    const [isFollowing, setIsFollowing] = useState(initialIsFollowing)

    const handleClick = () => {
        setIsFollowing(!isFollowing)
    }
    return (
        <article className="profile">
            <header>
                <img src={`https://i.pravatar.cc/150?u=${username}`} alt="User avatar" />
                <div>
                    <strong>
                        {name}
                    </strong>
                    <span>@{username}</span>
                </div>
            </header>

            <aside>
                <button onClick={handleClick}>
                    {isFollowing ? 'Dejar de seguir' : 'Seguir'}
                </button>
            </aside>
        </article>
    )
}