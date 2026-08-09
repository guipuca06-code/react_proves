import { TwitterFollowCard } from './TwitterFollowCard.jsx'

export function App() {
    return (
        <>
        <TwitterFollowCard username="midudev" name="Miguel Ángel Durán" isFollowing={false} />
        <TwitterFollowCard username="miau" name="Guillem Pujol Casimiro" isFollowing={false} />
        <TwitterFollowCard username="martacors" name="Marta Cors Berengueras" isFollowing={false} />
        </>
        
    )
}