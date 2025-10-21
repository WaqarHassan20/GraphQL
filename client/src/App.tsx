import { useQuery } from '@apollo/client/react'
import reactLogo from './assets/react.svg'
import { gql } from '@apollo/client'
import viteLogo from './assets/vite.svg'

interface Todo {
  id: string;
  title: string;
  completed: boolean;
  user: {
    username: string;
    email: string;
    phone: string;
  };
}

interface GetTodosData {
  getTodos: Todo[];
}

const query = gql`
  query GetTodosWithUser {
    getTodos {
      id
      title
      completed
      user {
        username
        email
        phone
      }
    }
  }
`

function App() {
  const { loading, data } = useQuery<GetTodosData>(query)

  return (
    <div className="min-h-screen bg-black relative overflow-hidden">
      {/* Animated background gradients */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_50%,rgba(30,58,138,0.15)_0%,transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_80%,rgba(6,182,212,0.1)_0%,transparent_50%)]" />
      <div className="absolute top-[10%] left-[15%] w-[400px] h-[400px] bg-blue-500/[0.03] rounded-full blur-[80px] animate-pulse pointer-events-none" />
      <div className="absolute bottom-[10%] right-[15%] w-[350px] h-[350px] bg-sky-500/[0.03] rounded-full blur-[80px] animate-pulse pointer-events-none" 
           style={{ animationDelay: '2s' }} />

      <div className="relative z-10 px-4 py-8 max-w-[1400px] mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex justify-center gap-6 mb-6">
            <a 
              href="https://vite.dev" 
              target="_blank"
              className="transition-transform duration-300 hover:scale-110 hover:rotate-6"
            >
              <img 
                src={viteLogo} 
                alt="Vite logo" 
                className="h-16 drop-shadow-[0_0_20px_rgba(100,200,255,0.3)]" 
              />
            </a>
            <a 
              href="https://react.dev" 
              target="_blank"
              className="transition-transform duration-300 hover:scale-110 hover:-rotate-6"
            >
              <img 
                src={reactLogo} 
                alt="React logo" 
                className="h-16 animate-spin-slow drop-shadow-[0_0_20px_rgba(100,200,255,0.3)]" 
              />
            </a>
          </div>
          
          <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent mb-2 tracking-tight">
            GraphQL Todos
          </h1>
          <p className="text-white/50 text-lg font-light tracking-wider">
            Powered by Apollo Client & React ⚡
          </p>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="flex justify-center items-center min-h-[400px]">
            <div className="backdrop-blur-xl bg-white/[0.03] border border-white/10 rounded-3xl p-12 shadow-[0_8px_32px_rgba(0,0,0,0.5)] text-center">
              <div className="w-12 h-12 border-4 border-gray-600 border-t-cyan-400 rounded-full animate-spin mx-auto mb-6" />
              <h3 className="text-white/90 text-xl font-medium">
                Loading Todos...
              </h3>
            </div>
          </div>
        )}

        {/* Todos Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 px-2">
          {data?.getTodos.map((todo: Todo) => (
            <div
              key={todo.id}
              className="group backdrop-blur-xl bg-white/[0.03] border border-white/10 rounded-2xl p-7 shadow-[0_8px_32px_rgba(0,0,0,0.4)] hover:shadow-[0_16px_48px_rgba(0,0,0,0.6)] hover:-translate-y-2 hover:bg-white/[0.05] hover:border-white/20 transition-all duration-300 cursor-pointer relative overflow-hidden"
            >
              {/* Gradient overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

              {/* Content */}
              <div className="relative z-10">
                {/* Header with status */}
                <div className="flex justify-between items-start mb-5 gap-4">
                  <h3 className="text-white/95 text-xl font-semibold leading-tight flex-1 group-hover:text-white transition-colors">
                    {todo.title}
                  </h3>
                  
                  <span className={`
                    px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider whitespace-nowrap shrink-0
                    ${todo.completed 
                      ? 'bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 shadow-[0_0_20px_rgba(16,185,129,0.2)]' 
                      : 'bg-orange-500/15 border border-orange-400/30 text-orange-300 shadow-[0_0_20px_rgba(251,146,60,0.2)]'
                    }
                  `}>
                    {todo.completed ? '✓ Done' : '⏳ Incomplete'}
                  </span>
                </div>

                {/* Divider */}
                <div className="h-px bg-gradient-to-r from-transparent via-white/15 to-transparent my-5" />

                {/* User Details */}
                <div className="backdrop-blur-md bg-white/[0.02] border border-white/[0.08] rounded-xl p-5">
                  <h4 className="text-white/70 text-xs font-semibold uppercase tracking-widest mb-4 flex items-center gap-2">
                    <span className="text-lg">👤</span>
                    {' '}User Details
                  </h4>
                  
                  <div className="space-y-3">
                    <div className="flex gap-3">
                      <span className="text-white/40 text-sm min-w-[75px] font-medium">
                        Username:
                      </span>
                      <span className="text-white/90 text-sm font-semibold">
                        {todo.user.username}
                      </span>
                    </div>

                    <div className="flex gap-3">
                      <span className="text-white/40 text-sm min-w-[75px] font-medium">
                        Email:
                      </span>
                      <span className="text-white/90 text-sm font-semibold break-all">
                        {todo.user.email}
                      </span>
                    </div>

                    <div className="flex gap-3">
                      <span className="text-white/40 text-sm min-w-[75px] font-medium">
                        Phone:
                      </span>
                      <span className="text-white/90 text-sm font-semibold">
                        {todo.user.phone}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        {!loading && data?.getTodos && (
          <div className="text-center mt-12">
            <div className="inline-block backdrop-blur-xl bg-white/[0.03] border border-white/10 rounded-full px-8 py-3 shadow-[0_4px_16px_rgba(0,0,0,0.3)]">
              <p className="text-white/50 text-sm font-medium">
                Showing <span className="text-cyan-400 font-bold">{data.getTodos.length}</span> todo{data.getTodos.length === 1 ? '' : 's'}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default App
