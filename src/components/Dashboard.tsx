import { courses } from '../data/courses';
import { Moon, Sun, LogOut, Lock, TrendingUp, Users } from 'lucide-react';

interface DashboardProps {
  onSelectCourse: (url: string) => void;
  onLogout: () => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

export default function Dashboard({ onSelectCourse, onLogout, theme, onToggleTheme }: DashboardProps) {
  
  const handleCourseClick = (course: typeof courses[0]) => {
    if (course.isLocked && course.checkoutUrl) {
      // 🔒 Curso bloqueado: abre checkout do Hotmart
      window.open(course.checkoutUrl, '_blank');
    } else {
      // ✅ Curso desbloqueado: navega normalmente
      onSelectCourse(course.link);
    }
  };

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-gradient-to-br from-slate-50 to-slate-100 dark:from-gray-900 dark:to-gray-800 transition-all duration-300">
      
      {/* Header Mobile Otimizado */}
      <header className="w-full bg-white/90 dark:bg-gray-800/90 backdrop-blur-lg border-b border-gray-200/50 dark:border-gray-700/50 sticky top-0 z-10 safe-area-top">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 py-3 sm:py-4 flex justify-between items-center">
          
          {/* Logo + Título */}
          <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1">
            <img 
              src="https://static-media.hotmart.com/6Ngc0yomZfUJ3wh0EOmXE6lBbaM=/300x300/filters:quality(100)/hotmart/product_pictures/b410e65a-a807-461f-be12-d4efe5156abd/Editedimage_1767154026941.png" 
              alt="Logo" 
              className="w-6 h-6 sm:w-8 sm:h-8 rounded-md sm:rounded-lg flex-shrink-0 object-cover"
            />
            <h1 className="text-lg sm:text-2xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 dark:from-white dark:to-gray-300 bg-clip-text text-transparent truncate">
              Sistema
            </h1>
          </div>
          
          {/* Controles */}
          <div className="flex items-center gap-2 sm:gap-4 flex-shrink-0">
            
            {/* Toggle Tema */}
            <button
              onClick={onToggleTheme}
              className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition-all duration-200 transform active:scale-95 touch-manipulation"
            >
              {theme === 'light' ? (
                <Moon size={18} className="text-gray-700 dark:text-gray-300" />
              ) : (
                <Sun size={18} className="text-gray-700 dark:text-gray-300" />
              )}
            </button>
            
            {/* Botão Logout */}
            <button
              onClick={onLogout}
              className="flex items-center gap-1 sm:gap-2 px-2 sm:px-4 py-2 text-xs sm:text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors duration-200 touch-manipulation"
            >
              <LogOut size={14} className="sm:hidden" />
              <LogOut size={16} className="hidden sm:block" />
              <span className="hidden sm:inline">Salir</span>
            </button>
          </div>
        </div>
      </header>

      {/* Grid de Cursos Mobile First */}
      <main className="w-full max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-12">
        <div className="responsive-grid">
          {courses.map((course) => (
            <div
              key={course.id}
              onClick={() => handleCourseClick(course)}
              className="mobile-card group cursor-pointer w-full max-w-full"
            >
              
              {/* Card Responsivo */}
              <div className={`
                w-full rounded-xl sm:rounded-2xl shadow-lg overflow-hidden border transition-all duration-300
                ${course.isLocked 
                  ? 'bg-gradient-to-br from-orange-50 to-red-50 dark:from-orange-950/20 dark:to-red-950/20 border-orange-200 dark:border-orange-800 hover:shadow-2xl hover:border-orange-300 dark:hover:border-orange-700' 
                  : 'bg-white dark:bg-gray-800 border-gray-200/50 dark:border-gray-700/50 hover:shadow-xl dark:shadow-gray-900/20'
                }
              `}>
                
                {/* Badge de Urgência (apenas para bloqueados) */}
                {course.urgencyBadge && (
                  <div className="relative">
                    <div className="absolute -top-0 left-0 right-0 z-10 flex justify-center">
                      <div className="bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 text-white px-3 sm:px-4 py-1 rounded-b-lg shadow-lg text-xs sm:text-sm font-bold animate-pulse">
                        {course.urgencyBadge}
                      </div>
                    </div>
                  </div>
                )}

                {/* Imagem Responsiva */}
                <div className="relative overflow-hidden mt-0">
                  <img
                    src={course.thumbnail}
                    alt={course.title}
                    className={`
                      w-full h-40 sm:h-48 md:h-56 object-cover transition-transform duration-500
                      ${course.isLocked ? 'opacity-90 group-hover:opacity-100' : 'group-hover:scale-105'}
                    `}
                    loading="lazy"
                  />
                  
                  {/* Overlay com ícone de cadeado (apenas para bloqueados) */}
                  {course.isLocked ? (
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent flex items-center justify-center">
                      <div className="bg-orange-500/90 backdrop-blur-sm p-3 sm:p-4 rounded-full">
                        <Lock className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
                      </div>
                    </div>
                  ) : (
                    <>
                      {/* Overlay normal para cursos desbloqueados */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                      
                      {/* Botão de Acesso Responsivo */}
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
                        <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm px-4 sm:px-6 py-2 sm:py-3 rounded-full shadow-lg border border-white/20 mx-4">
                          <span className="text-gray-900 dark:text-white font-semibold text-xs sm:text-sm">
                            Acceder al Curso
                          </span>
                        </div>
                      </div>
                    </>
                  )}
                </div>

                {/* Conteúdo Responsivo */}
                <div className="p-4 sm:p-6">
                  <h2 className={`
                    text-base sm:text-xl font-bold mb-3 leading-tight transition-colors duration-200 line-clamp-2
                    ${course.isLocked 
                      ? 'text-orange-900 dark:text-orange-100 group-hover:text-orange-600 dark:group-hover:text-orange-300' 
                      : 'text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400'
                    }
                  `}>
                    {course.title}
                  </h2>

                  {/* Descrição Persuasiva (apenas para bloqueados) */}
                  {course.description && (
                    <p className="text-xs sm:text-sm text-gray-700 dark:text-gray-300 mb-4 leading-relaxed italic">
                      {course.description}
                    </p>
                  )}

                  {/* Social Proof Box (apenas para bloqueados) */}
                  {course.socialProof && (
                    <div className="bg-green-100 dark:bg-green-900/30 border border-green-300 dark:border-green-700 rounded-lg p-3 mb-4">
                      <div className="flex items-center gap-3">
                        <div className="flex-shrink-0">
                          <TrendingUp className="w-5 h-5 sm:w-6 sm:h-6 text-green-600 dark:text-green-400" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-baseline gap-2">
                            <span className="text-2xl sm:text-3xl font-bold text-green-700 dark:text-green-400">
                              {course.socialProof.percentage}%
                            </span>
                            <Users className="w-4 h-4 text-green-600 dark:text-green-400" />
                          </div>
                          <p className="text-xs text-gray-700 dark:text-gray-300 leading-tight mt-1">
                            {course.socialProof.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Preço + Botão (para bloqueados) OU Badge de Status (para desbloqueados) */}
                  {course.isLocked ? (
                    <div className="space-y-3">
                      {/* Preço */}
                      {course.price && (
                        <div className="text-center py-2">
                          <p className="text-3xl sm:text-4xl font-bold text-orange-600 dark:text-orange-400">
                            {course.price}
                          </p>
                          <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                            Acceso de por vida
                          </p>
                        </div>
                      )}

                      {/* Botão de Desbloqueio */}
                      <button 
                        className="w-full bg-gradient-to-r from-orange-500 via-red-500 to-red-600 text-white font-bold py-3 sm:py-4 rounded-xl hover:from-orange-600 hover:via-red-600 hover:to-red-700 transform hover:scale-105 active:scale-95 transition-all duration-200 shadow-lg hover:shadow-xl text-sm sm:text-base"
                      >
                        🔓 Desbloquear Ahora
                      </button>

                      {/* Contador de Compras (simulado) */}
                      <p className="text-center text-xs text-gray-600 dark:text-gray-400 flex items-center justify-center gap-1">
                        <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                        23 personas están viendo esto
                      </p>
                    </div>
                  ) : (
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center px-2 sm:px-3 py-1 rounded-full text-xs font-medium bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-400 border border-green-200 dark:border-green-800">
                        Disponível
                      </span>
                      
                      <div className="w-6 h-6 sm:w-8 sm:h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center transform group-hover:rotate-12 transition-transform duration-300 flex-shrink-0">
                        <svg className="w-3 h-3 sm:w-4 sm:h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                        </svg>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}