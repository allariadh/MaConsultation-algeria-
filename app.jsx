const { useState, useEffect } = React;

// --- SVGs & Icons ---
const IconLogo = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/><path d="M12 12v6"/><path d="M9 15h6"/></svg>;
const IconUserSearch = ({size=24}) => <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="10" cy="7" r="4"/><path d="M10.3 15H7a4 4 0 0 0-4 4v2"/><circle cx="17" cy="17" r="3"/><path d="m21 21-1.9-1.9"/></svg>;
const IconCalendar = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>;
const IconVideo = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary"><path d="m22 8-6 4 6 4V8Z"/><rect width="14" height="12" x="2" y="6" rx="2" ry="2"/></svg>;
const IconInfo = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>;
const IconCheckCircle = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="m9 11 3 3L22 4"/></svg>;
const IconSearch = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>;
const IconMapPin = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>;
const IconMail = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>;
const IconPhone = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>;
const IconStethoscope = () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4.8 2.3A.3.3 0 1 0 5 2H4a2 2 0 0 0-2 2v5a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6V4a2 2 0 0 0-2-2h-1a.2.2 0 1 0 .3.3"/><path d="M8 15v1a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6v-4"/><circle cx="20" cy="10" r="2"/></svg>;
const IconStar = ({fill}) => <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill={fill ? "#EAB308" : "none"} stroke="#EAB308" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>;
const IconShieldCheck = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>;
const IconArrowRight = ({className=""}) => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>;
const IconStethoscopeLg = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary"><path d="M4.8 2.3A.3.3 0 1 0 5 2H4a2 2 0 0 0-2 2v5a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6V4a2 2 0 0 0-2-2h-1a.2.2 0 1 0 .3.3"/><path d="M8 15v1a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6v-4"/><circle cx="20" cy="10" r="2"/></svg>;
const IconCardio = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/><polyline points="8 12 10 12 12 8 14 16 16 12 18 12"/></svg>;
const IconDermato = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary"><path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z"/><path d="M12 11v6"/></svg>;
const IconPsycho = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M19 11v2"/><path d="M22 12h-2"/><path d="M17.5 14.5 19 16"/><path d="M17.5 9.5 19 8"/></svg>;
const IconGyneco = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary"><circle cx="12" cy="8" r="5"/><path d="M12 13v9"/><path d="M9 18h6"/></svg>;
const IconSmile = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary"><circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" x2="9.01" y1="9" y2="9"/><line x1="15" x2="15.01" y1="9" y2="9"/></svg>;
const IconCalendarLg = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>;
const IconVideoLg = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary"><path d="m22 8-6 4 6 4V8Z"/><rect width="14" height="12" x="2" y="6" rx="2" ry="2"/></svg>;

// --- Shared Components ---
const Avatar = ({ src, alt, size = "w-12 h-12" }) => (
    <img src={src} alt={alt} className={`${size} rounded-full object-cover border-2 border-white shadow-sm`} />
);

// --- Layout Components ---
const Navbar = ({ currentPage, setCurrentPage }) => {
    const navItems = [
        { id: 'home', label: 'Accueil' },
        { id: 'specialties', label: 'Spécialités' },
        { id: 'doctor', label: 'Espace Médecin' },
        { id: 'contact', label: 'Contact' }
    ];

    return (
        <nav className="bg-white border-b border-slate-200 sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-20 items-center">
                    {/* Logo */}
                    <div className="flex-shrink-0 flex items-center gap-2 cursor-pointer" onClick={() => setCurrentPage('home')}>
                        <IconLogo />
                        <span className="font-bold text-xl text-primary">MaConsultation</span>
                    </div>

                    {/* Center Links */}
                    <div className="hidden md:flex space-x-8">
                        {navItems.map(item => (
                            <button 
                                key={item.id}
                                onClick={() => setCurrentPage(item.id)}
                                className={`text-sm font-medium transition-colors duration-200 ${currentPage === item.id ? 'text-primary border-b-2 border-primary py-2' : 'text-slate-600 hover:text-primary py-2'}`}
                            >
                                {item.label}
                            </button>
                        ))}
                    </div>

                    {/* CTA */}
                    <div className="hidden md:flex">
                        <button 
                            onClick={() => setCurrentPage('booking')}
                            className="bg-primary hover:bg-primary-dark text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-all shadow-sm hover:shadow-md"
                        >
                            Se connecter / Prendre RDV
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    );
};

const Footer = () => (
    <footer className="bg-white border-t border-slate-200 py-8 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500">
            <div className="font-bold text-slate-800">MaConsultation</div>
            <div className="hidden md:block">© 2024 MaConsultation. Tous droits réservés.</div>
            <div className="flex space-x-6">
                <a href="#" className="hover:text-primary transition-colors">Mentions légales</a>
                <a href="#" className="hover:text-primary transition-colors">Confidentialité</a>
                <a href="#" className="hover:text-primary transition-colors">Aide</a>
                <a href="#" className="hover:text-primary transition-colors">Partenaires</a>
            </div>
            <div className="md:hidden">© 2024 MaConsultation</div>
        </div>
    </footer>
);

// --- Pages ---

const HomePage = ({ setCurrentPage }) => {
    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 flex flex-col lg:flex-row items-center gap-12">
            {/* Left Content */}
            <div className="lg:w-1/2 flex flex-col gap-8 z-10">
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary-dark leading-tight">
                    Consultez les meilleurs <br/><span className="text-primary">médecins certifiés</span> depuis chez vous
                </h1>
                <p className="text-lg text-slate-600 leading-relaxed max-w-xl">
                    Trouvez rapidement un spécialiste qualifié et prenez rendez-vous en ligne ou en téléconsultation en quelques clics. Un accès simple et sécurisé à votre santé.
                </p>

                {/* Search Bar */}
                <div className="bg-white p-2 rounded-xl shadow-card flex flex-col md:flex-row items-center border border-slate-100 mt-2">
                    <div className="flex items-center w-full md:w-auto flex-1 px-4 py-2 text-slate-500">
                        <IconSearch />
                        <input type="text" placeholder="Spécialité, symptôme..." className="w-full ml-3 outline-none text-slate-800 placeholder-slate-400 bg-transparent" />
                    </div>
                    <div className="hidden md:block w-px h-8 bg-slate-200 mx-2"></div>
                    <div className="flex items-center w-full md:w-auto flex-1 px-4 py-2 text-slate-500 border-t md:border-t-0 border-slate-100 mt-2 md:mt-0">
                        <IconMapPin />
                        <input type="text" placeholder="Ville ou Téléconsultation" className="w-full ml-3 outline-none text-slate-800 placeholder-slate-400 bg-transparent" />
                    </div>
                    <button 
                        onClick={() => setCurrentPage('specialties')}
                        className="w-full md:w-auto bg-[#3B82F6] hover:bg-blue-600 text-white px-6 py-3 rounded-lg font-medium transition-colors mt-2 md:mt-0 flex items-center justify-center gap-2"
                    >
                        <IconSearch /> Rechercher
                    </button>
                </div>

                {/* Trust Badge */}
                <div className="flex items-center gap-4 mt-4">
                    <div className="flex -space-x-3">
                        <Avatar src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80" alt="Patient" />
                        <Avatar src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=100&q=80" alt="Patient" />
                        <Avatar src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80" alt="Patient" />
                    </div>
                    <p className="text-sm font-medium text-slate-700">+10k patients satisfaits</p>
                </div>
            </div>

            {/* Right Image */}
            <div className="lg:w-1/2 relative flex justify-center">
                <div className="relative w-full max-w-lg aspect-[4/5] md:aspect-square lg:aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl">
                    <img 
                        src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=1000&auto=format&fit=crop" 
                        alt="Doctor smiling with tablet" 
                        className="w-full h-full object-cover object-top"
                    />
                </div>
                
                {/* Floating Badge */}
                <div className="absolute bottom-10 -left-6 md:left-0 bg-white p-4 rounded-xl shadow-soft flex items-center gap-4 animate-bounce" style={{animationDuration: '3s'}}>
                    <div className="bg-primary-light p-2 rounded-full">
                        <IconShieldCheck />
                    </div>
                    <div>
                        <p className="font-bold text-slate-800 text-sm">Médecins Certifiés</p>
                        <p className="text-xs text-slate-500">Vérifiés par l'Ordre</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

const BookingPage = () => {
    return (
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="mb-10">
                <h1 className="text-3xl font-bold text-slate-800">Prise de Rendez-vous</h1>
                <p className="text-slate-500 mt-2">Veuillez confirmer les détails de votre consultation.</p>
            </div>

            <div className="flex flex-col lg:flex-row gap-8 items-start">
                {/* Summary Column */}
                <div className="w-full lg:w-1/3 flex flex-col gap-4">
                    <div className="bg-white p-6 rounded-xl shadow-card border border-slate-100">
                        <h3 className="font-semibold text-lg text-slate-800 mb-6">Résumé de la consultation</h3>
                        
                        <div className="flex items-center gap-4 mb-6">
                            <Avatar src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=150&auto=format&fit=crop" size="w-14 h-14" alt="Dr. Thomas Dubois" />
                            <div>
                                <p className="font-semibold text-slate-800 text-lg">Dr. Thomas Dubois</p>
                                <p className="text-slate-500 text-sm">Pédiatre</p>
                            </div>
                        </div>

                        <hr className="border-slate-100 mb-6" />

                        <div className="space-y-6">
                            <div className="flex items-start gap-3">
                                <div className="mt-0.5"><IconCalendar /></div>
                                <div>
                                    <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Date & Heure</p>
                                    <p className="text-slate-800 font-medium">Jeudi 15 Mai à 14h30</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-3">
                                <div className="mt-0.5"><IconVideo /></div>
                                <div>
                                    <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Type de consultation</p>
                                    <p className="text-slate-800 font-medium">Téléconsultation vidéo</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-primary-light text-primary-dark p-4 rounded-xl flex items-start gap-3 text-sm border border-blue-100">
                        <div className="text-primary mt-0.5"><IconInfo /></div>
                        <p>Veuillez vous connecter 5 minutes avant le début de la consultation.</p>
                    </div>
                </div>

                {/* Form Column */}
                <div className="w-full lg:w-2/3 bg-white p-8 rounded-xl shadow-card border border-slate-100">
                    <h3 className="font-semibold text-xl text-slate-800 mb-6">Informations du patient</h3>
                    
                    <form className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-2">Nom complet</label>
                                <input type="text" placeholder="Ex: Jean Dupont" className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-shadow bg-slate-50/50" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-2">Date de naissance</label>
                                <div className="relative">
                                    <input type="date" className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-shadow bg-slate-50/50 text-slate-600 appearance-none" />
                                    <div className="absolute right-3 top-3 text-slate-400 pointer-events-none">
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-2">Numéro de téléphone</label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
                                    </div>
                                    <input type="tel" placeholder="+33 6 12 34 56 78" className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-slate-300 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-shadow bg-slate-50/50" />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-2">Adresse email</label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
                                    </div>
                                    <input type="email" placeholder="jean.dupont@exemple.com" className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-slate-300 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-shadow bg-slate-50/50" />
                                </div>
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-2">Motif de la consultation ou symptômes</label>
                            <textarea rows="4" placeholder="Décrivez brièvement les raisons de votre consultation..." className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-shadow bg-slate-50/50 resize-y"></textarea>
                        </div>

                        <div className="pt-4 border-t border-slate-100">
                            <button type="button" className="w-full bg-primary hover:bg-primary-dark text-white py-3.5 rounded-lg font-medium transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2">
                                <IconCheckCircle /> Confirmer le rendez-vous
                            </button>
                            <p className="text-center text-xs text-slate-500 mt-4">
                                En confirmant, vous acceptez les conditions d'utilisation de la plateforme.
                            </p>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

const ContactPage = () => {
    return (
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="mb-12">
                <h1 className="text-4xl font-bold text-slate-800 mb-4">Contactez-nous</h1>
                <p className="text-slate-600 text-lg max-w-2xl">Notre équipe est à votre disposition pour répondre à toutes vos questions et vous accompagner dans votre parcours de soins.</p>
            </div>

            <div className="flex flex-col lg:flex-row gap-12">
                {/* Contact Info */}
                <div className="lg:w-5/12 space-y-8">
                    <div className="flex gap-4">
                        <div className="flex-shrink-0 w-12 h-12 bg-primary-light text-primary rounded-full flex items-center justify-center">
                            <IconMail />
                        </div>
                        <div>
                            <h4 className="text-lg font-semibold text-slate-800">Email d'assistance</h4>
                            <p className="text-slate-600 mb-1">Pour toute question générale ou technique.</p>
                            <a href="#" className="text-primary hover:underline font-medium">support@maconsultation.fr</a>
                        </div>
                    </div>
                    
                    <div className="flex gap-4">
                        <div className="flex-shrink-0 w-12 h-12 bg-primary-light text-primary rounded-full flex items-center justify-center">
                            <IconPhone />
                        </div>
                        <div>
                            <h4 className="text-lg font-semibold text-slate-800">Numéro d'urgence</h4>
                            <p className="text-slate-600 mb-1">Assistance téléphonique 24/7 pour les urgences médicales.</p>
                            <a href="#" className="text-primary hover:underline font-medium">+33 1 23 45 67 89</a>
                        </div>
                    </div>

                    <div className="flex gap-4">
                        <div className="flex-shrink-0 w-12 h-12 bg-primary-light text-primary rounded-full flex items-center justify-center">
                            <IconMapPin />
                        </div>
                        <div>
                            <h4 className="text-lg font-semibold text-slate-800">Siège Social</h4>
                            <p className="text-slate-600 mb-1">Venez nous rencontrer sur rendez-vous.</p>
                            <p className="text-slate-800">15 Avenue de la Santé<br/>75000 Paris, France</p>
                        </div>
                    </div>
                </div>

                {/* Contact Form */}
                <div className="lg:w-7/12 bg-white p-8 rounded-2xl shadow-card border border-slate-100">
                    <form className="space-y-6">
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-2">Nom complet</label>
                            <input type="text" placeholder="Jean Dupont" className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-shadow" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-2">Adresse email</label>
                            <input type="email" placeholder="jean.dupont@exemple.com" className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-shadow" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-2">Sujet du message</label>
                            <input type="text" placeholder="Demande de renseignements" className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-shadow" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-2">Message</label>
                            <textarea rows="5" placeholder="Comment pouvons-nous vous aider ?" className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-shadow resize-y"></textarea>
                        </div>
                        <button type="button" className="w-full bg-primary hover:bg-primary-dark text-white py-3.5 rounded-lg font-medium transition-all shadow-md hover:shadow-lg">
                            Envoyer le message
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

const DoctorCard = ({ setCurrentPage }) => {
    return (
        <div className="bg-white p-8 rounded-2xl shadow-xl border border-slate-100 w-full max-w-sm flex flex-col items-center glass-card hover:-translate-y-1 transition-transform duration-300">
            <div className="relative mb-4">
                <Avatar src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=200&auto=format&fit=crop" size="w-24 h-24" alt="Dr. Thomas Dubois" />
                <div className="absolute bottom-1 right-1 w-4 h-4 bg-action rounded-full border-2 border-white"></div>
            </div>
            
            <h3 className="text-xl font-bold text-slate-800 mb-1">Dr. Thomas Dubois</h3>
            
            <div className="flex items-center text-slate-500 mb-3 gap-1.5">
                <IconStethoscope />
                <span>Pédiatre</span>
            </div>
            
            <div className="flex items-center gap-1 mb-6">
                <IconStar fill />
                <IconStar fill />
                <IconStar fill />
                <IconStar fill />
                <IconStar fill />
                <span className="text-sm font-medium text-slate-700 ml-1">4.8 <span className="text-slate-400 font-normal">(124 avis)</span></span>
            </div>
            
            <button 
                onClick={() => setCurrentPage('booking')}
                className="w-full bg-primary hover:bg-primary-dark text-white py-3 rounded-xl font-medium transition-colors shadow-md flex justify-center items-center gap-2"
            >
                <IconCalendar /> Réserver une consultation
            </button>
        </div>
    );
};

const SpecialtiesPage = ({ setCurrentPage }) => {
    const specialties = [
        { title: "Médecine Générale", desc: "Consultations de premier recours et suivi global.", icon: <IconStethoscopeLg /> },
        { title: "Pédiatrie", desc: "Soins et suivi médical des nourrissons et enfants.", icon: <IconSmile /> },
        { title: "Cardiologie", desc: "Diagnostic et traitement des maladies du cœur.", icon: <IconCardio /> },
        { title: "Dermatologie", desc: "Spécialistes de la peau, des cheveux et des ongles.", icon: <IconDermato /> },
        { title: "Psychologie", desc: "Soutien psychologique et thérapies comportementales.", icon: <IconPsycho /> },
        { title: "Gynécologie", desc: "Santé de la femme et suivi de grossesse.", icon: <IconGyneco /> }
    ];

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
            <div className="text-center mb-16">
                <h1 className="text-4xl md:text-5xl font-bold text-slate-800 mb-4">Nos Spécialités Médicales</h1>
                <p className="text-lg text-slate-600">Trouvez le bon expert pour vos besoins</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {specialties.map((spec, index) => (
                    <div key={index} className="bg-white p-8 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow flex flex-col items-center text-center">
                        <div className="w-16 h-16 bg-primary-light rounded-full flex items-center justify-center mb-6">
                            {spec.icon}
                        </div>
                        <h3 className="text-xl font-semibold text-slate-800 mb-3">{spec.title}</h3>
                        <p className="text-slate-600 mb-8 flex-grow">{spec.desc}</p>
                        <button 
                            onClick={() => setCurrentPage('doctor')}
                            className="text-primary hover:text-primary-dark font-medium flex items-center gap-2 group"
                        >
                            Voir les médecins <IconArrowRight className="group-hover:translate-x-1 transition-transform" />
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};

const EspaceMedecinPage = ({ setCurrentPage }) => {
    return (
        <div className="bg-bglight">
            {/* Hero Section */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 flex flex-col lg:flex-row items-center gap-12">
                <div className="lg:w-1/2 flex flex-col gap-6 z-10">
                    <h1 className="text-4xl md:text-5xl lg:text-5xl font-bold text-primary-dark leading-tight">
                        Rejoignez la clinique numérique de demain
                    </h1>
                    <p className="text-lg text-slate-600 leading-relaxed max-w-xl">
                        Développez votre patientèle en toute simplicité. Profitez d'une flexibilité totale pour vos consultations, avec une sécurité des données garantie et des paiements gérés automatiquement. Concentrez-vous sur l'essentiel : la santé de vos patients.
                    </p>
                    <div className="mt-2">
                        <button className="bg-primary hover:bg-primary-dark text-white px-6 py-3.5 rounded-lg font-medium transition-colors flex items-center gap-2 shadow-md">
                            Créer mon profil praticien <IconArrowRight />
                        </button>
                    </div>
                </div>

                <div className="lg:w-1/2">
                    <div className="w-full aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl relative border-8 border-white">
                        <img 
                            src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=1000&auto=format&fit=crop" 
                            alt="Doctor working on laptop" 
                            className="w-full h-full object-cover"
                        />
                    </div>
                </div>
            </div>

            {/* Features Section */}
            <div className="bg-slate-50 py-16 md:py-24">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">Pourquoi choisir MaConsultation ?</h2>
                        <p className="text-slate-600 text-lg">Des outils conçus spécifiquement pour les professionnels de la santé.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {/* Feature 1 */}
                        <div className="bg-white p-8 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                            <div className="w-12 h-12 bg-primary-light rounded-full flex items-center justify-center mb-6">
                                <IconCalendarLg />
                            </div>
                            <h3 className="text-lg font-semibold text-slate-800 mb-3">Gestion simplifiée des rendez-vous</h3>
                            <p className="text-slate-600 text-sm leading-relaxed">
                                Un agenda intelligent synchronisé en temps réel. Réduisez les no-shows grâce aux rappels automatiques par SMS et email.
                            </p>
                        </div>
                        {/* Feature 2 */}
                        <div className="bg-white p-8 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                            <div className="w-12 h-12 bg-primary-light rounded-full flex items-center justify-center mb-6">
                                <IconShieldCheck />
                            </div>
                            <h3 className="text-lg font-semibold text-slate-800 mb-3">Paiements sécurisés</h3>
                            <p className="text-slate-600 text-sm leading-relaxed">
                                Transactions chiffrées et virements automatiques. Vos honoraires sont sécurisés avant même le début de la consultation.
                            </p>
                        </div>
                        {/* Feature 3 */}
                        <div className="bg-white p-8 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                            <div className="w-12 h-12 bg-primary-light rounded-full flex items-center justify-center mb-6">
                                <IconVideoLg />
                            </div>
                            <h3 className="text-lg font-semibold text-slate-800 mb-3">Téléconsultation HD</h3>
                            <p className="text-slate-600 text-sm leading-relaxed">
                                Une qualité vidéo exceptionnelle, même avec une faible bande passante. Partage d'écran et transmission sécurisée d'ordonnances intégrés.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

// --- Main App ---
const App = () => {
    const [currentPage, setCurrentPage] = useState('home');

    // Scroll to top on page change
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [currentPage]);

    return (
        <div className="min-h-screen flex flex-col selection:bg-primary selection:text-white">
            <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />
            
            <main className="flex-grow flex flex-col">
                {currentPage === 'home' && <HomePage setCurrentPage={setCurrentPage} />}
                {currentPage === 'booking' && <BookingPage />}
                {currentPage === 'contact' && <ContactPage />}
                {currentPage === 'specialties' && <SpecialtiesPage setCurrentPage={setCurrentPage} />}
                {currentPage === 'doctor' && <EspaceMedecinPage setCurrentPage={setCurrentPage} />}
            </main>

            <Footer />
        </div>
    );
};

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
