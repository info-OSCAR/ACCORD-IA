import React, { useState } from 'react';
import { useUser } from '../contexts/UserContext';
import { 
  BookOpen, 
  Play, 
  CheckCircle, 
  Lock, 
  Clock,
  Target,
  Users,
  Brain,
  MessageSquare,
  FileText,
  TrendingUp,
  Award
} from 'lucide-react';

interface TrainingModule {
  id: string;
  title: string;
  description: string;
  icon: React.ComponentType<any>;
  level: 'beginner' | 'intermediate' | 'advanced' | 'expert';
  estimatedTime: string;
  topics: string[];
  prerequisites?: string[];
}

const trainingModules: TrainingModule[] = [
  {
    id: 'foundations',
    title: 'Fundamentos de Negociación',
    description: 'Conceptos básicos, tipos de negociación y principios fundamentales',
    icon: BookOpen,
    level: 'beginner',
    estimatedTime: '45 min',
    topics: [
      'Qué es la negociación y por qué importa',
      'Negociación distributiva vs. integrativa',
      'El concepto de BATNA (Best Alternative)',
      'Preparación básica pre-negociación'
    ]
  },
  {
    id: 'communication',
    title: 'Comunicación Efectiva',
    description: 'Técnicas de comunicación, escucha activa y lenguaje corporal',
    icon: MessageSquare,
    level: 'beginner',
    estimatedTime: '40 min',
    topics: [
      'Escucha activa y técnicas de parafraseo',
      'Preguntas abiertas vs. cerradas',
      'Lenguaje corporal y comunicación no verbal',
      'Manejo de silencios estratégicos'
    ]
  },
  {
    id: 'preparation',
    title: 'Preparación Estratégica',
    description: 'Cómo prepararse meticulosamente para cualquier negociación',
    icon: Target,
    level: 'intermediate',
    estimatedTime: '50 min',
    topics: [
      'Investigación de la contraparte',
      'Definición de objetivos y límites',
      'Desarrollo de alternativas (BATNA)',
      'Análisis de poder y leverage'
    ],
    prerequisites: ['foundations']
  },
  {
    id: 'psychology',
    title: 'Psicología de la Negociación',
    description: 'Entender motivaciones, emociones y sesgos cognitivos',
    icon: Brain,
    level: 'intermediate',
    estimatedTime: '55 min',
    topics: [
      'Sesgos cognitivos comunes',
      'Manejo de emociones propias y ajenas',
      'Técnicas de influencia y persuasión',
      'Construcción de rapport y confianza'
    ],
    prerequisites: ['foundations', 'communication']
  },
  {
    id: 'tactics',
    title: 'Tácticas y Estrategias',
    description: 'Técnicas avanzadas para diferentes tipos de negociación',
    icon: Users,
    level: 'advanced',
    estimatedTime: '60 min',
    topics: [
      'Tácticas competitivas y cuándo usarlas',
      'Estrategias colaborativas win-win',
      'Manejo de tácticas agresivas',
      'Técnicas de anclaje y concesiones'
    ],
    prerequisites: ['preparation', 'psychology']
  },
  {
    id: 'difficult-conversations',
    title: 'Conversaciones Difíciles',
    description: 'Manejo de conflictos, objeciones y situaciones tensas',
    icon: FileText,
    level: 'advanced',
    estimatedTime: '50 min',
    topics: [
      'Identificación y manejo de conflictos',
      'Técnicas de desescalada',
      'Manejo de objeciones y rechazos',
      'Conversaciones de feedback difícil'
    ],
    prerequisites: ['psychology', 'tactics']
  },
  {
    id: 'closing',
    title: 'Técnicas de Cierre',
    description: 'Cómo cerrar acuerdos efectivamente y asegurar compromisos',
    icon: TrendingUp,
    level: 'advanced',
    estimatedTime: '45 min',
    topics: [
      'Identificación de señales de cierre',
      'Técnicas de cierre probadas',
      'Manejo de últimas objeciones',
      'Documentación y seguimiento'
    ],
    prerequisites: ['tactics']
  },
  {
    id: 'mastery',
    title: 'Maestría en Negociación',
    description: 'Integración de todas las habilidades y casos complejos',
    icon: Award,
    level: 'expert',
    estimatedTime: '70 min',
    topics: [
      'Negociaciones multi-parte',
      'Adaptación cultural',
      'Ética y profesionalismo',
      'Desarrollo continuo'
    ],
    prerequisites: ['difficult-conversations', 'closing']
  }
];

export const TrainingModules: React.FC = () => {
  const { profile, saveProgress } = useUser();
  const [selectedModule, setSelectedModule] = useState<TrainingModule | null>(null);
  const [isStudying, setIsStudying] = useState(false);

  if (!profile) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <p className="text-gray-600">Completa tu perfil primero para acceder al entrenamiento.</p>
        </div>
      </div>
    );
  }

  const isModuleUnlocked = (module: TrainingModule): boolean => {
    if (!module.prerequisites) return true;
    
    return module.prerequisites.every(prereq => 
      profile.trainingProgress[prereq]?.completed
    );
  };

  const getModuleStatus = (moduleId: string) => {
    const progress = profile.trainingProgress[moduleId];
    if (!progress) return 'not-started';
    if (progress.completed) return 'completed';
    return 'in-progress';
  };

  const handleStartModule = (module: TrainingModule) => {
    setSelectedModule(module);
    setIsStudying(true);
    
    // Simular progreso del módulo
    setTimeout(() => {
      const score = Math.floor(Math.random() * 30) + 70; // Score entre 70-100
      saveProgress(module.id, score);
      setIsStudying(false);
      setSelectedModule(null);
    }, 3000);
  };

  const filteredModules = trainingModules.filter(module => {
    const userLevels = ['beginner', 'intermediate', 'advanced', 'expert'];
    const userLevelIndex = userLevels.indexOf(profile.level);
    const moduleLevelIndex = userLevels.indexOf(module.level);
    
    // Mostrar módulos del nivel del usuario y anteriores
    return moduleLevelIndex <= userLevelIndex + 1;
  });

  if (isStudying && selectedModule) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto text-center">
          <div className="bg-white rounded-xl shadow-lg p-8">
            <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto mb-6"></div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Estudiando: {selectedModule.title}
            </h2>
            <p className="text-gray-600 mb-6">
              Procesando contenido y evaluando tu progreso...
            </p>
            <div className="bg-gray-100 rounded-lg p-4">
              <p className="text-sm text-gray-600">
                Esto es una simulación. En la versión completa, aquí estaría el contenido interactivo del módulo.
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Programa de Entrenamiento
        </h1>
        <p className="text-gray-600">
          Desarrolla tus habilidades paso a paso con nuestro programa personalizado
        </p>
      </div>

      {/* Progreso general */}
      <div className="bg-white rounded-xl shadow-sm p-6 mb-8 border border-gray-100">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900">Tu Progreso</h2>
          <span className="text-sm text-gray-600">
            Nivel: <span className="font-semibold capitalize text-blue-600">{profile.level}</span>
          </span>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600">
              {Object.values(profile.trainingProgress).filter(p => p.completed).length}
            </div>
            <div className="text-sm text-gray-600">Completados</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600">
              {Object.values(profile.trainingProgress).filter(p => !p.completed && p.score > 0).length}
            </div>
            <div className="text-sm text-gray-600">En Progreso</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-gray-600">
              {filteredModules.length - Object.keys(profile.trainingProgress).length}
            </div>
            <div className="text-sm text-gray-600">Pendientes</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-purple-600">
              {Math.round(
                Object.values(profile.trainingProgress)
                  .filter(p => p.completed)
                  .reduce((acc, p) => acc + p.score, 0) / 
                Math.max(Object.values(profile.trainingProgress).filter(p => p.completed).length, 1)
              )}%
            </div>
            <div className="text-sm text-gray-600">Promedio</div>
          </div>
        </div>
      </div>

      {/* Módulos de entrenamiento */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredModules.map((module) => {
          const Icon = module.icon;
          const status = getModuleStatus(module.id);
          const isUnlocked = isModuleUnlocked(module);
          const progress = profile.trainingProgress[module.id];

          return (
            <div
              key={module.id}
              className={`bg-white rounded-xl shadow-sm border transition-all duration-300 ${
                isUnlocked 
                  ? 'border-gray-100 hover:shadow-md hover:border-gray-200' 
                  : 'border-gray-100 opacity-60'
              }`}
            >
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className={`p-3 rounded-lg ${
                    status === 'completed' ? 'bg-green-100' :
                    status === 'in-progress' ? 'bg-blue-100' :
                    isUnlocked ? 'bg-gray-100' : 'bg-gray-50'
                  }`}>
                    {status === 'completed' ? (
                      <CheckCircle className="w-6 h-6 text-green-600" />
                    ) : !isUnlocked ? (
                      <Lock className="w-6 h-6 text-gray-400" />
                    ) : (
                      <Icon className={`w-6 h-6 ${
                        status === 'in-progress' ? 'text-blue-600' : 'text-gray-600'
                      }`} />
                    )}
                  </div>
                  
                  <div className="flex items-center space-x-2 text-sm text-gray-500">
                    <Clock className="w-4 h-4" />
                    <span>{module.estimatedTime}</span>
                  </div>
                </div>

                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {module.title}
                </h3>
                
                <p className="text-gray-600 text-sm mb-4">
                  {module.description}
                </p>

                <div className="mb-4">
                  <h4 className="text-sm font-medium text-gray-900 mb-2">Temas:</h4>
                  <ul className="text-xs text-gray-600 space-y-1">
                    {module.topics.slice(0, 3).map((topic, index) => (
                      <li key={index}>• {topic}</li>
                    ))}
                    {module.topics.length > 3 && (
                      <li className="text-gray-400">+ {module.topics.length - 3} más...</li>
                    )}
                  </ul>
                </div>

                {progress && (
                  <div className="mb-4 p-3 bg-gray-50 rounded-lg">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Puntuación:</span>
                      <span className="font-semibold text-gray-900">{progress.score}%</span>
                    </div>
                  </div>
                )}

                <button
                  onClick={() => handleStartModule(module)}
                  disabled={!isUnlocked}
                  className={`w-full py-2 px-4 rounded-lg text-sm font-medium transition-colors ${
                    !isUnlocked
                      ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                      : status === 'completed'
                      ? 'bg-green-100 text-green-700 hover:bg-green-200'
                      : 'bg-blue-600 text-white hover:bg-blue-700'
                  }`}
                >
                  {!isUnlocked ? 'Bloqueado' :
                   status === 'completed' ? 'Repasar' :
                   status === 'in-progress' ? 'Continuar' : 'Comenzar'}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};