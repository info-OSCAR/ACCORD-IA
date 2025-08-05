import React from 'react';
import { Brain, Target, Users, TrendingUp, ArrowRight } from 'lucide-react';

interface WelcomeProps {
  onComplete: () => void;
}

export const Welcome: React.FC<WelcomeProps> = ({ onComplete }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900 text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <div className="flex justify-center items-center mb-6">
            <Brain className="w-16 h-16 text-blue-300" />
          </div>
          <h1 className="text-5xl font-bold mb-6">
            Bienvenido a <span className="text-blue-300">ACCORD IA</span>
          </h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
            Tu asistente de inteligencia artificial especializado en negociación empresarial. 
            Desarrolla habilidades de negociación de clase mundial con entrenamiento personalizado 
            basado en los mejores principios y técnicas probadas.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center">
            <Target className="w-12 h-12 text-blue-300 mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">Análisis Personalizado</h3>
            <p className="text-blue-100 text-sm">
              Evaluamos tu estilo y nivel para crear un plan de entrenamiento a tu medida
            </p>
          </div>
          
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center">
            <Users className="w-12 h-12 text-blue-300 mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">Simuladores Reales</h3>
            <p className="text-blue-100 text-sm">
              Practica con escenarios empresariales auténticos y recibe retroalimentación experta
            </p>
          </div>
          
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center">
            <TrendingUp className="w-12 h-12 text-blue-300 mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">Progreso Medible</h3>
            <p className="text-blue-100 text-sm">
              Seguimiento detallado de tu evolución y áreas de mejora continua
            </p>
          </div>
          
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center">
            <Brain className="w-12 h-12 text-blue-300 mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">IA Avanzada</h3>
            <p className="text-blue-100 text-sm">
              Estrategias generadas por IA basadas en tu contexto específico y objetivos
            </p>
          </div>
        </div>

        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 mb-12">
          <h2 className="text-2xl font-bold mb-6 text-center">¿Qué aprenderás?</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-lg font-semibold mb-3 text-blue-300">Fundamentos Sólidos</h3>
              <ul className="space-y-2 text-blue-100">
                <li>• Preparación estratégica pre-negociación</li>
                <li>• Identificación de intereses vs. posiciones</li>
                <li>• Desarrollo de tu BATNA personal</li>
                <li>• Técnicas de comunicación efectiva</li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-3 text-blue-300">Habilidades Avanzadas</h3>
              <ul className="space-y-2 text-blue-100">
                <li>• Manejo de conflictos y emociones</li>
                <li>• Negociación integrativa (win-win)</li>
                <li>• Análisis de contratos y documentos</li>
                <li>• Adaptación cultural y ética profesional</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="text-center">
          <button
            onClick={onComplete}
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 px-8 rounded-xl text-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center mx-auto space-x-2"
          >
            <span>Comenzar mi Entrenamiento</span>
            <ArrowRight className="w-5 h-5" />
          </button>
          <p className="text-blue-200 mt-4 text-sm">
            Comienza con una evaluación personalizada de 5 minutos
          </p>
        </div>
      </div>
    </div>
  );
};