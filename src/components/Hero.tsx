'use client';

import { useEffect, useState } from 'react';

interface GitHubUser {
  login: string;
  name: string | null;
  bio: string | null;
  public_repos: number;
  followers: number;
  following: number;
  avatar_url: string;
  html_url: string;
}

interface Props {
  username: string;
}

export default function Hero({ username }: Props) {
  const [user, setUser] = useState<GitHubUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`https://api.github.com/users/${username}`)
      .then((res) => res.json())
      .then((data) => {
        // Validar que no sea un error de API
        if (data && !data.message) {
          setUser(data);
        }
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [username]);

  return (
    <section
      id="inicio"
      className="min-h-screen flex items-center justify-center relative overflow-hidden bg-slate-900 pt-16"
    >
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500/30 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-500/30 rounded-full blur-3xl animate-pulse-slow" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
        <div className="text-center">
          {loading ? (
            <div className="w-32 h-32 mx-auto rounded-full bg-slate-700 animate-pulse" />
          ) : user ? (
            <>
              <div className="relative inline-block">
                <img
                  src={user.avatar_url}
                  alt={user.name || user.login}
                  className="w-32 h-32 rounded-full mx-auto border-4 border-purple-500/50 shadow-2xl animate-float"
                />
                <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-4.442 0-.981.351-1.782.923-2.412-.924-.113-1.899-.466-1.899-2.225 0-.49.182-.945.472-1.282-1.435-.163-2.947-.718-2.947-3.154 0-.696.252-1.285.666-1.716-.693-.195-1.434-.35-1.434-2.423 0-.535.198-1.022.52-1.385C5.788 4.777 6.616 4.5 7.5 4.5c.882 0 1.709.277 2.548.577.84-.3 1.669-.577 2.552-.577.884 0 1.712.279 2.55.579.84-.3 1.67-.579 2.552-.579.884 0 1.713.279 2.552.579.838-.3 1.668-.579 2.55-.579.883 0 1.711.279 2.55.579.84-.3 1.67-.579 2.552-.579.884 0 1.713.279 2.552.579V12c0 6.627-5.373 12-12 12z"/>
                  </svg>
                </div>
              </div>

              <h1 className="mt-6 text-5xl md:text-7xl font-bold">
                <span className="gradient-text">{user.name || user.login}</span>
              </h1>

              {user.bio && (
                <p className="mt-4 text-xl text-gray-400 max-w-2xl mx-auto">
                  {user.bio}
                </p>
              )}

              <div className="mt-8 flex justify-center gap-4">
                <div className="text-center px-6 py-3 bg-white/5 rounded-xl backdrop-blur-sm border border-white/10">
                  <div className="text-2xl font-bold gradient-text">{user.public_repos}</div>
                  <div className="text-sm text-gray-400">Repositorios</div>
                </div>
                <div className="text-center px-6 py-3 bg-white/5 rounded-xl backdrop-blur-sm border border-white/10">
                  <div className="text-2xl font-bold gradient-text">{user.followers}</div>
                  <div className="text-sm text-gray-400">Seguidores</div>
                </div>
                <div className="text-center px-6 py-3 bg-white/5 rounded-xl backdrop-blur-sm border border-white/10">
                  <div className="text-2xl font-bold gradient-text">{user.following}</div>
                  <div className="text-sm text-gray-400">Siguiendo</div>
                </div>
              </div>

              <div className="mt-10">
                <a
                  href={user.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full font-semibold text-white hover:opacity-90 transition-opacity shadow-lg shadow-purple-500/25"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-4.442 0-.981.351-1.782.923-2.412-.924-.113-1.899-.466-1.899-2.225 0-.49.182-.945.472-1.282-1.435-.163-2.947-.718-2.947-3.154 0-.696.252-1.285.666-1.716-.693-.195-1.434-.35-1.434-2.423 0-.535.198-1.022.52-1.385C5.788 4.777 6.616 4.5 7.5 4.5c.882 0 1.709.277 2.548.577.84-.3 1.669-.577 2.552-.579.884 0 1.713.279 2.55.579.84-.3 1.67-.579 2.552-.579.884 0 1.713.279 2.552.579.838-.3 1.668-.579 2.55-.579.883 0 1.711.279 2.55.579.84-.3 1.67-.579 2.552-.579.884 0 1.713.279 2.552.579V12c0 6.627-5.373 12-12 12z"/>
                  </svg>
                  Ver perfil de GitHub
                </a>
              </div>
            </>
          ) : (
            <div className="text-gray-400">Error al cargar perfil</div>
          )}
        </div>
      </div>
    </section>
  );
}
