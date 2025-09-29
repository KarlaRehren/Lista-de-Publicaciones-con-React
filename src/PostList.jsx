import { useState, useEffect } from 'react';
import './custom.css';

export default function PostList() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchPosts() {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch('https://jsonplaceholder.typicode.com/posts');
        
        if (!response.ok) {
          throw new Error(`Error HTTP: ${response.status}`);
        }

        const data = await response.json();
        
        if (!Array.isArray(data)) {
          throw new Error('Datos inválidos recibidos del servidor');
        }

        const filteredPosts = data.filter(post => post.userId >= 1 && post.userId <= 10);
        
        if (filteredPosts.length === 0) {
          throw new Error('No se encontraron publicaciones');
        }

        // Limitar a solo las primeras 10 publicaciones
        setPosts(filteredPosts.slice(0, 10));
      } catch (err) {
        const errorMessage = err.name === 'TypeError' && err.message.includes('fetch')
          ? 'Sin conexión a internet'
          : err.message;
        setError(errorMessage);
        console.error('Error:', err);
      } finally {
        setLoading(false);
      }
    }

    fetchPosts();
  }, []);

  function handleRetry() {
    window.location.reload();
  }

  // Loading Component usando Bootstrap
  if (loading) {
    return (
      <div className="container-fluid vh-100 d-flex flex-column justify-content-center align-items-center bg-light">
        <div className="spinner-border text-primary" role="status" style={{width: '4rem', height: '4rem'}}>
          <span className="visually-hidden">Loading...</span>
        </div>
        <h2 className="mt-4 text-primary">🔄 Cargando publicaciones...</h2>
        <p className="text-muted">Obteniendo datos de la API</p>
      </div>
    );
  }

  // Error Component usando Bootstrap
  if (error) {
    return (
      <div className="container-fluid vh-100 d-flex flex-column justify-content-center align-items-center">
        <div className="alert alert-danger text-center" role="alert" style={{maxWidth: '600px'}}>
          <div className="display-1 mb-3">❌</div>
          <h2 className="alert-heading">¡Ops! Algo salió mal</h2>
          <p className="mb-3">No se pudieron cargar las publicaciones</p>
          <hr />
          <p className="mb-3"><strong>Error:</strong> {error}</p>
          <button onClick={handleRetry} className="btn btn-danger btn-lg">
            🔄 Intentar de nuevo
          </button>
          <p className="mt-3 text-muted small">
            Verifica tu conexión a internet o intenta más tarde
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="container-fluid px-4">
      {/* Header usando Bootstrap */}
      <header className="bg-primary bg-gradient text-white p-4 mb-4 rounded shadow">
        <div className="d-flex flex-column align-items-center text-center">
          <div className="mb-3">
            <h1 className="display-4 fw-bold mb-2">Lista de Publicaciones</h1>
            <p className="lead mb-0">Explora las últimas publicaciones de nuestra comunidad</p>
          </div>
          <button 
            onClick={handleRetry} 
            className="btn btn-light btn-lg"
            aria-label="Recargar publicaciones"
          >
            🔄 Recargar
          </button>
        </div>
      </header>
      
      {/* Posts Grid usando Bootstrap - 5 publicaciones por fila */}
      <main className="row g-3">
        {posts.map(post => (
          <div key={post.id} className="col-12 col-sm-6 col-md-4 col-lg-20-custom">
            <div className="card h-100 shadow-sm" style={{margin: '0', width: '100%', minWidth: '0'}}>
              <div className="card-header d-flex justify-content-between align-items-center bg-light">
                <span className="badge bg-primary">#{post.id}</span>
                <small className="text-muted">Usuario: {post.userId}</small>
              </div>
              <div className="card-body d-flex flex-column">
                <h5 className="card-title text-capitalize">{post.title}</h5>
                <p className="card-text flex-grow-1">{post.body}</p>
              </div>
            </div>
          </div>
        ))}
      </main>
      
      {/* Footer usando Bootstrap */}
      <footer className="mt-5 mb-4">
        <div className="alert alert-info text-center" role="alert">
          <strong>Mostrando las primeras {posts.length} publicaciones</strong>
          <br />
          <small className="text-muted">
            Las más recientes de nuestra comunidad
          </small>
        </div>
      </footer>
    </div>
  );
}

