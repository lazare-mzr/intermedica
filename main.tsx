import { useState } from 'react';
import { useLanguage } from '../LanguageContext';
import { doctors } from '../data';
import { ChevronDown, ChevronUp } from 'lucide-react';

export default function Doctors() {
  const { language } = useLanguage();
  const [expandedDoctor, setExpandedDoctor] = useState<string | null>(null);

  const toggleDoctor = (doctorId: string) => {
    setExpandedDoctor(expandedDoctor === doctorId ? null : doctorId);
  };

  return (
    <section id="doctors" className="min-h-screen bg-white px-4 py-20">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-5xl font-bold text-gray-800 mb-12 text-center">
          {language === 'ka' ? 'ექიმები' : 'Doctors'}
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {doctors.map((doctor) => {
            const hasDetails =
              doctor.education || doctor.experience || doctor.conferences;
            const isOpen = expandedDoctor === doctor.id;

            return (
              <div
                key={doctor.id}
                className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 transition-all duration-300 hover:shadow-xl"
              >
                {/* PHOTO SECTION */}
                <div className="relative overflow-hidden">
                  <img
                    src={doctor.photo || '/doctors/placeholder.png'}
                    alt={doctor.name[language]}
                    className="w-full h-60 object-cover object-top"

                    style={{ objectPosition: '50% 15%' }} // ✅ THIS moves the crop (zoom feel) reliably
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).src =
                        '/doctors/placeholder.png';
                    }}
                  />

                  {hasDetails && (
                    <button
                      onClick={() => toggleDoctor(doctor.id)}
                      className="absolute top-4 right-4 bg-white/90 hover:bg-white rounded-full p-2 shadow-md transition"
                      aria-label="Toggle details"
                    >
                      {isOpen ? (
                        <ChevronUp className="w-5 h-5 text-orange-600" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-orange-600" />
                      )}
                    </button>
                  )}
                </div>

                {/* TEXT SECTION */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {doctor.name[language]}
                  </h3>

                  <p className="text-blue-700 font-medium mb-3">
                    {doctor.specialty[language]}
                  </p>

                  {(doctor.workDays || doctor.workHours) && (
                    <div className="text-sm text-gray-600 space-y-1 mb-4">
                      {doctor.workDays && (
                        <p>
                          <span className="font-semibold">
                            {language === 'ka'
                              ? 'სამუშაო დღეები:'
                              : 'Working days:'}
                          </span>{' '}
                          {doctor.workDays[language]}
                        </p>
                      )}
                      {doctor.workHours && (
                        <p>
                          <span className="font-semibold">
                            {language === 'ka'
                              ? 'სამუშაო საათები:'
                              : 'Working hours:'}
                          </span>{' '}
                          {doctor.workHours[language]}
                        </p>
                      )}
                    </div>
                  )}

                  {hasDetails && (
                    <button
                      onClick={() => toggleDoctor(doctor.id)}
                      className="text-orange-600 font-semibold text-sm hover:underline"
                    >
                      {isOpen
                        ? language === 'ka'
                          ? 'დეტალების დამალვა'
                          : 'Hide details'
                        : language === 'ka'
                          ? 'დეტალების ნახვა'
                          : 'View details'}
                    </button>
                  )}

                  {isOpen && hasDetails && (
                    <div className="mt-4 pt-4 border-t border-gray-100 space-y-4">
                      {doctor.education && (
                        <div>
                          <h4 className="font-bold text-gray-800 mb-1">
                            {language === 'ka'
                              ? 'განათლება/კვალიფიკაცია'
                              : 'Education/Qualification'}
                          </h4>
                          <p className="text-gray-700 whitespace-pre-line leading-relaxed">
                            {doctor.education[language]}
                          </p>
                        </div>
                      )}

                      {doctor.experience && (
                        <div>
                          <h4 className="font-bold text-gray-800 mb-1">
                            {language === 'ka'
                              ? 'სამუშაო გამოცდილება'
                              : 'Work Experience'}
                          </h4>
                          <p className="text-gray-700 whitespace-pre-line leading-relaxed">
                            {doctor.experience[language]}
                          </p>
                        </div>
                      )}

                      {doctor.conferences && (
                        <div>
                          <h4 className="font-bold text-gray-800 mb-1">
                            {language === 'ka'
                              ? 'კონფერენციები, სემინარები'
                              : 'Conferences, Seminars'}
                          </h4>
                          <p className="text-gray-700 whitespace-pre-line leading-relaxed">
                            {doctor.conferences[language]}
                          </p>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
