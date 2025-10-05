'use client';

import { useState } from 'react';
import { fetchFilms, Film } from '../lib/api';


const styles = `
  @tailwind base;
  @tailwind components;
  @tailwind utilities;

  .line-clamp-2 {
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  .group:hover .group-hover\\:scale-105 {
    transform: scale(1.05);
  }
`;

export default function Home() {
  const [searchTerm, setSearchTerm] = useState('');
  const [films, setFilms] = useState<Film[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async () => {
    if (!searchTerm.trim()) return;
    
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetchFilms(searchTerm);
      if (response.Response === 'True') {
        setFilms(response.Search);
      } else {
        setFilms([]);
        setError('Фильмы не найдены. Попробуйте другой запрос.');
      }
    } catch (error) {
      setError('Ошибка при поиске фильмов. Проверьте подключение к интернету.');
      console.error('Error fetching films:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <>
      <style jsx global>{styles}</style>
      <div style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%)',
        padding: '2rem 1rem'
      }}>
        {/* Header */}
        <div style={{
          maxWidth: '56rem',
          margin: '0 auto 3rem auto',
          textAlign: 'center'
        }}>
          <h1 style={{
            fontSize: '3rem',
            fontWeight: 'bold',
            color: '#1f2937',
            marginBottom: '1rem'
          }}>
            🎬 FilmFinder
          </h1>
          <p style={{
            fontSize: '1.25rem',
            color: '#4b5563'
          }}>
            Найдите любой фильм в базе данных OMDB
          </p>
        </div>

        
        <div style={{
          maxWidth: '42rem',
          margin: '0 auto 3rem auto'
        }}>
          <div style={{
            background: 'white',
            borderRadius: '1rem',
            boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)',
            padding: '0.5rem',
            display: 'flex',
            alignItems: 'center'
          }}>
            <input 
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Введите название фильма..."
              style={{
                flex: '1',
                padding: '1rem 1.5rem',
                fontSize: '1.125rem',
                border: 'none',
                outline: 'none',
                borderRadius: '1rem',
                background: 'transparent'
              }}
            />
            <button 
              onClick={handleSearch}
              disabled={loading || !searchTerm.trim()}
              style={{
                background: 'linear-gradient(135deg, #3b82f6, #6366f1)',
                color: 'white',
                padding: '1rem 2rem',
                borderRadius: '0.75rem',
                fontWeight: '600',
                fontSize: '1.125rem',
                border: 'none',
                cursor: loading || !searchTerm.trim() ? 'not-allowed' : 'pointer',
                opacity: loading || !searchTerm.trim() ? 0.5 : 1,
                marginLeft: '0.5rem',
                transition: 'all 0.2s ease'
              }}
              onMouseOver={(e) => {
                if (!loading && searchTerm.trim()) {
                  e.currentTarget.style.background = 'linear-gradient(135deg, #2563eb, #4f46e5)';
                }
              }}
              onMouseOut={(e) => {
                if (!loading && searchTerm.trim()) {
                  e.currentTarget.style.background = 'linear-gradient(135deg, #3b82f6, #6366f1)';
                }
              }}
            >
              {loading ? (
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  <div style={{
                    width: '20px',
                    height: '20px',
                    border: '2px solid white',
                    borderTop: '2px solid transparent',
                    borderRadius: '50%',
                    animation: 'spin 1s linear infinite',
                    marginRight: '0.5rem'
                  }}></div>
                  Поиск...
                </div>
              ) : (
                '🔍 Найти'
              )}
            </button>
          </div>
          
          {!searchTerm.trim() && (
            <p style={{
              color: '#6b7280',
              textAlign: 'center',
              marginTop: '1rem',
              fontSize: '0.875rem'
            }}>
             
            </p>
          )}
        </div>

       
        {error && (
          <div style={{
            maxWidth: '42rem',
            margin: '0 auto 2rem auto'
          }}>
            <div style={{
              background: '#fef2f2',
              border: '1px solid #fecaca',
              color: '#dc2626',
              padding: '1.5rem',
              borderRadius: '0.75rem',
              textAlign: 'center'
            }}>
              ⚠️ {error}
            </div>
          </div>
        )}

       
        {films.length > 0 && (
          <div style={{
            maxWidth: '72rem',
            margin: '0 auto'
          }}>
            <h2 style={{
              fontSize: '1.5rem',
              fontWeight: '600',
              color: '#1f2937',
              marginBottom: '1.5rem',
              textAlign: 'center'
            }}>
              Найдено фильмов: {films.length}
            </h2>
            
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '1.5rem'
            }}>
              {films.map((film) => (
                <div 
                  key={film.imdbID}
                  style={{
                    background: 'white',
                    borderRadius: '0.75rem',
                    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
                    overflow: 'hidden',
                    transition: 'all 0.3s ease',
                    cursor: 'pointer'
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.boxShadow = '0 20px 25px rgba(0, 0, 0, 0.15)';
                    e.currentTarget.style.transform = 'translateY(-4px)';
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
                    e.currentTarget.style.transform = 'translateY(0)';
                  }}
                >
               
                  <div style={{
                    position: 'relative',
                    overflow: 'hidden',
                    background: '#e5e7eb'
                  }}>
                    <img 
                      src={film.Poster !== 'N/A' ? film.Poster : 'https://via.placeholder.com/300x450/374151/FFFFFF?text=No+Poster'}
                      alt={film.Title}
                      style={{
                        width: '100%',
                        height: '320px',
                        objectFit: 'cover',
                        transition: 'transform 0.3s ease'
                      }}
                      onMouseOver={(e) => {
                        e.currentTarget.style.transform = 'scale(1.05)';
                      }}
                      onMouseOut={(e) => {
                        e.currentTarget.style.transform = 'scale(1)';
                      }}
                    />
                    <div style={{
                      position: 'absolute',
                      top: '0.75rem',
                      right: '0.75rem',
                      background: 'rgba(0, 0, 0, 0.7)',
                      color: 'white',
                      padding: '0.25rem 0.5rem',
                      borderRadius: '0.5rem',
                      fontSize: '0.875rem'
                    }}>
                      {film.Type === 'movie' ? '🎬 Фильм' : 
                       film.Type === 'series' ? '📺 Сериал' : '🎮 Игра'}
                    </div>
                  </div>
                  
                
                  <div style={{ padding: '1rem' }}>
                    <h3 style={{
                      fontWeight: 'bold',
                      fontSize: '1.125rem',
                      color: '#1f2937',
                      marginBottom: '0.5rem',
                      display: '-webkit-box',
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: 'vertical',
                      overflow: 'hidden',
                      minHeight: '3rem'
                    }}>
                      {film.Title}
                    </h3>
                    
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      fontSize: '0.875rem',
                      color: '#4b5563',
                      marginBottom: '0.75rem'
                    }}>
                      <span style={{ display: 'flex', alignItems: 'center' }}>
                        📅 {film.Year}
                      </span>
                      <span style={{
                        background: '#dbeafe',
                        color: '#1e40af',
                        padding: '0.25rem 0.5rem',
                        borderRadius: '9999px',
                        fontSize: '0.75rem',
                        fontWeight: '500'
                      }}>
                        {film.Type}
                      </span>
                    </div>
                    
                    <div style={{
                      fontSize: '0.75rem',
                      color: '#6b7280',
                      background: '#f9fafb',
                      padding: '0.5rem',
                      borderRadius: '0.5rem',
                      fontFamily: 'monospace'
                    }}>
                      ID: {film.imdbID}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

  
        {!loading && films.length === 0 && searchTerm.trim() && !error && (
          <div style={{
            maxWidth: '42rem',
            margin: '0 auto',
            textAlign: 'center'
          }}>
            <div style={{
              background: '#fffbeb',
              border: '1px solid #fcd34d',
              borderRadius: '0.75rem',
              padding: '2rem'
            }}>
              <div style={{ fontSize: '2.25rem', marginBottom: '1rem' }}>🔍</div>
              <h3 style={{
                fontSize: '1.25rem',
                fontWeight: '600',
                color: '#92400e',
                marginBottom: '0.5rem'
              }}>
                Ничего не найдено
              </h3>
              <p style={{ color: '#b45309' }}>
                Попробуйте изменить запрос или проверить написание
              </p>
            </div>
          </div>
        )}

    
        <div style={{
          maxWidth: '56rem',
          margin: '4rem auto 0 auto',
          textAlign: 'center'
        }}>
          <p style={{
            color: '#6b7280',
            fontSize: '0.875rem'
          }}>
            Данные предоставлены {' '}
            <a 
              href="https://www.omdbapi.com/" 
              style={{
                color: '#2563eb',
                textDecoration: 'none'
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.textDecoration = 'underline';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.textDecoration = 'none';
              }}
            >
              OMDB API
            </a>
          </p>
        </div>

       
      </div>
    </>
  );
}