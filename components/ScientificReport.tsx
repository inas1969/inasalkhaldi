import React from 'react';
import { useTranslation } from 'react-i18next';
import { ScientificAnalysis } from '../types';
import { 
  BarChart2, 
  PieChart, 
  Activity, 
  Zap, 
  BookOpen, 
  Lightbulb, 
  Briefcase, 
  GraduationCap, 
  User,
  Download,
  FileSpreadsheet,
  Copy
} from 'lucide-react';

interface ScientificReportProps {
  analysis: ScientificAnalysis;
  className?: string;
  isRTL?: boolean;
}

export const ScientificReport: React.FC<ScientificReportProps> = ({ 
  analysis, 
  className = '',
  isRTL = false 
}) => {
  const { t } = useTranslation();

  return (
    <div className={`bg-white rounded-3xl shadow-2xl p-6 sm:p-8 border border-gray-100 ${className}`}>
      {/* Header */}
      <div className={`flex items-center space-x-4 mb-8 ${isRTL ? 'flex-row-reverse space-x-reverse' : ''}`}>
        <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-blue-500 rounded-2xl flex items-center justify-center shadow-lg">
          <BarChart2 className="text-white w-6 h-6" />
        </div>
        <div className={isRTL ? 'text-right' : 'text-left'}>
          <h3 className="text-2xl font-bold text-gray-800">{t('scientificReportTitle')}</h3>
          <p className="text-gray-600">{t('scientificReportSubtitle')}</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Quantitative Analysis */}
        <div className="space-y-6">
          <h4 className={`text-xl font-semibold text-gray-800 flex items-center ${isRTL ? 'flex-row-reverse space-x-reverse' : ''} space-x-2`}>
            <div className="p-1.5 bg-blue-100 rounded-lg">
              <PieChart className="w-5 h-5 text-blue-600" />
            </div>
            <span>{t('quantitativeAnalysisTitle')}</span>
          </h4>
          
          {/* Object Counts */}
          <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100">
            <h5 className="font-semibold text-gray-700 mb-4">{t('objectCounts')}</h5>
            <div className="space-y-3">
              {Object.entries(analysis.quantitative.objectCounts).map(([object, count]) => (
                <div key={object} className="flex justify-between items-center bg-white p-3 rounded-xl shadow-sm">
                  <span className="text-gray-600 capitalize">{t(object) !== object ? t(object) : object}</span>
                  <span className="font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-lg">{count}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Color Distribution */}
          <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100">
            <h5 className="font-semibold text-gray-700 mb-4">{t('colorDistribution')}</h5>
            <div className="space-y-3">
              {analysis.quantitative.colorDistribution.map((color, index) => (
                <div key={index} className="flex items-center space-x-3 rtl:space-x-reverse">
                  <div 
                    className="w-8 h-8 rounded-full border-2 border-white shadow-sm ring-1 ring-gray-100"
                    style={{ backgroundColor: color.color.toLowerCase() }}
                  ></div>
                  <div className="flex-1">
                    <div className="flex justify-between text-sm mb-1">
                      <span className="capitalize font-medium text-gray-700">{t(color.color)}</span>
                      <span className="text-gray-500">{color.percentage}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2.5 overflow-hidden">
                      <div 
                        className="h-full rounded-full transition-all duration-500"
                        style={{ width: `${color.percentage}%`, backgroundColor: color.color.toLowerCase() }}
                      ></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Qualitative Analysis */}
        <div className="space-y-6">
          <h4 className={`text-xl font-semibold text-gray-800 flex items-center ${isRTL ? 'flex-row-reverse space-x-reverse' : ''} space-x-2`}>
            <div className="p-1.5 bg-purple-100 rounded-lg">
              <Zap className="w-5 h-5 text-purple-600" />
            </div>
            <span>{t('qualitativeAnalysisTitle')}</span>
          </h4>

          {/* Quality Indicators */}
          <div className="bg-gradient-to-br from-blue-50 to-green-50 rounded-2xl p-6 border border-blue-100">
            <h5 className="font-semibold text-gray-700 mb-4">{t('qualityIndicators')}</h5>
            <div className="space-y-5">
              {[
                { label: 'clarity', value: analysis.qualitative.educationalValue.clarity },
                { label: 'engagement', value: analysis.qualitative.educationalValue.engagement },
                { label: 'informationDensity', value: analysis.qualitative.complexity.informationDensity },
                { label: 'technicalQuality', value: analysis.statistics.technicalQuality }
              ].map((item, index) => (
                <div key={index}>
                  <div className="flex justify-between text-sm text-gray-600 mb-1.5">
                    <span className="font-medium">{t(item.label)}</span>
                    <span className="font-bold">{item.value}%</span>
                  </div>
                  <div className="w-full bg-white/60 rounded-full h-2.5 overflow-hidden">
                    <div 
                      className={`h-full rounded-full transition-all duration-700 ease-out ${
                        item.value > 80 ? 'bg-green-500' :
                        item.value > 60 ? 'bg-yellow-500' : 'bg-red-500'
                      }`}
                      style={{ width: `${item.value}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Educational Level */}
          <div className="bg-white border-2 border-gray-100 rounded-2xl p-6 shadow-sm flex items-center justify-between">
             <div>
                <h5 className="font-semibold text-gray-700 mb-1">{t('educationalLevelTitle')}</h5>
                <p className="text-sm text-gray-500">{t('educationalLevel')}</p>
             </div>
            <div className="inline-flex items-center px-4 py-2 rounded-xl bg-indigo-50 text-indigo-700 font-bold border border-indigo-100">
              <BookOpen className={`w-4 h-4 ${isRTL ? 'ml-2' : 'mr-2'}`} />
              {t(analysis.qualitative.educationalValue.educationalLevel)}
            </div>
          </div>
        </div>
      </div>

      {/* Recommendations */}
      <div className="mt-10">
        <h4 className={`text-xl font-semibold text-gray-800 mb-6 flex items-center ${isRTL ? 'flex-row-reverse space-x-reverse' : ''} space-x-2`}>
          <div className="p-1.5 bg-yellow-100 rounded-lg">
            <Lightbulb className="w-5 h-5 text-yellow-600" />
          </div>
          <span>{t('recommendationsTitle')}</span>
        </h4>
        
        <div className="grid md:grid-cols-3 gap-6">
          {/* Students */}
          <div className="bg-green-50 rounded-2xl p-6 border border-green-100 shadow-sm hover:shadow-md transition-all">
            <h5 className="font-bold text-gray-800 mb-4 flex items-center space-x-2 rtl:space-x-reverse text-green-700">
              <User className="w-5 h-5" />
              <span>{t('forStudents')}</span>
            </h5>
            <ul className="space-y-3">
              {analysis.recommendations.forStudents.map((rec, index) => (
                <li key={index} className="flex items-start space-x-2 rtl:space-x-reverse text-sm text-gray-600 leading-relaxed">
                  <span className="text-green-500 font-bold mt-1">•</span>
                  <span>{rec}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Teachers */}
          <div className="bg-purple-50 rounded-2xl p-6 border border-purple-100 shadow-sm hover:shadow-md transition-all">
            <h5 className="font-bold text-gray-800 mb-4 flex items-center space-x-2 rtl:space-x-reverse text-purple-700">
              <GraduationCap className="w-5 h-5" />
              <span>{t('forTeachers')}</span>
            </h5>
            <ul className="space-y-3">
              {analysis.recommendations.forTeachers.map((rec, index) => (
                <li key={index} className="flex items-start space-x-2 rtl:space-x-reverse text-sm text-gray-600 leading-relaxed">
                  <span className="text-purple-500 font-bold mt-1">•</span>
                  <span>{rec}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Professionals */}
          <div className="bg-orange-50 rounded-2xl p-6 border border-orange-100 shadow-sm hover:shadow-md transition-all">
            <h5 className="font-bold text-gray-800 mb-4 flex items-center space-x-2 rtl:space-x-reverse text-orange-700">
              <Briefcase className="w-5 h-5" />
              <span>{t('forProfessionals')}</span>
            </h5>
            <ul className="space-y-3">
              {analysis.recommendations.forProfessionals.map((rec, index) => (
                <li key={index} className="flex items-start space-x-2 rtl:space-x-reverse text-sm text-gray-600 leading-relaxed">
                  <span className="text-orange-500 font-bold mt-1">•</span>
                  <span>{rec}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="mt-10 pt-8 border-t border-gray-100">
        <div className={`flex ${isRTL ? 'flex-row-reverse space-x-reverse' : ''} space-x-4 overflow-x-auto pb-2`}>
          <button className="px-6 py-3 bg-gradient-to-r from-green-500 to-blue-500 text-white rounded-2xl font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 flex items-center gap-2 min-w-fit">
            <Download className="w-4 h-4" /> {t('exportPDF')}
          </button>
          <button className="px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-2xl font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 flex items-center gap-2 min-w-fit">
            <FileSpreadsheet className="w-4 h-4" /> {t('exportExcel')}
          </button>
          <button className="px-6 py-3 bg-gray-800 text-white rounded-2xl font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 flex items-center gap-2 min-w-fit">
            <Copy className="w-4 h-4" /> {t('copyReport')}
          </button>
        </div>
      </div>
    </div>
  );
};