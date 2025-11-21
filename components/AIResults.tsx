import React, { useState } from 'react';
import { AIAnalysis, ScientificAnalysis } from '../types';
import { 
  Tag, Smile, FileText, Activity, PieChart, 
  BarChart, Zap, BookOpen, Lightbulb, Layers,
  GraduationCap, Briefcase, User
} from 'lucide-react';
import { useTranslation } from 'react-i18next';

interface AIResultsProps {
  results: AIAnalysis | null;
  className?: string;
}

const ProgressBar: React.FC<{ value: number; color?: string; label?: string }> = ({ value, color = "bg-blue-500", label }) => (
  <div className="w-full">
    {label && (
      <div className="flex justify-between text-xs text-gray-300 mb-1">
        <span>{label}</span>
        <span>{value}%</span>
      </div>
    )}
    <div className="h-2 bg-white/10 rounded-full overflow-hidden">
      <div 
        className={`h-full rounded-full transition-all duration-1000 ease-out ${color}`} 
        style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
      />
    </div>
  </div>
);

const TabButton: React.FC<{ active: boolean; onClick: () => void; icon: React.ReactNode; label: string }> = ({ active, onClick, icon, label }) => (
  <button
    onClick={onClick}
    className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-200 text-sm font-medium
      ${active 
        ? 'bg-white/20 text-white shadow-lg backdrop-blur-sm ring-1 ring-white/30' 
        : 'text-white/60 hover:bg-white/10 hover:text-white'
      }`}
  >
    {icon}
    <span>{label}</span>
  </button>
);

export const AIResults: React.FC<AIResultsProps> = ({ results, className = '' }) => {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState<'overview' | 'quantitative' | 'qualitative' | 'recommendations'>('overview');

  if (!results) {
    return (
      <div className={`bg-white/10 backdrop-blur-lg rounded-2xl p-8 text-center border border-white/20 min-h-[200px] flex flex-col items-center justify-center ${className}`}>
         <p className="text-white/70 text-lg font-medium">{t('waitingResults')}</p>
         <p className="text-white/50 text-sm mt-2">{t('waitingDesc')}</p>
      </div>
    );
  }

  const renderOverview = () => (
    <div className="grid md:grid-cols-3 gap-6 animate-fade-in">
      <div className="space-y-4 bg-white/5 rounded-xl p-4 border border-white/10">
        <h4 className="font-semibold text-white/90 flex items-center space-x-2 rtl:space-x-reverse">
          <Tag className="w-5 h-5" />
          <span>{t('tags')}</span>
        </h4>
        <div className="flex flex-wrap gap-2">
          {results.tags.map((tag, index) => (
            <span key={index} className="px-3 py-1 bg-white/20 rounded-full text-white text-sm backdrop-blur-sm shadow-sm">
              #{tag}
            </span>
          ))}
        </div>
      </div>

      <div className="space-y-4 bg-white/5 rounded-xl p-4 border border-white/10">
        <h4 className="font-semibold text-white/90 flex items-center space-x-2 rtl:space-x-reverse">
          <Smile className="w-5 h-5" />
          <span>{t('mood')}</span>
        </h4>
        <div className="bg-white/20 rounded-xl p-4 text-center backdrop-blur-sm">
          <span className="text-white font-semibold text-lg block mb-2">{results.mood}</span>
          <ProgressBar value={results.confidence || 85} color="bg-green-400" label={t('confidence')} />
        </div>
      </div>

      <div className="space-y-4 bg-white/5 rounded-xl p-4 border border-white/10 md:col-span-1">
        <h4 className="font-semibold text-white/90 flex items-center space-x-2 rtl:space-x-reverse">
          <FileText className="w-5 h-5" />
          <span>{t('description')}</span>
        </h4>
        <p className="text-white/90 text-sm leading-relaxed bg-white/10 rounded-xl p-4 backdrop-blur-sm h-full overflow-y-auto max-h-[150px] custom-scrollbar">
          {results.description}
        </p>
      </div>
    </div>
  );

  const renderQuantitative = (sci: ScientificAnalysis) => (
    <div className="grid md:grid-cols-2 gap-6 animate-fade-in">
      {/* Object Counts */}
      <div className="bg-white/5 rounded-xl p-4 border border-white/10">
        <h4 className="font-semibold text-white/90 mb-4 flex items-center gap-2">
          <Layers className="w-5 h-5" /> {t('objectCounts')}
        </h4>
        <div className="grid grid-cols-2 gap-3">
          {Object.entries(sci.quantitative.objectCounts || {}).map(([obj, count], idx) => (
            <div key={idx} className="flex justify-between bg-white/10 p-2 rounded-lg">
              <span className="text-gray-200 text-sm">{t(obj) !== obj ? t(obj) : obj}</span>
              <span className="font-bold text-white">{count}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Color Distribution */}
      <div className="bg-white/5 rounded-xl p-4 border border-white/10">
        <h4 className="font-semibold text-white/90 mb-4 flex items-center gap-2">
          <PieChart className="w-5 h-5" /> {t('colorDistribution')}
        </h4>
        <div className="space-y-3">
          {sci.quantitative.colorDistribution.map((color, idx) => (
            <div key={idx}>
              <div className="flex justify-between text-xs text-gray-300 mb-1">
                <span className="capitalize">{t(color.color)}</span>
                <span>{color.percentage}%</span>
              </div>
              <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                <div 
                  className="h-full rounded-full shadow-sm" 
                  style={{ width: `${color.percentage}%`, backgroundColor: color.color.toLowerCase() }} 
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Motion Analysis */}
      <div className="bg-white/5 rounded-xl p-4 border border-white/10 md:col-span-2">
         <h4 className="font-semibold text-white/90 mb-4 flex items-center gap-2">
          <Activity className="w-5 h-5" /> {t('motionAnalysis')}
        </h4>
        <div className="grid sm:grid-cols-3 gap-6">
           <div className="text-center bg-white/10 p-3 rounded-lg">
             <div className="text-xs text-gray-400 mb-1">{t('activityLevel')}</div>
             <div className="text-xl font-bold text-white">{sci.quantitative.motionAnalysis.activityLevel}/100</div>
           </div>
           <div className="text-center bg-white/10 p-3 rounded-lg">
             <div className="text-xs text-gray-400 mb-1">{t('motionIntensity')}</div>
             <div className="text-xl font-bold text-white">{sci.quantitative.motionAnalysis.motionIntensity}/100</div>
           </div>
           <div className="text-center bg-white/10 p-3 rounded-lg">
             <div className="text-xs text-gray-400 mb-1">{t('dominantMotion')}</div>
             <div className="text-sm font-bold text-white truncate">{sci.quantitative.motionAnalysis.dominantMotion}</div>
           </div>
        </div>
      </div>
    </div>
  );

  const renderQualitative = (sci: ScientificAnalysis) => (
    <div className="grid md:grid-cols-2 gap-6 animate-fade-in">
      {/* Complexity */}
      <div className="bg-white/5 rounded-xl p-4 border border-white/10">
        <h4 className="font-semibold text-white/90 mb-4 flex items-center gap-2">
          <Zap className="w-5 h-5" /> {t('complexity')}
        </h4>
        <div className="space-y-4">
          <ProgressBar value={sci.qualitative.complexity.visualComplexity} color="bg-purple-500" label={t('visualComplexity')} />
          <ProgressBar value={sci.qualitative.complexity.informationDensity} color="bg-indigo-500" label={t('informationDensity')} />
          <ProgressBar value={sci.qualitative.complexity.cognitiveLoad} color="bg-pink-500" label={t('cognitiveLoad')} />
        </div>
      </div>

      {/* Educational Value */}
      <div className="bg-white/5 rounded-xl p-4 border border-white/10">
        <h4 className="font-semibold text-white/90 mb-4 flex items-center gap-2">
          <BookOpen className="w-5 h-5" /> {t('educationalValue')}
        </h4>
        <div className="space-y-4">
          <div className="flex justify-between items-center bg-white/10 p-2 rounded-lg mb-4">
            <span className="text-sm text-gray-300">{t('educationalLevel')}</span>
            <span className="text-sm font-bold text-white bg-white/20 px-2 py-1 rounded">{t(sci.qualitative.educationalValue.educationalLevel)}</span>
          </div>
          <ProgressBar value={sci.qualitative.educationalValue.clarity} color="bg-teal-500" label={t('clarity')} />
          <ProgressBar value={sci.qualitative.educationalValue.engagement} color="bg-emerald-500" label={t('engagement')} />
        </div>
      </div>

      {/* Stats */}
      <div className="bg-white/5 rounded-xl p-4 border border-white/10 md:col-span-2">
        <h4 className="font-semibold text-white/90 mb-4 flex items-center gap-2">
          <BarChart className="w-5 h-5" /> {t('statistics')}
        </h4>
        <div className="grid sm:grid-cols-2 gap-6">
          <div className="space-y-4">
             <ProgressBar value={sci.statistics.uniquenessScore} color="bg-orange-500" label={t('uniquenessScore')} />
             <ProgressBar value={sci.statistics.technicalQuality} color="bg-cyan-500" label={t('technicalQuality')} />
          </div>
          <div>
             <div className="text-xs text-gray-300 mb-2">{t('frequentElements')}</div>
             <div className="flex flex-wrap gap-2">
               {sci.statistics.mostFrequentElements.map((el, idx) => (
                 <span key={idx} className="bg-white/10 text-white/80 px-2 py-1 rounded text-xs">{t(el) !== el ? t(el) : el}</span>
               ))}
             </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderRecommendations = (sci: ScientificAnalysis) => (
    <div className="grid md:grid-cols-3 gap-4 animate-fade-in">
      <div className="bg-white/5 rounded-xl p-4 border border-white/10">
         <h4 className="font-semibold text-blue-300 mb-3 flex items-center gap-2">
            <User className="w-4 h-4" /> {t('forStudents')}
         </h4>
         <ul className="space-y-2">
           {sci.recommendations.forStudents.map((rec, i) => (
             <li key={i} className="text-sm text-white/80 flex gap-2 items-start">
               <span className="text-blue-400 mt-1">•</span>
               <span>{rec}</span>
             </li>
           ))}
         </ul>
      </div>

      <div className="bg-white/5 rounded-xl p-4 border border-white/10">
         <h4 className="font-semibold text-green-300 mb-3 flex items-center gap-2">
            <GraduationCap className="w-4 h-4" /> {t('forTeachers')}
         </h4>
         <ul className="space-y-2">
           {sci.recommendations.forTeachers.map((rec, i) => (
             <li key={i} className="text-sm text-white/80 flex gap-2 items-start">
               <span className="text-green-400 mt-1">•</span>
               <span>{rec}</span>
             </li>
           ))}
         </ul>
      </div>

      <div className="bg-white/5 rounded-xl p-4 border border-white/10">
         <h4 className="font-semibold text-purple-300 mb-3 flex items-center gap-2">
            <Briefcase className="w-4 h-4" /> {t('forProfessionals')}
         </h4>
         <ul className="space-y-2">
           {sci.recommendations.forProfessionals.map((rec, i) => (
             <li key={i} className="text-sm text-white/80 flex gap-2 items-start">
               <span className="text-purple-400 mt-1">•</span>
               <span>{rec}</span>
             </li>
           ))}
         </ul>
      </div>
    </div>
  );

  return (
    <div className={`bg-white/10 backdrop-blur-lg rounded-2xl p-6 ${className}`}>
      {/* Tabs */}
      {results.scientific && (
        <div className="flex flex-wrap gap-2 mb-6 border-b border-white/10 pb-4">
          <TabButton 
            active={activeTab === 'overview'} 
            onClick={() => setActiveTab('overview')} 
            icon={<Lightbulb className="w-4 h-4" />} 
            label={t('overview')} 
          />
          <TabButton 
            active={activeTab === 'quantitative'} 
            onClick={() => setActiveTab('quantitative')} 
            icon={<PieChart className="w-4 h-4" />} 
            label={t('quantitative')} 
          />
          <TabButton 
            active={activeTab === 'qualitative'} 
            onClick={() => setActiveTab('qualitative')} 
            icon={<Zap className="w-4 h-4" />} 
            label={t('qualitative')} 
          />
          <TabButton 
            active={activeTab === 'recommendations'} 
            onClick={() => setActiveTab('recommendations')} 
            icon={<BookOpen className="w-4 h-4" />} 
            label={t('recommendations')} 
          />
        </div>
      )}

      {/* Content */}
      <div>
        {activeTab === 'overview' && renderOverview()}
        {activeTab === 'quantitative' && results.scientific && renderQuantitative(results.scientific)}
        {activeTab === 'qualitative' && results.scientific && renderQualitative(results.scientific)}
        {activeTab === 'recommendations' && results.scientific && renderRecommendations(results.scientific)}
      </div>
    </div>
  );
};
