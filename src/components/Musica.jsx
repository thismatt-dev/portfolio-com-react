function Musica() {
    return (
        <article id="musica">
            <h2><i className="fa-solid fa-music"></i> Música Favorita</h2>
            <div id="musica-container">
                <iframe data-testid="embed-iframe" style={{ borderRadius: '12px' }} src="https://open.spotify.com/embed/track/2zYzyRzz6pRmhPzyfMEC8s?utm_source=generator&si=4a422a1e1d684827" width="100%" height="352" frameBorder="0" allowFullScreen allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy" title="Música favorita"></iframe>
            </div>
        </article>
    );
}

export default Musica;
