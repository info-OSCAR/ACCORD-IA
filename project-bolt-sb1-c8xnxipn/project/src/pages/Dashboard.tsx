import React from 'react';
import { useUser } from '../contexts/UserContext';
import { Link } from 'react-router-dom';
import { 
  User, 
  BookOpen, 
  Play, 
  FileText, 
  Target, 
  TrendingUp,
  Award,
  Clock,
  ArrowRight
} from 'lucide-react';

export const Dashboard: React.FC = () => {
  const { profile } = useUser();

  if (!profile) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="bg-white rounded-xl shadow-lg p-8 text-center">
          <User className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            ¡Bienvenido a ACCORD IA!
          </h2>
          <p className="text-gray-600 mb-6">
            Para comenzar tu entrenamiento personalizado, necesitamos conocer tu perfil de negociación.
          </p>
          <Link
            to="/assessment"
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors inline-flex items-center space-x-2"
          >
            <span>Crear mi Perfil</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    );
  }

  const completedModules = Object.values(profile.trainingProgress).filter(p => p.completed).length;
  const totalModules = 8; // Número total de módulos de entrenamiento
  const progressPercentage = (completedModules / totalModules) * 100;

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header con saludo personalizado */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          ¡Hola, {profile.name}! 👋
        </h1>
        <p className="text-gray-600">
          Continúa desarrollando tus habilidades de negociación. Tu nivel actual: 
          <span className="font-semibold text-blue-600 ml-1 capitalize">{profile.level}</span>
        </p>
      </div>

      {/* Estadísticas principales */}
      <div className="grid md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Progreso General</p>
              <p className="text-2xl font-bold text-gray-900">{Math.round(progressPercentage)}%</p>
            </div>
            <TrendingUp className="w-8 h-8 text-green-500" />
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Módulos Completados</p>
              <p className="text-2xl font-bold text-gray-900">{completedModules}/{totalModules}</p>
            </div>
            <Award className="w-8 h-8 text-blue-500" />
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Simulaciones</p>
              <p className="text-2xl font-bold text-gray-900">{profile.simulationHistory.length}</p>
            </div>
            <Play className="w-8 h-8 text-purple-500" />
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Experiencia</p>
              <p className="text-2xl font-bold text-gray-900">{profile.experience} años</p>
            </div>
            <Clock className="w-8 h-8 text-orange-500" />
          </div>
        </div>
      </div>

      {/* Acciones rápidas */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        <Link
          to="/training"
          className="bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-xl p-6 hover:from-blue-600 hover:to-blue-700 transition-all duration-300 transform hover:scale-105 shadow-lg"
        >
          <BookOpen className="w-8 h-8 mb-4" />
          <h3 className="text-lg font-semibold mb-2">Continuar Entrenamiento</h3>
          <p className="text-blue-100 text-sm">
            Avanza en tu programa personalizado de desarrollo
          </p>
        </Link>

        <Link
          to="/simulator"
          className="bg-gradient-to-br from-purple-500 to-purple-600 text-white rounded-xl p-6 hover:from-purple-600 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-lg"
        >
          <Play className="w-8 h-8 mb-4" />
          <h3 className="text-lg font-semibold mb-2">Practicar Simulación</h3>
          <p className="text-purple-100 text-sm">
            Pon a prueba tus habilidades en escenarios reales
          </p>
        </Link>

        <Link
          to="/strategy"
          className="bg-gradient-to-br from-green-500 to-green-600 text-white rounded-xl p-6 hover:from-green-600 hover:to-green-700 transition-all duration-300 transform hover:scale-105 shadow-lg"
        >
          <Target className="w-8 h-8 mb-4" />
          <h3 className="text-lg font-semibold mb-2">Generar Estrategia</h3>
          <p className="text-green-100 text-sm">
            Crea un plan personalizado para tu próxima negociación
          </p>
        </Link>
      </div>

      {/* Progreso detallado */}
      <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Tu Progreso de Entrenamiento</h2>
        <div className="w-full bg-gray-200 rounded-full h-3 mb-4">
          <div 
            className="bg-blue-600 h-3 rounded-full transition-all duration-500"
            style={{ width: `${progressPercentage}%` }}
          ></div>
        </div>
        <div className="flex justify-between text-sm text-gray-600">
          <span>Progreso: {Math.round(progressPercentage)}%</span>
          <span>{completedModules} de {totalModules} módulos completados</span>
        </div>
      </div>
    </div>
  );
};