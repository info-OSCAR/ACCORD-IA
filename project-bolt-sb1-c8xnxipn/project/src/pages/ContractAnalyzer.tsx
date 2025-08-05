import React, { useState } from 'react';
import { FileText, Upload, AlertTriangle, CheckCircle, Eye, Download } from 'lucide-react';

interface AnalysisResult {
  score: number;
  strengths: string[];
  weaknesses: string[];
  suggestions: string[];
  riskLevel: 'low' | 'medium' | 'high';
}

export const ContractAnalyzer: React.FC = () => {
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [contractText, setContractText] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [activeTab, setActiveTab] = useState<'upload' | 'text'>('text');

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setUploadedFile(file);
      // En una implementación real, aquí se leería el archivo
      setContractText(`Contenido del archivo: ${file.name}\n\nEste es un ejemplo de análisis de contrato...`);
    }
  };

  const analyzeContract = () => {
    if (!contractText.trim()) return;
    
    setIsAnalyzing(true);
    
    // Simular análisis
    setTimeout(() => {
      const mockResult: AnalysisResult = {
        score: Math.floor(Math.random() * 30) + 70,
        strengths: [
          'Cláusulas de terminación bien definidas',
          'Términos de pago claros y específicos',
          'Definiciones precisas de entregables',
          'Inclusión de cláusulas de confidencialidad'
        ],
        weaknesses: [
          'Falta de cláusula de resolución de disputas',
          'Términos de penalización poco específicos',
          'Ausencia de cláusula de fuerza mayor',
          'Responsabilidades de cada parte no están claramente delimitadas'
        ],
        suggestions: [
          'Agregar una cláusula de mediación antes del arbitraje',
          'Especificar penalizaciones por incumplimiento con porcentajes exactos',
          'Incluir definición de eventos de fuerza mayor',
          'Detallar el proceso de aprobación de cambios al alcance',
          'Establecer métricas de calidad medibles'
        ],
        riskLevel: Math.random() > 0.5 ? 'medium' : 'low'
      };
      
      setAnalysisResult(mockResult);
      setIsAnalyzing(false);
    }, 3000);
  };

  const getRiskColor = (level: string) => {
    switch (level) {
      case 'low': return 'text-green-600 bg-green-100';
      case 'medium': return 'text-yellow-600 bg-yellow-100';
      case 'high': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getRiskLabel = (level: string) => {
    switch (level) {
      case 'low': return 'Bajo';
      case 'medium': return 'Medio';
      case 'high': return 'Alto';
      default: return 'Desconocido';
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Analizador de Contratos
        </h1>
        <p className="text-gray-600">
          Analiza contratos y documentos para identificar fortalezas, debilidades y oportunidades de mejora
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Panel de entrada */}
        <div className="space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100">
            <div className="p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                Cargar Documento
              </h2>
              
              {/* Tabs */}
              <div className="flex space-x-1 mb-4 bg-gray-100 rounded-lg p-1">
                <button
                  onClick={() => setActiveTab('text')}
                  className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
                    activeTab === 'text'
                      ? 'bg-white text-gray-900 shadow-sm'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  Pegar Texto
                </button>
                <button
                  onClick={() => setActiveTab('upload')}
                  className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
                    activeTab === 'upload'
                      ? 'bg-white text-gray-900 shadow-sm'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  Subir Archivo
                </button>
              </div>

              {activeTab === 'text' ? (
                <div>
                  <textarea
                    value={contractText}
                    onChange={(e) => setContractText(e.target.value)}
                    placeholder="Pega aquí el texto del contrato o documento que quieres analizar..."
                    className="w-full h-64 p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                  />
                </div>
              ) : (
                <div>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-gray-400 transition-colors">
                    <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <div className="mb-4">
                      <label htmlFor="file-upload" className="cursor-pointer">
                        <span className="text-blue-600 hover:text-blue-700 font-medium">
                          Haz clic para subir
                        </span>
                        <span className="text-gray-600"> o arrastra y suelta</span>
                      </label>
                      <input
                        id="file-upload"
                        type="file"
                        className="hidden"
                        accept=".pdf,.doc,.docx,.txt"
                        onChange={handleFileUpload}
                      />
                    </div>
                    <p className="text-sm text-gray-500">
                      PDF, DOC, DOCX o TXT hasta 10MB
                    </p>
                  </div>
                  
                  {uploadedFile && (
                    <div className="mt-4 p-3 bg-blue-50 rounded-lg flex items-center space-x-3">
                      <FileText className="w-5 h-5 text-blue-600" />
                      <span className="text-sm text-gray-900">{uploadedFile.name}</span>
                    </div>
                  )}
                </div>
              )}

              <button
                onClick={analyzeContract}
                disabled={!contractText.trim() || isAnalyzing}
                className={`w-full mt-4 py-3 px-4 rounded-lg font-medium transition-colors ${
                  !contractText.trim() || isAnalyzing
                    ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    : 'bg-blue-600 hover:bg-blue-700 text-white'
                }`}
              >
                {isAnalyzing ? (
                  <div className="flex items-center justify-center space-x-2">
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                    <span>Analizando...</span>
                  </div>
                ) : (
                  <div className="flex items-center justify-center space-x-2">
                    <Eye className="w-4 h-4" />
                    <span>Analizar Documento</span>
                  </div>
                )}
              </button>
            </div>
          </div>

          {/* Información sobre el análisis */}
          <div className="bg-blue-50 rounded-xl p-6">
            <h3 className="font-semibold text-blue-900 mb-2">¿Qué analiza ACCORD IA?</h3>
            <ul className="text-sm text-blue-800 space-y-1">
              <li>• Claridad y precisión de términos</li>
              <li>• Equilibrio de riesgos entre partes</li>
              <li>• Completitud de cláusulas esenciales</li>
              <li>• Oportunidades de mejora en negociación</li>
              <li>• Identificación de términos desfavorables</li>
            </ul>
          </div>
        </div>

        {/* Panel de resultados */}
        <div className="space-y-6">
          {analysisResult ? (
            <>
              {/* Puntuación general */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                <div className="text-center mb-6">
                  <h2 className="text-xl font-semibold text-gray-900 mb-2">
                    Puntuación del Análisis
                  </h2>
                  <div className="text-4xl font-bold text-blue-600 mb-2">
                    {analysisResult.score}%
                  </div>
                  <div className="flex items-center justify-center space-x-2">
                    <span className="text-sm text-gray-600">Nivel de riesgo:</span>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getRiskColor(analysisResult.riskLevel)}`}>
                      {getRiskLabel(analysisResult.riskLevel)}
                    </span>
                  </div>
                </div>

                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div 
                    className="bg-blue-600 h-3 rounded-full transition-all duration-500"
                    style={{ width: `${analysisResult.score}%` }}
                  ></div>
                </div>
              </div>

              {/* Fortalezas */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                <div className="flex items-center space-x-2 mb-4">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <h3 className="text-lg font-semibold text-gray-900">Fortalezas</h3>
                </div>
                <ul className="space-y-2">
                  {analysisResult.strengths.map((strength, index) => (
                    <li key={index} className="flex items-start space-x-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-gray-700 text-sm">{strength}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Debilidades */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                <div className="flex items-center space-x-2 mb-4">
                  <AlertTriangle className="w-5 h-5 text-yellow-600" />
                  <h3 className="text-lg font-semibold text-gray-900">Áreas de Mejora</h3>
                </div>
                <ul className="space-y-2">
                  {analysisResult.weaknesses.map((weakness, index) => (
                    <li key={index} className="flex items-start space-x-2">
                      <div className="w-2 h-2 bg-yellow-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-gray-700 text-sm">{weakness}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Sugerencias */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                <div className="flex items-center space-x-2 mb-4">
                  <FileText className="w-5 h-5 text-blue-600" />
                  <h3 className="text-lg font-semibold text-gray-900">Sugerencias de Mejora</h3>
                </div>
                <ul className="space-y-3">
                  {analysisResult.suggestions.map((suggestion, index) => (
                    <li key={index} className="flex items-start space-x-2">
                      <div className="w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-xs font-medium flex-shrink-0 mt-0.5">
                        {index + 1}
                      </div>
                      <span className="text-gray-700 text-sm">{suggestion}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Acciones */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Próximos Pasos</h3>
                <div className="space-y-3">
                  <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition-colors flex items-center justify-center space-x-2">
                    <Download className="w-4 h-4" />
                    <span>Descargar Reporte Completo</span>
                  </button>
                  <button className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-2 px-4 rounded-lg transition-colors">
                    Generar Estrategia de Negociación
                  </button>
                </div>
              </div>
            </>
          ) : (
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 text-center">
              <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Esperando Documento
              </h3>
              <p className="text-gray-600">
                Carga un documento o pega el texto para comenzar el análisis
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};