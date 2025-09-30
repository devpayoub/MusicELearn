import React from 'react';

interface FooterProps {
  onNavigate: (page: any) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-turquoise rounded-lg flex items-center justify-center text-white">
                🎵
              </div>
              <div>
                <div className="text-lg">Dimouzika</div>
                <div className="text-xs text-gray-400">House of Music</div>
              </div>
            </div>
            <p className="text-gray-400 text-sm">
              Votre conservatoire musical en Tunisie depuis 2016
            </p>
          </div>

          <div>
            <h4 className="text-lg mb-4">Cours</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><button onClick={() => onNavigate("courses")}>Piano</button></li>
              <li><button onClick={() => onNavigate("courses")}>Guitare</button></li>
              <li><button onClick={() => onNavigate("courses")}>Violon</button></li>
              <li><button onClick={() => onNavigate("courses")}>Chant</button></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg mb-4">À propos</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><button onClick={() => onNavigate("about")}>Notre histoire</button></li>
              <li><button onClick={() => onNavigate("about")}>Nos professeurs</button></li>
              <li><button onClick={() => onNavigate("blog")}>Blog</button></li>
              <li><button onClick={() => onNavigate("contact")}>Contact</button></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg mb-4">Contact</h4>
            <div className="text-gray-400 text-sm space-y-2">
              <p>📍 Avenue Habib Bourguiba, Tunis</p>
              <p>📞 +216 70 123 456</p>
              <p>📧 contact@dimouzika.tn</p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400 text-sm">
          <p>&copy; 2024 Dimouzika Club - House of Music. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
};