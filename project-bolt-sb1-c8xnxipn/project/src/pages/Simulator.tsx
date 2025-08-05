import React, { useState } from 'react';
import { useUser } from '../contexts/UserContext';
import { Play, Users, Building, DollarSign, Clock, Star, ArrowRight } from 'lucide-react';

interface SimulationScenario {
  id: string;
  title: string;
  description: string;
  difficulty: 'easy' | 'medium' | 'hard';
  category: 'sales' | 'contract' | 'salary' | 'partnership' | 'conflict';
  estimatedTime: string;
  context: string;
  objectives: string[];
  challenges: string[];
}

const simulationScenarios: SimulationScenario[] = [
  {
    id: 'software-contract',
    title: 'Negociación de Contrato de Software',
    description: 'Negocia los términos de un contrato de software empresarial con un cliente importante',
    difficulty: 'medium',
    category: 'contract',
    estimatedTime: '15-20 min',
    context: 'Eres el director comercial de una empresa de software. Un cliente potencial quiere implementar tu solución pero tiene objeciones sobre el precio y los términos de soporte.',
    objectives: [
      'Cerrar el contrato por al menos $150,000',
      'Mantener margen de ganancia del 40%',
      'Establecer términos de soporte favorables'
    ],
    challenges: [
      'Cliente tiene presupuesto limitado',
      'Competencia ofrece precio más bajo',
      'Necesitan implementación urgente'
    ]
  },
  {
    id: 'salary-negotiation',
    title: 'Negociación Salarial',
    description: 'Negocia un aumento de salario con tu supervisor directo',
    difficulty: 'easy',
    category: 'salary',
    estimatedTime: '10-15 min',
    context: 'Has estado en la empresa por 2 años, has superado tus objetivos y el mercado muestra que estás por debajo del promedio salarial.',
    objectives: [
      'Obtener aumento del 15-20%',
      'Negociar beneficios adicionales',
      'Establecer plan de crecimiento'
    ],
    challenges: [
      'Presupuesto departamental limitado',
      'Proceso de evaluación anual pendiente',
      'Otros empleados también buscan aumentos'
    ]
  },
  {
    id: 'supplier-dispute',
    title: 'Resolución de Conflicto con Proveedor',
    description: 'Resuelve una disputa sobre calidad y entregas con un proveedor clave',
    difficulty: 'hard',
    category: 'conflict',
    estimatedTime: '20-25 min',
    context: 'Tu proveedor principal ha tenido problemas de calidad y retrasos que afectan tu producción. Necesitas resolver esto sin perder la relación comercial.',
    objectives: [
      'Obtener compensación por pérdidas',
      'Establecer nuevos estándares de calidad',
      'Mantener la relación comercial'
    ],
    challenges: [
      'Proveedor niega responsabilidad total',
      'Cambiar de proveedor sería costoso',
      'Presión de tiempo para resolver'
    ]
  },
  {
    id: 'partnership-deal',
    title: 'Acuerdo de Sociedad Estratégica',
    description: 'Negocia los términos de una alianza estratégica con otra empresa',
    difficulty: 'hard',
    category: 'partnership',
    estimatedTime: '25-30 min',
    context: 'Tu empresa quiere formar una alianza con un competidor para expandirse a nuevos mercados. Ambas partes tienen mucho que ganar pero también riesgos significativos.',
    objectives: [
      'Definir términos de colaboración',
      'Proteger propiedad intelectual',
      'Establecer métricas de éxito'
    ],
    challenges: [
      'Desconfianza mutua inicial',
      'Diferentes culturas corporativas',
      'Complejidad legal y regulatoria'
    ]
  }
];

export const Simulator: React.FC = () => {
  const { profile, addSimulationResult } = useUser();
  const [selectedScenario, setSelectedScenario] = useState<SimulationScenario | null>(null);
  const [isSimulating, setIsSimulating] = useState(false);
  const [simulationStep, setSimulationStep] = useState(0);
  const [userChoices, setUserChoices] = useState<string[]>([]);

  if (!profile) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <p className="text-gray-600">Completa tu perfil primero para acceder al simulador.</p>
        </div>
      </div>
    );
  }

  const handleStartSimulation = (scenario: SimulationScenario) => {
    setSelectedScenario(scenario);
    setIsSimulating(true);
    setSimulationStep(0);
    setUserChoices([]);
  };

  const handleChoice = (choice: string) => {
    const newChoices = [...userChoices, choice];
    setUserChoices(newChoices);
    
    if (simulationStep < 2) {
      setSimulationStep(prev => prev + 1);
    } else {
      completeSimulation(newChoices);
    }
  };

  const completeSimulation = (choices: string[]) => {
    // Simular evaluación de las decisiones
    const score = Math.floor(Math.random() * 30) + 70; // Score entre 70-100
    const feedback = generateFeedback(choices, score);
    
    const result = {
      id: Date.now().toString(),
      scenario: selectedScenario!.title,
      score,
      feedback,
      date: new Date().toISOString()
    };
    
    addSimulationResult(result);
    
    // Reset simulation
    setTimeout(() => {
      setIsSimulating(false);
      setSelectedScenario(null);
      setSimulationStep(0);
      setUserChoices([]);
    }, 5000);
  };

  const generateFeedback = (choices: string[], score: number): string => {
    if (score >= 90) {
      return "¡Excelente negociación! Demostraste habilidades avanzadas en comunicación y estrategia. Tus decisiones fueron bien balanceadas entre firmeza y colaboración.";
    } else if (score >= 80) {
      return "Muy buena negociación. Mostraste buenas habilidades, aunque hay algunas áreas donde podrías ser más estratégico en tus concesiones.";
    } else if (score >= 70) {
      return "Negociación satisfactoria. Lograste los objetivos básicos, pero considera ser más preparado en tu investigación previa y manejo de objeciones.";
    } else {
      return "La negociación necesita mejoras. Considera revisar los módulos de preparación y técnicas de comunicación antes de intentar escenarios similares.";
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'text-green-600 bg-green-100';
      case 'medium': return 'text-yellow-600 bg-yellow-100';
      case 'hard': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'sales': return DollarSign;
      case 'contract': return Building;
      case 'salary': return Users;
      case 'partnership': return Users;
      case 'conflict': return Users;
      default: return Play;
    }
  };

  if (isSimulating && selectedScenario) {
    const simulationSteps = [
      {
        situation: "El cliente/contraparte presenta su posición inicial y expresa sus principales preocupaciones.",
        choices: [
          "Escuchar atentamente y hacer preguntas para entender mejor sus necesidades",
          "Presentar inmediatamente mi propuesta y beneficios",
          "Expresar empatía y buscar puntos en común antes de proceder"
        ]
      },
      {
        situation: "Surge una objeción importante sobre precio/términos que podría bloquear el acuerdo.",
        choices: [
          "Ofrecer una concesión inmediata para mantener la negociación",
          "Explorar las razones detrás de la objeción y buscar alternativas creativas",
          "Mantener mi posición firmemente y explicar el valor"
        ]
      },
      {
        situation: "Es momento de cerrar el acuerdo. La contraparte parece indecisa.",
        choices: [
          "Crear urgencia mencionando limitaciones de tiempo u oferta",
          "Resumir los beneficios mutuos y proponer próximos pasos concretos",
          "Ofrecer una concesión final para asegurar el cierre"
        ]
      }
    ];

    if (simulationStep < simulationSteps.length) {
      const currentStep = simulationSteps[simulationStep];
      
      return (
        <div className="container mx-auto px-4 py-8">
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-xl shadow-lg p-8">
              <div className="mb-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-2xl font-bold text-gray-900">
                    {selectedScenario.title}
                  </h2>
                  <div className="text-sm text-gray-600">
                    Paso {simulationStep + 1} de {simulationSteps.length}
                  </div>
                </div>
                
                <div className="w-full bg-gray-200 rounded-full h-2 mb-4">
                  <div 
                    className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${((simulationStep + 1) / simulationSteps.length) * 100}%` }}
                  ></div>
                </div>
              </div>

              <div className="bg-blue-50 rounded-lg p-6 mb-6">
                <h3 className="font-semibold text-gray-900 mb-2">Situación:</h3>
                <p className="text-gray-700">{currentStep.situation}</p>
              </div>

              <div className="space-y-4">
                <h3 className="font-semibold text-gray-900">¿Cómo respondes?</h3>
                {currentStep.choices.map((choice, index) => (
                  <button
                    key={index}
                    onClick={() => handleChoice(choice)}
                    className="w-full p-4 text-left rounded-lg border-2 border-gray-200 hover:border-blue-300 hover:bg-blue-50 transition-all"
                  >
                    <span className="font-medium text-blue-600 mr-2">
                      {String.fromCharCode(65 + index)}.
                    </span>
                    {choice}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      );
    } else {
      // Mostrar resultados
      const score = Math.floor(Math.random() * 30) + 70;
      const feedback = generateFeedback(userChoices, score);
      
      return (
        <div className="container mx-auto px-4 py-8">
          <div className="max-w-2xl mx-auto text-center">
            <div className="bg-white rounded-xl shadow-lg p-8">
              <div className="mb-6">
                <Star className="w-16 h-16 text-yellow-500 mx-auto mb-4" />
                <h2 className="text-2xl font-bold text-gray-900 mb-2">
                  ¡Simulación Completada!
                </h2>
                <div className="text-4xl font-bold text-blue-600 mb-2">
                  {score}%
                </div>
                <p className="text-gray-600">Puntuación obtenida</p>
              </div>

              <div className="bg-gray-50 rounded-lg p-6 mb-6 text-left">
                <h3 className="font-semibold text-gray-900 mb-2">Retroalimentación:</h3>
                <p className="text-gray-700">{feedback}</p>
              </div>

              <p className="text-sm text-gray-500">
                Regresando al simulador en unos segundos...
              </p>
            </div>
          </div>
        </div>
      );
    }
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Simulador de Negociación
        </h1>
        <p className="text-gray-600">
          Practica tus habilidades en escenarios empresariales realistas
        </p>
      </div>

      {/* Historial de simulaciones */}
      {profile.simulationHistory.length > 0 && (
        <div className="bg-white rounded-xl shadow-sm p-6 mb-8 border border-gray-100">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Tu Historial</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">
                {profile.simulationHistory.length}
              </div>
              <div className="text-sm text-gray-600">Simulaciones</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">
                {Math.round(
                  profile.simulationHistory.reduce((acc, sim) => acc + sim.score, 0) / 
                  profile.simulationHistory.length
                )}%
              </div>
              <div className="text-sm text-gray-600">Promedio</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600">
                {Math.max(...profile.simulationHistory.map(sim => sim.score))}%
              </div>
              <div className="text-sm text-gray-600">Mejor Score</div>
            </div>
          </div>
        </div>
      )}

      {/* Escenarios disponibles */}
      <div className="grid md:grid-cols-2 gap-6">
        {simulationScenarios.map((scenario) => {
          const CategoryIcon = getCategoryIcon(scenario.category);
          
          return (
            <div
              key={scenario.id}
              className="bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300"
            >
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-blue-100 rounded-lg">
                      <CategoryIcon className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(scenario.difficulty)}`}>
                        {scenario.difficulty === 'easy' ? 'Fácil' : 
                         scenario.difficulty === 'medium' ? 'Medio' : 'Difícil'}
                      </span>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-1 text-sm text-gray-500">
                    <Clock className="w-4 h-4" />
                    <span>{scenario.estimatedTime}</span>
                  </div>
                </div>

                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {scenario.title}
                </h3>
                
                <p className="text-gray-600 text-sm mb-4">
                  {scenario.description}
                </p>

                <div className="mb-4">
                  <h4 className="text-sm font-medium text-gray-900 mb-2">Contexto:</h4>
                  <p className="text-xs text-gray-600 mb-3">{scenario.context}</p>
                  
                  <div className="grid md:grid-cols-2 gap-3">
                    <div>
                      <h5 className="text-xs font-medium text-green-700 mb-1">Objetivos:</h5>
                      <ul className="text-xs text-gray-600 space-y-1">
                        {scenario.objectives.slice(0, 2).map((obj, index) => (
                          <li key={index}>• {obj}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h5 className="text-xs font-medium text-red-700 mb-1">Desafíos:</h5>
                      <ul className="text-xs text-gray-600 space-y-1">
                        {scenario.challenges.slice(0, 2).map((challenge, index) => (
                          <li key={index}>• {challenge}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => handleStartSimulation(scenario)}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition-colors flex items-center justify-center space-x-2"
                >
                  <Play className="w-4 h-4" />
                  <span>Iniciar Simulación</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};