import React, { useState } from 'react';
import { useUser } from '../contexts/UserContext';
import { useNavigate } from 'react-router-dom';
import { User, ArrowRight, ArrowLeft, CheckCircle } from 'lucide-react';

interface AssessmentQuestion {
  id: string;
  question: string;
  type: 'multiple' | 'scale' | 'text';
  options?: string[];
  category: 'basic' | 'style' | 'experience' | 'preferences';
}

const assessmentQuestions: AssessmentQuestion[] = [
  {
    id: 'name',
    question: '¿Cuál es tu nombre?',
    type: 'text',
    category: 'basic'
  },
  {
    id: 'email',
    question: '¿Cuál es tu email profesional?',
    type: 'text',
    category: 'basic'
  },
  {
    id: 'role',
    question: '¿Cuál es tu rol profesional actual?',
    type: 'multiple',
    options: [
      'Ejecutivo/Director',
      'Gerente/Manager',
      'Vendedor/Account Manager',
      'Abogado/Legal',
      'Consultor',
      'Emprendedor',
      'Otro'
    ],
    category: 'basic'
  },
  {
    id: 'industry',
    question: '¿En qué industria trabajas principalmente?',
    type: 'multiple',
    options: [
      'Tecnología',
      'Servicios Financieros',
      'Consultoría',
      'Manufactura',
      'Retail/Comercio',
      'Salud',
      'Educación',
      'Gobierno',
      'Otro'
    ],
    category: 'basic'
  },
  {
    id: 'experience',
    question: '¿Cuántos años de experiencia tienes negociando profesionalmente?',
    type: 'multiple',
    options: [
      'Menos de 1 año',
      '1-3 años',
      '4-7 años',
      '8-15 años',
      'Más de 15 años'
    ],
    category: 'experience'
  },
  {
    id: 'comfort_level',
    question: '¿Qué tan cómodo te sientes negociando en general?',
    type: 'scale',
    category: 'preferences'
  },
  {
    id: 'conflict_approach',
    question: 'Cuando surge un conflicto en una negociación, tu tendencia natural es:',
    type: 'multiple',
    options: [
      'Buscar una solución que beneficie a ambas partes',
      'Mantener mi posición firmemente',
      'Ceder para mantener la relación',
      'Evitar el conflicto si es posible',
      'Buscar un punto medio rápidamente'
    ],
    category: 'style'
  },
  {
    id: 'preparation_style',
    question: '¿Cómo te preparas típicamente para una negociación importante?',
    type: 'multiple',
    options: [
      'Investigo exhaustivamente a la otra parte y el contexto',
      'Defino claramente mis objetivos mínimos y máximos',
      'Practico diferentes escenarios mentalmente',
      'Confío en mi experiencia e improviso',
      'Me enfoco en construir rapport primero'
    ],
    category: 'style'
  },
  {
    id: 'biggest_challenge',
    question: '¿Cuál consideras tu mayor desafío al negociar?',
    type: 'multiple',
    options: [
      'Mantener la calma bajo presión',
      'Ser demasiado flexible/ceder fácilmente',
      'Ser demasiado rígido en mis posiciones',
      'Leer las emociones y motivaciones de otros',
      'Cerrar el trato efectivamente',
      'Manejar objeciones y rechazos'
    ],
    category: 'preferences'
  }
];

export const ProfileAssessment: React.FC = () => {
  const { updateProfile } = useUser();
  const navigate = useNavigate();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<string, any>>({});
  const [isCompleted, setIsCompleted] = useState(false);

  const handleAnswer = (questionId: string, answer: any) => {
    setAnswers(prev => ({ ...prev, [questionId]: answer }));
  };

  const nextQuestion = () => {
    if (currentQuestion < assessmentQuestions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
    } else {
      completeAssessment();
    }
  };

  const prevQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(prev => prev - 1);
    }
  };

  const completeAssessment = () => {
    // Analizar respuestas y determinar perfil
    const profile = analyzeAnswers(answers);
    updateProfile(profile);
    setIsCompleted(true);
    
    // Redirigir al dashboard después de 2 segundos
    setTimeout(() => {
      navigate('/dashboard');
    }, 2000);
  };

  const analyzeAnswers = (answers: Record<string, any>) => {
    // Determinar nivel basado en experiencia
    const experienceMap: Record<string, 'beginner' | 'intermediate' | 'advanced' | 'expert'> = {
      'Menos de 1 año': 'beginner',
      '1-3 años': 'beginner',
      '4-7 años': 'intermediate',
      '8-15 años': 'advanced',
      'Más de 15 años': 'expert'
    };

    // Determinar estilo basado en enfoque de conflicto
    const styleMap: Record<string, 'collaborative' | 'competitive' | 'accommodating' | 'avoiding' | 'compromising'> = {
      'Buscar una solución que beneficie a ambas partes': 'collaborative',
      'Mantener mi posición firmemente': 'competitive',
      'Ceder para mantener la relación': 'accommodating',
      'Evitar el conflicto si es posible': 'avoiding',
      'Buscar un punto medio rápidamente': 'compromising'
    };

    const level = experienceMap[answers.experience] || 'beginner';
    const style = styleMap[answers.conflict_approach] || 'collaborative';

    // Determinar fortalezas y debilidades basado en respuestas
    const strengths: string[] = [];
    const weaknesses: string[] = [];

    if (answers.preparation_style === 'Investigo exhaustivamente a la otra parte y el contexto') {
      strengths.push('Preparación meticulosa');
    }
    if (answers.comfort_level >= 4) {
      strengths.push('Confianza en negociación');
    }

    // Mapear desafíos a debilidades
    const challengeToWeakness: Record<string, string> = {
      'Mantener la calma bajo presión': 'Manejo del estrés',
      'Ser demasiado flexible/ceder fácilmente': 'Firmeza en posiciones',
      'Ser demasiado rígido en mis posiciones': 'Flexibilidad',
      'Leer las emociones y motivaciones de otros': 'Inteligencia emocional',
      'Cerrar el trato efectivamente': 'Técnicas de cierre',
      'Manejar objeciones y rechazos': 'Manejo de objeciones'
    };

    if (answers.biggest_challenge && challengeToWeakness[answers.biggest_challenge]) {
      weaknesses.push(challengeToWeakness[answers.biggest_challenge]);
    }

    const experienceYears = {
      'Menos de 1 año': 0.5,
      '1-3 años': 2,
      '4-7 años': 5,
      '8-15 años': 10,
      'Más de 15 años': 20
    }[answers.experience] || 0;

    return {
      id: Date.now().toString(),
      name: answers.name || 'Usuario',
      email: answers.email || '',
      level,
      style,
      strengths,
      weaknesses,
      experience: experienceYears,
      industry: answers.industry || '',
      role: answers.role || '',
      completedAssessment: true,
      trainingProgress: {},
      simulationHistory: []
    };
  };

  if (isCompleted) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto text-center">
          <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-6" />
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            ¡Perfil Completado!
          </h1>
          <p className="text-gray-600 mb-6">
            Hemos analizado tus respuestas y creado tu perfil personalizado de negociación.
            Serás redirigido al dashboard en unos segundos.
          </p>
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
        </div>
      </div>
    );
  }

  const question = assessmentQuestions[currentQuestion];
  const progress = ((currentQuestion + 1) / assessmentQuestions.length) * 100;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <User className="w-12 h-12 text-blue-600 mx-auto mb-4" />
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Evaluación de Perfil
          </h1>
          <p className="text-gray-600">
            Pregunta {currentQuestion + 1} de {assessmentQuestions.length}
          </p>
        </div>

        {/* Progress bar */}
        <div className="w-full bg-gray-200 rounded-full h-2 mb-8">
          <div 
            className="bg-blue-600 h-2 rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          ></div>
        </div>

        {/* Question */}
        <div className="bg-white rounded-xl shadow-lg p-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">
            {question.question}
          </h2>

          {question.type === 'text' && (
            <input
              type={question.id === 'email' ? 'email' : 'text'}
              className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Tu respuesta..."
              value={answers[question.id] || ''}
              onChange={(e) => handleAnswer(question.id, e.target.value)}
            />
          )}

          {question.type === 'multiple' && question.options && (
            <div className="space-y-3">
              {question.options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleAnswer(question.id, option)}
                  className={`w-full p-4 text-left rounded-lg border-2 transition-all ${
                    answers[question.id] === option
                      ? 'border-blue-500 bg-blue-50 text-blue-700'
                      : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
          )}

          {question.type === 'scale' && (
            <div className="space-y-4">
              <div className="flex justify-between text-sm text-gray-600">
                <span>Muy incómodo</span>
                <span>Muy cómodo</span>
              </div>
              <div className="flex space-x-2">
                {[1, 2, 3, 4, 5].map((value) => (
                  <button
                    key={value}
                    onClick={() => handleAnswer(question.id, value)}
                    className={`flex-1 py-3 rounded-lg border-2 transition-all ${
                      answers[question.id] === value
                        ? 'border-blue-500 bg-blue-500 text-white'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    {value}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Navigation */}
          <div className="flex justify-between mt-8">
            <button
              onClick={prevQuestion}
              disabled={currentQuestion === 0}
              className={`flex items-center space-x-2 px-6 py-3 rounded-lg transition-colors ${
                currentQuestion === 0
                  ? 'text-gray-400 cursor-not-allowed'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
              }`}
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Anterior</span>
            </button>

            <button
              onClick={nextQuestion}
              disabled={!answers[question.id]}
              className={`flex items-center space-x-2 px-6 py-3 rounded-lg transition-colors ${
                !answers[question.id]
                  ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  : 'bg-blue-600 hover:bg-blue-700 text-white'
              }`}
            >
              <span>
                {currentQuestion === assessmentQuestions.length - 1 ? 'Finalizar' : 'Siguiente'}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};