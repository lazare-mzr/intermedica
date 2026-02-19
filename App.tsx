import { useLanguage } from '../LanguageContext';
import { clinicInfo } from '../data';

export default function Home() {
  const { language } = useLanguage();

  return (
    <section
      id="home"
      className="min-h-screen bg-orange-50 px-4 py-20 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* LEFT SIDE */}
          <div>
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 whitespace-nowrap">
              {clinicInfo.name[language]}
            </h1>

            <p className="text-lg md:text-xl text-gray-700 leading-relaxed max-w-xl">
              {clinicInfo.description[language]}
            </p>

            <div className="mt-8 h-1 w-28 rounded-full bg-orange-300" />
          </div>

          {/* RIGHT SIDE IMAGE */}
          <div className="relative flex justify-center lg:justify-end lg:translate-x-4">



            <div className="
              w-80 h-80
              md:w-96 md:h-96
              rounded-full
              overflow-hidden
              shadow-2xl
              bg-white
            ">
              <img
                src={clinicInfo.photo || '/doctors/logo.png'}
                alt={clinicInfo.name[language]}
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).src = '/doctors/logo.png';
                }}
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
