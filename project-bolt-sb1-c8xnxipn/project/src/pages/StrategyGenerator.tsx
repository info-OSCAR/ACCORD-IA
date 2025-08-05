import React, { useState } from 'react';
import { useUser } from '../contexts/UserContext';
import { Target, Users, DollarSign, Clock, Lightbulb, Download, ArrowRight } from 'lucide-react';

interface StrategyForm {
  negotiationType: string;
  context: string;
  objectives: string[];
  constraints: string[];
  timeline: string;
  stakeholders: string[];
  budget: string;
  riskTolerance: string;
}

interface GeneratedStrategy {
  overview: string;
  preparation: string[];
  tactics: string[];
  timeline: Array<{
    phase: string;
    duration: string;
    activities: string[];
  }>;
  riskMitigation: string[];
  successMetrics: string[];
}

export const StrategyGenerator: React.FC = () => {
  const { profile } = useUser();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<StrategyForm>({
    negotiationType: '',
    context: '',
    objectives: [],
    constraints: [],
    timeline: '',
    stakeholders: [],
    budget: '',
    riskTolerance: ''
  });
  const [generatedStrategy, setGeneratedStrategy] = useState<GeneratedStrategy | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const negotiationTypes = [
    'Contrato comercial',
    'Negociación salarial',
    'Acuerdo de sociedad',
    'Resolución de conflicto',
    'Compra/venta de empresa',
    'Acuerdo de licencia',
    'Negociación con proveedor',
    'Otro'
  ];

  const timelineOptions = [
    'Urgente (1-2 días)',
    'Corto plazo (1 semana)',
    'Medio plazo (1 mes)',
    'Largo plazo (3+ meses)'
  ];

  const riskToleranceOptions = [
    'Muy conservador',
    'Conservador',
    'Moderado',
    'Agresivo',
    'Muy agresivo'
  ];

  const handleInputChange = (field: keyof StrategyForm, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleArrayInput = (field: keyof StrategyForm, value: string) => {
    if (value.trim()) {
      const currentArray = formData[field] as string[];
      setFormData(prev => ({
        ...prev,
        [field]: [...currentArray, value.trim()]
      }));
    }
  };

  const removeArrayItem = (field: keyof StrategyForm, index: number) => {
    const currentArray = formData[field] as string[];
    setFormData(prev => ({
      ...prev,
      [field]: currentArray.filter((_, i) => i !== index)
    }));
  };

  const generateStrategy = () => {
    setIsGenerating(true);
    
    // Simular generación de estrategia
    setTimeout(() => {
      const mockStrategy: GeneratedStrategy = {
        overview: `Basado en tu perfil ${profile?.level} y el contexto proporcionado, esta estrategia se enfoca en maximizar el valor mientras mantienes una relación positiva. Tu estilo ${profile?.style} será clave para el éxito de esta negociación.`,
        preparation: [
          'Investigar a fondo el historial y motivaciones de la contraparte',
          'Definir claramente tu BATNA y puntos de ruptura',
          'Preparar múltiples opciones de valor para intercambiar',
          'Practicar respuestas a objeciones probables',
          'Establecer métricas de éxito claras y medibles'
        ],
        tactics: [
          'Comenzar con preguntas abiertas para entender sus verdaderos intereses',
          'Usar técnicas de anclaje basadas en investigación de mercado',
          'Aplicar el principio de reciprocidad con concesiones estratégicas',
          'Mantener flexibilidad en los medios pero firmeza en los objetivos',
          'Crear urgencia positiva enfocándose en oportunidades perdidas'
        ],
        timeline: [
          {
            phase: 'Preparación',
            duration: '2-3 días',
            activities: [
              'Investigación exhaustiva',
              'Definición de objetivos',
              'Preparación de materiales'
            ]
          },
          {
            phase: 'Apertura',
            duration: '1 día',
            activities: [
              'Establecimiento de rapport',
              'Exploración de intereses',
              'Presentación inicial'
            ]
          },
          {
            phase: 'Negociación',
            duration: '3-5 días',
            activities: [
              'Intercambio de propuestas',
              'Manejo de objeciones',
              'Búsqueda de soluciones creativas'
            ]
          },
          {
            phase: 'Cierre',
            duration: '1-2 días',
            activities: [
              'Finalización de términos',
              'Documentación del acuerdo',
              'Planificación de implementación'
            ]
          }
        ],
        riskMitigation: [
          'Mantener alternativas viables durante todo el proceso',
          'Documentar todos los acuerdos parciales por escrito',
          'Establecer puntos de revisión regulares',
          'Preparar estrategias de salida en cada fase',
          'Involucrar asesores legales en momentos clave'
        ],
        successMetrics: [
          'Logro de al menos 80% de objetivos principales',
          'Mantenimiento de relación positiva post-negociación',
          'Cumplimiento de timeline establecido',
          'Satisfacción mutua con el proceso',
          'Establecimiento de base para futuras negociaciones'
        ]
      };
      
      setGeneratedStrategy(mockStrategy);
      setIsGenerating(false);
    }, 3000);
  };

  const nextStep = () => {
    if (step < 4) setStep(step + 1);
  };

  const prevStep = () => {
    if (step > 1) setStep(step - 1);
  };

  if (!profile) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <p className="text-gray-600">Completa tu perfil primero para generar estrategias personalizadas.</p>
        </div>
      </div>
    );
  }

  if (generatedStrategy) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Tu Estrategia Personalizada
          </h1>
          <p className="text-gray-600">
            Estrategia generada para: {formData.negotiationType}
          </p>
        </div>

        <div className="space-y-6">
          {/* Overview */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Resumen Estratégico</h2>
            <p className="text-gray-700">{generatedStrategy.overview}</p>
          </div>

          {/* Preparación */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-center space-x-2 mb-4">
              <Target className="w-5 h-5 text-blue-600" />
              <h2 className="text-xl font-semibold text-gray-900">Preparación</h2>
            </div>
            <ul className="space-y-2">
              {generatedStrategy.preparation.map((item, index) => (
                <li key={index} className="flex items-start space-x-2">
                  <div className="w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-xs font-medium flex-shrink-0 mt-0.5">
                    {index + 1}
                  </div>
                  <span className="text-gray-700">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Tácticas */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-center space-x-2 mb-4">
              <Lightbulb className="w-5 h-5 text-yellow-600" />
              <h2 className="text-xl font-semibold text-gray-900">Tácticas Recomendadas</h2>
            </div>
            <ul className="space-y-2">
              {generatedStrategy.tactics.map((tactic, index) => (
                <li key={index} className="flex items-start space-x-2">
                  <div className="w-2 h-2 bg-yellow-500 rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-gray-700">{tactic}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Timeline */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-center space-x-2 mb-4">
              <Clock className="w-5 h-5 text-green-600" />
              <h2 className="text-xl font-semibold text-gray-900">Cronograma</h2>
            </div>
            <div className="space-y-4">
              {generatedStrategy.timeline.map((phase, index) => (
                <div key={index} className="border-l-4 border-green-500 pl-4">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold text-gray-900">{phase.phase}</h3>
                    <span className="text-sm text-gray-600">{phase.duration}</span>
                  </div>
                  <ul className="text-sm text-gray-700 space-y-1">
                    {phase.activities.map((activity, actIndex) => (
                      <li key={actIndex}>• {activity}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Risk Mitigation */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Mitigación de Riesgos</h2>
            <ul className="space-y-2">
              {generatedStrategy.riskMitigation.map((risk, index) => (
                <li key={index} className="flex items-start space-x-2">
                  <div className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-gray-700">{risk}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Success Metrics */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Métricas de Éxito</h2>
            <ul className="space-y-2">
              {generatedStrategy.successMetrics.map((metric, index) => (
                <li key={index} className="flex items-start space-x-2">
                  <div className="w-2 h-2 bg-purple-500 rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-gray-700">{metric}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Actions */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <div className="flex space-x-4">
              <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-lg transition-colors flex items-center justify-center space-x-2">
                <Download className="w-4 h-4" />
                <span>Descargar Estrategia</span>
              </button>
              <button 
                onClick={() => {
                  setGeneratedStrategy(null);
                  setStep(1);
                  setFormData({
                    negotiationType: '',
                    context: '',
                    objectives: [],
                    constraints: [],
                    timeline: '',
                    stakeholders: [],
                    budget: '',
                    riskTolerance: ''
                  });
                }}
                className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-3 px-4 rounded-lg transition-colors"
              >
                Generar Nueva Estrategia
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (isGenerating) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto text-center">
          <div className="bg-white rounded-xl shadow-lg p-8">
            <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto mb-6"></div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Generando tu Estrategia
            </h2>
            <p className="text-gray-600 mb-6">
              Analizando tu perfil y contexto para crear una estrategia personalizada...
            </p>
            <div className="bg-gray-100 rounded-lg p-4">
              <p className="text-sm text-gray-600">
                Esto puede tomar unos momentos mientras procesamos toda la información.
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-2xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Generador de Estrategias
          </h1>
          <p className="text-gray-600">
            Crea una estrategia personalizada para tu próxima negociación
          </p>
        </div>

        {/* Progress indicator */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-600">Paso {step} de 4</span>
            <span className="text-sm text-gray-600">{Math.round((step / 4) * 100)}% completado</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-blue-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${(step / 4) * 100}%` }}
            ></div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8">
          {step === 1 && (
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-6">
                Información Básica
              </h2>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Tipo de negociación
                  </label>
                  <select
                    value={formData.negotiationType}
                    onChange={(e) => handleInputChange('negotiationType', e.target.value)}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Selecciona el tipo</option>
                    {negotiationTypes.map((type) => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Contexto y situación
                  </label>
                  <textarea
                    value={formData.context}
                    onChange={(e) => handleInputChange('context', e.target.value)}
                    placeholder="Describe la situación, las partes involucradas y el contexto general..."
                    className="w-full h-32 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Timeline
                  </label>
                  <select
                    value={formData.timeline}
                    onChange={(e) => handleInputChange('timeline', e.target.value)}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Selecciona el timeline</option>
                    {timelineOptions.map((option) => (
                      <option key={option} value={option}>{option}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-6">
                Objetivos y Limitaciones
              </h2>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Objetivos principales
                  </label>
                  <div className="space-y-2">
                    {formData.objectives.map((objective, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <span className="flex-1 p-2 bg-blue-50 rounded text-sm">{objective}</span>
                        <button
                          onClick={() => removeArrayItem('objectives', index)}
                          className="text-red-500 hover:text-red-700"
                        >
                          ×
                        </button>
                      </div>
                    ))}
                    <div className="flex space-x-2">
                      <input
                        type="text"
                        placeholder="Agregar objetivo..."
                        className="flex-1 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        onKeyPress={(e) => {
                          if (e.key === 'Enter') {
                            handleArrayInput('objectives', e.currentTarget.value);
                            e.currentTarget.value = '';
                          }
                        }}
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Limitaciones y restricciones
                  </label>
                  <div className="space-y-2">
                    {formData.constraints.map((constraint, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <span className="flex-1 p-2 bg-red-50 rounded text-sm">{constraint}</span>
                        <button
                          onClick={() => removeArrayItem('constraints', index)}
                          className="text-red-500 hover:text-red-700"
                        >
                          ×
                        </button>
                      </div>
                    ))}
                    <div className="flex space-x-2">
                      <input
                        type="text"
                        placeholder="Agregar limitación..."
                        className="flex-1 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        onKeyPress={(e) => {
                          if (e.key === 'Enter') {
                            handleArrayInput('constraints', e.currentTarget.value);
                            e.currentTarget.value = '';
                          }
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-6">
                Partes Involucradas
              </h2>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Stakeholders clave
                  </label>
                  <div className="space-y-2">
                    {formData.stakeholders.map((stakeholder, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <span className="flex-1 p-2 bg-green-50 rounded text-sm">{stakeholder}</span>
                        <button
                          onClick={() => removeArrayItem('stakeholders', index)}
                          className="text-red-500 hover:text-red-700"
                        >
                          ×
                        </button>
                      </div>
                    ))}
                    <div className="flex space-x-2">
                      <input
                        type="text"
                        placeholder="Agregar stakeholder..."
                        className="flex-1 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        onKeyPress={(e) => {
                          if (e.key === 'Enter') {
                            handleArrayInput('stakeholders', e.currentTarget.value);
                            e.currentTarget.value = '';
                          }
                        }}
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Presupuesto/Rango de valor
                  </label>
                  <input
                    type="text"
                    value={formData.budget}
                    onChange={(e) => handleInputChange('budget', e.target.value)}
                    placeholder="Ej: $50,000 - $100,000"
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>
            </div>
          )}

          {step === 4 && (
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-6">
                Preferencias de Riesgo
              </h2>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Tolerancia al riesgo
                  </label>
                  <select
                    value={formData.riskTolerance}
                    onChange={(e) => handleInputChange('riskTolerance', e.target.value)}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Selecciona tu tolerancia</option>
                    {riskToleranceOptions.map((option) => (
                      <option key={option} value={option}>{option}</option>
                    ))}
                  </select>
                </div>

                <div className="bg-blue-50 rounded-lg p-4">
                  <h3 className="font-semibold text-blue-900 mb-2">Resumen de tu estrategia</h3>
                  <div className="text-sm text-blue-800 space-y-1">
                    <p><strong>Tipo:</strong> {formData.negotiationType}</p>
                    <p><strong>Timeline:</strong> {formData.timeline}</p>
                    <p><strong>Objetivos:</strong> {formData.objectives.length} definidos</p>
                    <p><strong>Limitaciones:</strong> {formData.constraints.length} identificadas</p>
                    <p><strong>Stakeholders:</strong> {formData.stakeholders.length} involucrados</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Navigation */}
          <div className="flex justify-between mt-8">
            <button
              onClick={prevStep}
              disabled={step === 1}
              className={`px-6 py-3 rounded-lg font-medium transition-colors ${
                step === 1
                  ? 'text-gray-400 cursor-not-allowed'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
              }`}
            >
              Anterior
            </button>

            {step < 4 ? (
              <button
                onClick={nextStep}
                disabled={
                  (step === 1 && (!formData.negotiationType || !formData.context || !formData.timeline)) ||
                  (step === 2 && formData.objectives.length === 0) ||
                  (step === 3 && formData.stakeholders.length === 0)
                }
                className={`px-6 py-3 rounded-lg font-medium transition-colors flex items-center space-x-2 ${
                  (step === 1 && (!formData.negotiationType || !formData.context || !formData.timeline)) ||
                  (step === 2 && formData.objectives.length === 0) ||
                  (step === 3 && formData.stakeholders.length === 0)
                    ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    : 'bg-blue-600 hover:bg-blue-700 text-white'
                }`}
              >
                <span>Siguiente</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                onClick={generateStrategy}
                disabled={!formData.riskTolerance}
                className={`px-6 py-3 rounded-lg font-medium transition-colors flex items-center space-x-2 ${
                  !formData.riskTolerance
                    ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    : 'bg-green-600 hover:bg-green-700 text-white'
                }`}
              >
                <Target className="w-4 h-4" />
                <span>Generar Estrategia</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};