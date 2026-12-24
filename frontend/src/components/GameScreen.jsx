const GameScreen = ({ game }) => {
    const loggedUserJSON = window.localStorage.getItem('loggedUser')
    const loggedUser = loggedUserJSON
        ? JSON.parse(loggedUserJSON)
        : null

    const gameUrl = new URL(game.url, window.location.origin)

    gameUrl.searchParams.set('id', game.id)

    if (loggedUser?.username) {
        gameUrl.searchParams.set('username', loggedUser.username)
    }

    return(
        <iframe
        src={gameUrl.toString()}
        title={game.name}
        className={game.name === 'Dungeon' ? 'game-iframe-dungeon' : 'game-iframe'}
        scrolling="no"
        />
    )
}

export default GameScreen