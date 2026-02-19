import { useLanguage } from '../LanguageContext';
import { clinicInfo } from '../data';

export default function About() {
  const { language } = useLanguage();

  return (
    <section id="about" className="min-h-screen flex items-center justify-center bg-white px-4 py-20">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-5xl font-bold text-gray-800 mb-8 text-center">
          {language === 'ka' ? 'ჩვენ შესახებ' : 'About the Clinic'}
        </h2>
        <div className="bg-gradient-to-br from-orange-50 to-blue-50 rounded-xl shadow-lg p-8 md:p-12">
          <p className="text-lg md:text-xl text-gray-700 leading-relaxed">
            {clinicInfo.description[language]}
          </p>
        </div>
      </div>
    </section>
  );
}
